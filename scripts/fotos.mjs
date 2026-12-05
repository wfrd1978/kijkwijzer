// Vrije foto's voor het sportgedeelte: het stadion van elke club en elk F1-circuit (Wikidata en
// Wikimedia Commons, met maker en licentie). 's Nachts door GitHub; de app leest public/fotos.json.
// Wat al gevonden is, blijft staan (uit de versie die online staat); alleen nieuwe clubs en
// circuits worden opgezocht. Niets gevonden wordt na 30 dagen opnieuw geprobeerd.
import { readFile, writeFile } from 'node:fs/promises';
import { leesVorige } from './vorige.mjs';
import { stadionFoto, circuitFoto } from '../src/fotos.js';
import { SPORTERS } from '../src/sporters.js';

const MAX_NIEUW = 80; // per nacht, zodat de stap kort blijft
const OPNIEUW = 30 * 86400000;
// Hooguit zes minuten zoeken; daarna bewaren wat er is (de bouw van de app heeft een tijdslimiet).
const EIND = Date.now() + 6 * 60000;
const tijdOp = () => Date.now() > EIND;
const wacht = (ms) => new Promise((klaar) => setTimeout(klaar, ms));
const fetcher = (adres) => fetch(adres, { headers: { 'User-Agent': 'Kijkwijzer/1.0 (https://github.com/wfrd1978/kijkwijzer)' }, signal: AbortSignal.timeout(20000) });
const lees = async (naam) => { try { return JSON.parse(await readFile(new URL(`../public/${naam}.json`, import.meta.url), 'utf8')); } catch { return null; } };

const vorige = (await leesVorige('fotos')) ?? {};
const fotos = { clubs: { ...(vorige.clubs ?? {}) }, circuits: { ...(vorige.circuits ?? {}) }, sporters: { ...(vorige.sporters ?? {}) } };
const nodig = (item) => !item || (!item.foto && Date.now() - Date.parse(item.gezocht ?? 0) > OPNIEUW);

// Clubs uit het schema en de standen.
const clubs = new Map();
for (const w of (await lees('voetbal'))?.wedstrijden ?? []) for (const p of [w.thuis, w.uit]) if (p?.id) clubs.set(String(p.id), p);
for (const s of Object.values((await lees('standen'))?.standen ?? {})) for (const r of s.tabel ?? []) if (r.club?.id) clubs.set(String(r.club.id), r.club);

// Coureurs uit de WK-stand van dit F1-seizoen (voor hun foto).
let coureurs = [];
try {
  const d = await (await fetch('https://api.jolpi.ca/ergast/f1/current/driverStandings.json', { signal: AbortSignal.timeout(30000) })).json();
  coureurs = (d.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings ?? []).map((r) => r.Driver).filter(Boolean);
} catch (fout) {
  console.log(`F1-coureurs niet opgehaald (${fout.message}).`);
}

// Circuits van dit F1-seizoen (Jolpica noemt bij elk circuit de Wikipedia-pagina).
let circuits = [];
for (let poging = 1; poging <= 3 && !circuits.length; poging++) {
  try {
    const d = await (await fetch('https://api.jolpi.ca/ergast/f1/current.json', { signal: AbortSignal.timeout(30000) })).json();
    circuits = (d.MRData?.RaceTable?.Races ?? []).map((r) => r.Circuit).filter(Boolean);
  } catch (fout) {
    console.log(`F1-kalender niet opgehaald, poging ${poging} (${fout.message}).`);
    await wacht(10000);
  }
}

