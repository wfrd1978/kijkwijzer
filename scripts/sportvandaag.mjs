// Sport van vandaag en de komende zes dagen, in één openbaar bestand: public/sport-vandaag.json.
// Bedoeld voor een widget op het beginscherm (bijvoorbeeld een Claude-widget): die kan dit ene bestand lezen.
// Algemeen, voor iedereen hetzelfde: alle sport die de app kent, zonder persoonlijke keuzes. De widget
// filtert zelf op clubs en sporters. Draait in GitHub bij elke run (elk kwartier), na het vangnet,
// zodat voetbal.json, espn.json en motorsport.json er al staan.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { COMPETITIES, COMPETITIE_PER_NAAM } from '../src/voetbal.js';
import { EXTRA_ZENDERS } from '../src/beker.js';
import { kanaalVoor } from '../src/espn.js';
import { naarRaces, F1_ZENDERS } from '../src/sport.js';
import { SERIES, isTraining } from '../src/motorsport.js';
import { WIELRENNEN, VELDRIJDEN, MOUNTAINBIKE } from '../src/wielrennen.js';
import { SCHAATSEN } from '../src/schaatsen.js';
import { TENNIS, DARTEN, GLORY, naarUfc, naarBoks } from '../src/sporten.js';

const NL = 'Europe/Amsterdam';
const DAGEN = 7;
export const nlDag = (iso) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: NL });
const nlTijd = (iso) => new Date(iso).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit', timeZone: NL });

// De dagen ('jjjj-mm-dd') vanaf vandaag in Nederland.
export function komendeDagen(nu = new Date(), aantal = DAGEN) {
  const eerste = nlDag(nu);
  return Array.from({ length: aantal }, (_, i) => new Date(Date.parse(`${eerste}T12:00:00Z`) + i * 86400000).toISOString().slice(0, 10));
}

// Eén zender als tekst: liefst een zekere; een onzekere krijgt een vraagteken ('NOS?').
export function zenderTekst(zenders = []) {
  const z = zenders.find((x) => x.zeker) ?? zenders[0];
  return z ? `${z.kanaal || z.naam}${z.zeker ? '' : '?'}` : '';
}
const zenderLijst = (zenders = []) => zenders.map((z) => ({ naam: z.kanaal || z.naam, zeker: !!z.zeker }));

function regel({ dag, start, tijd, sport, naam, onderdeel, zenders, ...rest }) {
  return { dag, tijd, start, sport, naam, onderdeel, zender: zenderTekst(zenders), zenders: zenderLijst(zenders), ...rest };
}