let nieuw = 0;
const zoek = async (soort, id, label, haal) => {
  if (!nodig(fotos[soort][id]) || nieuw >= MAX_NIEUW || tijdOp()) return;
  nieuw += 1;
  try {
    const foto = await haal();
    fotos[soort][id] = foto ?? { gezocht: new Date().toISOString() };
    console.log(`${label}: ${foto ? `${foto.plek} (${foto.licentie})` : 'geen vrije foto'}`);
  } catch (fout) {
    console.log(`${label}: niet gelukt (${fout.message})`);
  }
  await wacht(900);
};
// Sporters (wielrennen, vechtsport, tennis, darten, schaatsen) en F1-coureurs: een foto van TheSportsDB.
// Die foto's zijn niet vrij van rechten; bewuste keuze van de eigenaar, alleen als aanvulling waar
// Wikipedia geen vrije foto heeft. De app toont ze met 'TheSportsDB' als bron. Op wiki-titel bewaard.
const TSDB = 'https://www.thesportsdb.com/api/v1/json/123';
const kaal = (x) => String(x ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
async function sporterFoto(naam, sport, poging = 1) {
  const antwoord = await fetch(`${TSDB}/searchplayers.php?p=${encodeURIComponent(naam)}`, { signal: AbortSignal.timeout(20000) });
  const tekst = await antwoord.text();
  // Te veel vragen (een foutpagina in plaats van gegevens): een minuut wachten en nog één keer proberen.
  if (!antwoord.ok || !tekst.trim().startsWith('{')) {
    if (poging > 1) throw new Error(`TheSportsDB antwoordt niet (status ${antwoord.status})`);
    await wacht(65000);
    return sporterFoto(naam, sport, 2);
  }
  const d = JSON.parse(tekst);
  const spelers = (d.player ?? []).filter((x) => kaal(x.strPlayer) === kaal(naam));
  const p = spelers.find((x) => !sport || x.strSport === sport) ?? spelers[0];
  const url = p?.strCutout || p?.strThumb;
  return url && /^https:\/\//.test(url) ? { foto: `${url}/small`, maker: 'TheSportsDB', licentie: 'voor eigen gebruik', bron: 'tsdb' } : null;
}
const SPORT_TSDB = { wielrennen: 'Cycling', vechtsport: 'Fighting', tennis: 'Tennis', darten: 'Darts', schaatsen: 'Skating' };
const mensen = [
  ...Object.entries(SPORTERS).flatMap(([sport, lijst]) => lijst.map((p) => ({ titel: p.wiki, naam: p.naam, sport: SPORT_TSDB[sport] }))),
  ...coureurs.map((c) => ({ titel: decodeURIComponent(String(c.url ?? '').split('/wiki/')[1] ?? '').replace(/_/g, ' '), naam: `${c.givenName} ${c.familyName}`, sport: 'Motorsport' })),
].filter((m) => m.titel);
let sportersNieuw = 0;
let missers = 0;
for (const m of mensen) {
  if (missers >= 2 || tijdOp()) break; // TheSportsDB even dicht of de tijd is op: de rest de volgende nacht
  if (!nodig(fotos.sporters[m.titel]) || sportersNieuw >= 120) continue;
  sportersNieuw += 1;
  try {
    fotos.sporters[m.titel] = (await sporterFoto(m.naam, m.sport)) ?? { gezocht: new Date().toISOString() };
    console.log(`${m.naam}: ${fotos.sporters[m.titel].foto ? 'foto' : 'geen foto'}`);
    missers = 0;
  } catch (fout) {
    console.log(`${m.naam}: niet gelukt (${fout.message})`);
    missers += 1;
  }
  await wacht(2100); // de gratis versie staat ongeveer 30 vragen per minuut toe
}

// Daarna stadions en circuits (de meeste zijn al bekend).
for (const c of circuits) {
  const titel = decodeURIComponent(String(c.url ?? '').split('/wiki/')[1] ?? '').replace(/_/g, ' ');
  await zoek('circuits', c.circuitId, c.circuitName, () => circuitFoto(titel, c.Location?.locality ?? c.circuitName, { fetcher }));
}
for (const [id, club] of clubs) await zoek('clubs', id, club.naam, () => stadionFoto([club.vol, club.naam], { fetcher }));
// De naam erbij, zodat de app een club in een nieuwskop kan herkennen.
for (const [id, club] of clubs) if (fotos.clubs[id]?.foto) Object.assign(fotos.clubs[id], { naam: club.naam, vol: club.vol ?? '' });

await writeFile(new URL('../public/fotos.json', import.meta.url), JSON.stringify({ op: new Date().toISOString(), ...fotos }));
const met = (o) => Object.values(o).filter((x) => x.foto).length;
console.log(`fotos.json geschreven: ${met(fotos.clubs)} stadions, ${met(fotos.circuits)} circuits, ${met(fotos.sporters)} sporters (${nieuw + sportersNieuw} opgezocht).`);