// Alles bij elkaar, gesorteerd op dag en tijd (dagen zonder tijd eerst op hun dag).
export function maakSportLijst({ voetbal = null, espn = [], motor = null, f1 = null, vecht = {}, nu = new Date() } = {}) {
  const dagen = komendeDagen(nu);
  const op = new Set(dagen);
  const items = [];

  for (const w of voetbal?.wedstrijden ?? []) {
    const dag = nlDag(w.start);
    if (!op.has(dag)) continue;
    const c = COMPETITIES[w.competitie] ?? COMPETITIES[COMPETITIE_PER_NAAM[w.competitieNaam]] ?? { naam: w.competitieNaam ?? 'Voetbal', zenders: EXTRA_ZENDERS[w.competitieNaam] ?? [] };
    const tijd = nlTijd(w.start);
    const kanaal = w.competitie === 'DED' ? kanaalVoor(w, espn, dag, tijd) : '';
    const zenders = kanaal ? c.zenders.map((z) => (z.naam === 'ESPN' ? { ...z, kanaal } : z)) : c.zenders;
    items.push(regel({ dag, start: w.start, tijd, sport: 'voetbal', naam: `${w.thuis.naam} – ${w.uit.naam}`, onderdeel: c.naam, zenders, thuis: w.thuis.naam, uit: w.uit.naam }));
  }

  for (const r of f1?.races ?? []) {
    for (const s of r.sessies) {
      const dag = nlDag(s.start);
      if (!op.has(dag)) continue;
      items.push(regel({ dag, start: s.start, tijd: s.metTijd ? nlTijd(s.start) : '', sport: 'f1', naam: `${s.naam} · ${r.naam}`, onderdeel: 'Formule 1', zenders: [{ naam: F1_ZENDERS.live, zeker: true }] }));
    }
  }

  for (const [k, serie] of Object.entries(SERIES)) {
    for (const race of motor?.series?.[k]?.races ?? []) {
      for (const s of race.sessies.filter((x) => !isTraining(x.naam))) {
        const dag = nlDag(s.start);
        if (!op.has(dag)) continue;
        items.push(regel({ dag, start: s.start, tijd: s.metTijd ? nlTijd(s.start) : '', sport: 'motorsport', naam: `${s.naam} · ${race.naam}${race.reeks ? ` (${race.reeks})` : ''}`, onderdeel: serie.naam, zenders: serie.zenders }));
      }
    }
  }

  const vechtKoersen = [...GLORY.koersen, ...(vecht.ufc ? [vecht.ufc] : []), ...(vecht.boks ? [vecht.boks] : [])];
  const kalenders = [
    { koersen: WIELRENNEN.koersen, sport: 'wielrennen', onderdeel: (k) => `Wielrennen · ${k.soort}` },
    { koersen: VELDRIJDEN.koersen, sport: 'veldrijden', onderdeel: (k) => k.soort },
    { koersen: MOUNTAINBIKE.koersen, sport: 'mountainbike', onderdeel: (k) => k.soort },
    { koersen: SCHAATSEN.koersen, sport: 'schaatsen', onderdeel: (k) => `Schaatsen · ${k.soort}` },
    { koersen: TENNIS.koersen, sport: 'tennis', onderdeel: (k) => `Tennis · ${k.soort}` },
    { koersen: DARTEN.koersen, sport: 'darten', onderdeel: (k) => `Darten · ${k.soort}` },
    { koersen: vechtKoersen, sport: 'vechtsport', onderdeel: (k) => k.soort },
  ];
  for (const dag of dagen) {
    for (const { koersen, sport, onderdeel } of kalenders) {
      for (const k of koersen.filter((x) => x.van <= dag && (x.tot ?? x.van) >= dag)) {
        // Een begintijd alleen op de eerste dag (zoals op Vandaag in de app).
        const tijd = k.tijd && dag === k.van ? k.tijd : '';
        const start = tijd ? new Date(`${dag}T${tijd}:00${offset(dag, tijd)}`).toISOString() : '';
        items.push(regel({ dag, start, tijd, sport, naam: k.naam, onderdeel: onderdeel(k), zenders: k.zenders ?? [], ...(k.noot ? { noot: k.noot } : {}) }));
      }
    }
  }

  items.sort((a, b) => a.dag.localeCompare(b.dag) || (a.tijd || '').localeCompare(b.tijd || ''));
  return {
    op: nu.toISOString(),
    vandaag: dagen[0],
    tot: dagen.at(-1),
    uitleg: 'Alle sport die Kijkwijzer kent, van vandaag tot en met over zes dagen. Tijden in Nederlandse tijd (tijd leeg = hele dag of nog onbekend); start in UTC. Zender met ? = nog niet bevestigd.',
    app: 'https://wfrd1978.github.io/kijkwijzer/#/',
    items,
  };
}

// Verschil tussen Nederlandse tijd en UTC op die dag ('+01:00' of '+02:00').
function offset(dag, tijd) {
  const probeer = new Date(`${dag}T${tijd}:00Z`);
  const nl = new Date(probeer.toLocaleString('en-US', { timeZone: NL }));
  const uur = Math.round((nl - new Date(probeer.toLocaleString('en-US', { timeZone: 'UTC' }))) / 3600000);
  return `+0${uur}:00`;
}

async function leesJson(naam) {
  try {
    return JSON.parse(await readFile(new URL(`../public/${naam}.json`, import.meta.url), 'utf8'));
  } catch {
    return null;
  }
}

async function haal(url) {
  try {
    const antwoord = await fetch(url, { headers: { 'User-Agent': 'kijkwijzer-app/1.0' }, signal: AbortSignal.timeout(20000) });
    return antwoord.ok ? await antwoord.json() : null;
  } catch {
    return null;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [voetbal, espn, motor, f1Data, ufc, boks] = await Promise.all([
    leesJson('voetbal'),
    leesJson('espn'),
    leesJson('motorsport'),
    haal('https://api.jolpi.ca/ergast/f1/current.json?limit=100'),
    haal('https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4443'),
    haal('https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4445'),
  ]);
  const data = maakSportLijst({
    voetbal,
    espn: Array.isArray(espn?.kanalen) ? espn.kanalen : [],
    motor,
    f1: f1Data ? { races: naarRaces(f1Data) } : null,
    vecht: { ufc: naarUfc(ufc?.events?.[0]), boks: naarBoks(boks?.events?.[0]) },
  });
  await writeFile(new URL('../public/sport-vandaag.json', import.meta.url), JSON.stringify(data));
  console.log(`sport-vandaag.json: ${data.items.length} regels, ${data.vandaag} t/m ${data.tot}`);
}
