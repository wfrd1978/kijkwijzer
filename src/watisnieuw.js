// Wat is nieuw: één keer na een update een venster met een paar schermen om opzij te vegen,
// en in Instellingen een pagina met alle rondes (toonWatIsNieuwOverzicht in main.js).
// Verander UITGAVE als er een nieuwe ronde is; wie de vorige al zag, krijgt de nieuwe dan één keer.
// Nieuwe gebruikers krijgen hem niet: die zien alles meteen in de welkomststappen.
export const UITGAVE = '2026-12-2';
const SLEUTEL = 'watIsNieuwGezien';

export function moetWatIsNieuwTonen() {
  try {
    return localStorage.getItem(SLEUTEL) !== UITGAVE;
  } catch {
    return false;
  }
}
export function markeerWatIsNieuw() {
  try {
    localStorage.setItem(SLEUTEL, UITGAVE);
  } catch {
    // Geen opslag: dan zie je hem volgende keer opnieuw.
  }
}

// Een eenvoudige schets: een groot teken met een paar labels eronder (geen echte gegevens).
const teken = (symbool, labels = []) => `
      <div class="wn-schets wn-teken"><span class="wn-symbool" aria-hidden="true">${symbool}</span>${
        labels.length ? `<div class="wn-pillen">${labels.map((l) => `<span>${l}</span>`).join('')}</div>` : ''
      }</div>`;

// Alle rondes, de nieuwste bovenaan. 'beeld' is een kleine nagebouwde schets van het onderdeel.
// De nieuwste ronde verschijnt één keer vanzelf; alle rondes staan in Instellingen → Wat is nieuw.
export const RONDES = ({ foto = '' } = {}) => [
  {
    uitgave: '2026-12-2',
    maand: 'December 2026 · films en series',
    schermen: [
      {
        label: 'Films en series',
        titel: 'Leeftijd, waardering en genre',
        tekst: 'Op de pagina van een film of serie zie je nu de <b>leeftijd volgens de Kijkwijzer</b> (AL, 6, 9, 12, 14, 16 of 18) en de <b>waardering</b> van kijkers bij TMDB. De <b>genres</b> staan erbij: tik op een genre en je ziet alles uit dat genre in je lijst. Je kunt ook een genre typen in het zoekveld, zoals <b>komedie</b>.',
        waar: 'Films & series → tik op een film of serie',
        beeld: `
      <div class="wn-schets" style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
        <span class="leeftijd">12</span>
        <span class="waardering">★ 7,8 <small>TMDB</small></span>
        <span class="categorie">Komedie</span>
        <span class="categorie">Drama</span>
      </div>`,
        kleur: ['#3671c6', '#0b1a33'],
      },
      {
        label: 'Films en series',
        titel: 'Meer zoals dit',
        tekst: 'Onderaan de pagina van een film of serie staan nu tot twaalf <b>films of series die erop lijken</b>, met jaar, genre en waardering. Tik erop en zet hem met één tik op <b>Wil ik zien</b>. Daarna kom je terug waar je was.',
        waar: 'Onderaan de pagina van een film of serie',
        beeld: teken('🎬', ['Lijkt erop', 'Jaar en genre', '+ Wil ik zien']),
        kleur: ['#1f8a4c', '#0b2a17'],
      },
    ],
  },
  {
    uitgave: '2026-12',
    maand: 'December 2026',
    schermen: [
      {
        label: 'Kijkwijzer',
        titel: 'Het logo kijkt mee',
        tekst: 'De ij van KIJK is klein geworden, met <b>twee rode ogen</b> als puntjes. Bij het openen rollen ze als ballen over de letters, vallen op hun plek en knipperen. Het icoon is nu <b>KijK</b> met de rode ogen; de naam blijft Kijkwijzer.',
        waar: 'Startscherm, bovenin Vandaag en je icoon',
        beeld: teken('👀', ['KijKWIJZER', 'Rollen', 'Knipperen']),
        kleur: ['#ff4d3d', '#3a0b06'],
      },
      {
        label: 'Sportnieuws',
        titel: 'Lees het nieuws in de app',
        tekst: 'Bij Sportnieuws op Vandaag lees je het nieuws nu <b>in de app</b>: twee keer per dag, \'s ochtends en \'s avonds laat, het belangrijkste sportnieuws in eigen woorden samengevat, met de bronnen eronder. Verhalen over <b>jouw clubs en sporters</b> staan bovenaan.',
        waar: 'Vandaag → Sportnieuws, en Alle verhalen',
        beeld: teken('📰', ['Lezen in de app', 'Jouw clubs eerst', 'Bronnen']),
        kleur: ['#1f8a4c', '#0b2a17'],
      },
      {
        label: 'Formule 1',
        titel: 'Meer racegevoel',
        tekst: 'De Formule 1-kaarten tonen nu de <b>auto</b> van het team van jouw coureur, in kleur, met een <b>finishvlag</b>. Bij de eerstvolgende race zie je de <b>strijd om het WK</b> met foto’s, en Jouw coureurs heeft een eigen kaart in de teamkleur.',
        waar: 'Vandaag en Sport → Motorsport',
        beeld: teken('🏁', ['Auto in beeld', 'Strijd om het WK', 'Teamkleur']),
        kleur: ['#3671c6', '#0b0c0e'],
      },
      {
        label: 'Voetbal',
        titel: 'Live',
        tekst: 'Bovenaan Voetbal staat een knop <b>Live</b>. Is er nu een wedstrijd bezig bij jouw clubs of competities, dan wordt het bolletje <b>rood</b>. Tik erop en je ziet alleen wat nu bezig is, met de stand.',
        waar: 'Sport → Voetbal',
        beeld: teken('🔴', ['Live', 'Nu bezig', '2 – 1']),
        kleur: ['#e63b2e', '#5a0f09'],
      },
      {
        label: 'Profiel',
        titel: 'Je eigen profiel',
        tekst: 'Tik rechtsboven op je rondje. Met het <b>potloodje</b> zet je er een foto in. Je ziet je <b>cijfers</b>, je <b>favoriete films en series</b> en al je <b>clubs en sporters</b> bij elkaar.',
        waar: 'Rechtsboven op elk hoofdscherm',
        beeld: teken('👤', ['Foto', 'Favorieten', 'Clubs', 'Sporters']),
        kleur: ['#23262e', '#0f1013'],
      },
      {
        label: 'Kijkwijzer',
        titel: 'Een echt startscherm',
        tekst: 'Bij het openen verschijnt <b>Kijkwijzer</b> letter voor letter op een wit scherm. Daarna vliegt de naam naar boven en wordt hij de kop van Vandaag. Tik erop om het over te slaan.',
        waar: 'Elke keer dat je de app opent',
        beeld: teken('K', ['Van aftrap tot aftiteling']),
        kleur: ['#e63b2e', '#5a0f09'],
      },
      {
        label: 'Sport',
        titel: 'Volg je eigen sporters',
        tekst: 'Kies je <b>coureurs, renners, vechters, tennissers, darters en schaatsers</b>. Ze staan met foto bovenaan hun sport, met hun nieuwste kop en bij vechters hun volgende gevecht.',
        waar: 'Instellingen, bij Sport',
        beeld: teken('🏁', ['Coureurs', 'Renners', 'Tennissers', 'Darters', 'Schaatsers']),
        kleur: ['#1f5aa0', '#0a1f4d'],
      },
      {
        label: 'Sport',
        titel: 'Ook Wielerflits',
        tekst: 'Naast de NOS staan nu ook de koppen van <b>Wielerflits</b> bij je renners. Op Vandaag alleen als ze over jouw renners gaan, zodat het rustig blijft.',
        waar: 'Sport → Fietsen, en op Vandaag',
        beeld: teken('🚴', ['NOS', 'Wielerflits']),
        kleur: ['#f2a900', '#7a4a00'],
      },
      {
        label: 'Voetbal',
        titel: 'Verder vooruit kijken',
        tekst: 'Naast <b>Deze week</b> en <b>Volgende week</b> staat nu <b>Daarna</b>: de wedstrijden tot ongeveer vier weken vooruit. De KNVB Beker volg je als hele competitie, met de lopende ronde.',
        waar: 'Sport → Voetbal',
        beeld: teken('⚽', ['Deze week', 'Volgende week', 'Daarna']),
        kleur: ['#1d6b3a', '#0b2a17'],
      },
      {
        label: 'Kijkwijzer',
        titel: 'Kies wat je wilt zien',
        tekst: 'Gebruik de app voor <b>alles</b>, alleen voor <b>films en series</b>, of alleen voor <b>sport</b>. Wat je niet gebruikt, verdwijnt uit beeld.',
        waar: 'Bovenaan Instellingen',
        beeld: teken('🎬', ['Alles', 'Films & series', 'Sport']),
        kleur: ['#6b3fd6', '#24104f'],
      },
{
    label: 'Vandaag',
    titel: 'Richt Vandaag zelf in',
    tekst: 'Onderaan Vandaag staat nu <b>Vandaag inrichten</b>. Zet blokken aan of uit, en houd <b>⠿</b> vast om een blok met je vinger naar een andere plek te slepen. Zo staat wat jij belangrijk vindt bovenaan.',
    waar: 'Ook in Instellingen, bij Vandaag',
    beeld: `
      <div class="wn-schets wn-inrichten">
        <div class="wn-rij wn-opgetild"><i class="wn-knop aan"></i><span>De stand</span><b>⠿</b></div>
        <div class="wn-rij"><i class="wn-knop aan"></i><span>Sport vandaag</span><b>⠿</b></div>
        <div class="wn-rij"><i class="wn-knop"></i><span>Kijktips</span><b>⠿</b></div>
      </div>`,
    kleur: ['#ff4d3d', '#5a0f09'],
  },
  {
    label: 'Sport',
    titel: 'De stand in één oogopslag',
    tekst: 'Op Vandaag zie je per competitie die je volgt de <b>top drie</b>, en ook het kampioenschap van de Formule 1. <b>Veeg opzij</b> voor de volgende competitie, tik op een kaart voor de hele stand.',
    waar: 'Op Vandaag, onder Vanavond op de NPO',
    beeld: `
      <div class="wn-schets wn-podium">
        <div class="wn-trede t2"><span>2</span></div>
        <div class="wn-trede t1"><span>1</span></div>
        <div class="wn-trede t3"><span>3</span></div>
      </div>`,
    kleur: ['#ff7a1a', '#a8360c'],
  },
  {
    label: 'Sport',
    titel: "Echte foto's",
    tekst: 'Bij een wedstrijd zie je nu het <b>stadion van de thuisclub</b>, en bij de Formule 1 het <b>circuit</b> van de volgende race. Het zijn vrije foto\'s van Wikimedia; wie ze maakte staat er klein bij.',
    waar: 'In Sport en op Vandaag',
    beeld: `
      <div class="wn-schets wn-foto">${foto ? `<img src="${foto}" alt="" />` : ''}
        <span class="wn-fotobron">📷 Stadion · maker · licentie</span>
      </div>`,
    kleur: ['#1d6b3a', '#0b2a17'],
  },
  {
    label: 'Sport',
    titel: 'Sportnieuws, vers en met beeld',
    tekst: 'De koppen van NOS Sport worden nu <b>elk kwartier</b> ververst. Gaat een kop over een bekende sporter of club, dan staat er een <b>foto</b> naast. Tik op een kop om het hele bericht bij de NOS te lezen.',
    waar: 'Op Vandaag, bij Sportnieuws',
    beeld: `
      <div class="wn-schets wn-nieuws">
        <div class="wn-kop"><span></span><i></i></div>
        <div class="wn-kop"><span></span><i></i></div>
        <div class="wn-kop kort"><span></span></div>
      </div>`,
    kleur: ['#1a64d6', '#0a1f4d'],
  },
    ],
  },
  {
    uitgave: '2026-11',
    maand: 'November 2026',
    schermen: [
      {
        label: 'Sport',
        titel: 'De stand',
        tekst: 'Tik op een competitie of op de knop bij de Formule 1 voor de <b>hele stand</b>: Eredivisie, Champions League, de grote buitenlandse competities en het kampioenschap van de F1. Elk uur bijgewerkt.',
        waar: 'Sport → Voetbal en Motorsport',
        beeld: teken('🏆', ['Eredivisie', 'Premier League', 'F1']),
        kleur: ['#ff7a1a', '#a8360c'],
      },
      {
        label: 'Formule 1',
        titel: 'De laatste uitslag',
        tekst: 'Na elke sessie de <b>top drie naast elkaar</b>, met een vrije foto van de coureurs. De rest van de top tien klap je uit.',
        waar: 'Sport → Motorsport',
        beeld: `
      <div class="wn-schets wn-podium">
        <div class="wn-trede t2"><span>2</span></div>
        <div class="wn-trede t1"><span>1</span></div>
        <div class="wn-trede t3"><span>3</span></div>
      </div>`,
        kleur: ['#b3122b', '#3d0710'],
      },
      {
        label: 'Sport',
        titel: 'Meer sporten',
        tekst: 'Naast voetbal en motorsport nu ook <b>wielrennen, veldrijden, mountainbiken, schaatsen, tennis, darten en vechtsport</b>, met kalenders, op Vandaag en in Deze week.',
        waar: 'Instellingen, bij Sport → Andere sporten',
        beeld: teken('🏅', ['Fietsen', 'Schaatsen', 'Tennis', 'Darten', 'Vechtsport']),
        kleur: ['#1a64d6', '#0a1f4d'],
      },
      {
        label: 'Live',
        titel: 'Live standen',
        tekst: 'Speelt een van je clubs, dan zie je de <b>stand tijdens de wedstrijd</b>, elke minuut bijgewerkt. Zet het aan of uit in Instellingen.',
        waar: 'Op Vandaag en in Sport',
        beeld: teken('🔴', ['Live', '2 – 1']),
        kleur: ['#e63b2e', '#5a0f09'],
      },
      {
        label: 'Films & series',
        titel: 'Zoek op maat',
        tekst: 'Zoek een film of serie met <b>keuzes</b> (soort, sfeer, lengte), een voorbeeld dat je goed vond of een eigen omschrijving. Je eigen sterren tellen mee.',
        waar: 'Mijn lijst, het knopje naast het zoekveld',
        beeld: teken('🔎', ['Sfeer', 'Lengte', 'Zoals…']),
        kleur: ['#6b3fd6', '#24104f'],
      },
      {
        label: 'Vandaag',
        titel: 'Nieuw voor jou',
        tekst: 'Elke dag <b>drie tips</b>: recent verschenen bij jouw diensten en in jouw smaak. Daaronder <b>Nieuw op NPO Plus</b>.',
        waar: 'Op Vandaag',
        beeld: teken('✨', ['Tip 1', 'Tip 2', 'Tip 3']),
        kleur: ['#0f8a8a', '#063a3a'],
      },
      {
        label: 'Mijn lijst',
        titel: 'Gestopt met kijken',
        tekst: 'Een nieuwe status voor wat je niet afmaakt. Het staat bij <b>Gezien</b> met een label, en telt mee voor je tips. De <b>kijkdatum</b> vul je voortaan zelf in.',
        waar: 'Op de pagina van een film of serie',
        beeld: teken('⏹', ['Wil ik zien', 'Gezien', 'Gestopt']),
        kleur: ['#4a4f5c', '#181a20'],
      },
    ],
  },
  {
    uitgave: '2026-10',
    maand: 'Oktober 2026 en eerder',
    schermen: [
      {
        label: 'Kijkwijzer',
        titel: 'Welkom',
        tekst: 'Bij de eerste keer helpen een paar <b>welkomststappen</b> je op weg: je naam, je diensten en wat je volgt. Je naam staat als groet op Vandaag.',
        waar: 'Instellingen → Over de app → Welkomststappen',
        beeld: teken('👋', ['Naam', 'Diensten', 'Sport']),
        kleur: ['#e63b2e', '#5a0f09'],
      },
      {
        label: 'Deze week',
        titel: 'Je week in één scherm',
        tekst: 'Van maandag tot en met zondag: <b>wedstrijden, races en nieuwe afleveringen</b> van je series. Met een knop voor <b>Volgende week</b>.',
        waar: 'Knop Deze week onderin',
        beeld: teken('📅', ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo']),
        kleur: ['#1a64d6', '#0a1f4d'],
      },
      {
        label: 'Series',
        titel: 'Waar ben je gebleven?',
        tekst: 'Houd bij welk <b>seizoen en welke aflevering</b> je bent, en ga met één tik naar de volgende. Series met voortgang staan op Vandaag bij <b>Verder kijken</b>.',
        waar: 'Op de pagina van een serie',
        beeld: teken('▶', ['S2 · A5', 'Volgende']),
        kleur: ['#0f8a8a', '#063a3a'],
      },
      {
        label: 'Films & series',
        titel: 'Trailer en acteurs',
        tekst: 'Bij elke titel de <b>trailer</b> en de <b>acteurs</b> met foto en rol. Tik op een acteur voor zijn andere films en series, en zet ze meteen op je lijst.',
        waar: 'Op de pagina van een film of serie',
        beeld: teken('🎭', ['Trailer', 'Acteurs']),
        kleur: ['#6b3fd6', '#24104f'],
      },
      {
        label: 'Mijn lijst',
        titel: 'Vegen om te verwijderen',
        tekst: 'Veeg een titel in je lijst naar links: er verschijnt een <b>prullenbak</b>. Per ongeluk? Tik op <b>Ongedaan maken</b>.',
        waar: 'Mijn lijst',
        beeld: teken('🗑', ['← vegen']),
        kleur: ['#4a4f5c', '#181a20'],
      },
    ],
  },
];

// Toont het venster. Sluiten (Klaar, Overslaan, Escape of buiten tikken) markeert hem als gezien.
// Zonder ronde: de nieuwste. start: bij welk scherm het venster opent.
export function toonWatIsNieuw({ foto = '', uitgave = UITGAVE, start = 0 } = {}) {
  if (document.querySelector('.wn-laag')) return;
  const rondes = RONDES({ foto });
  const ronde = rondes.find((r) => r.uitgave === uitgave) ?? rondes[0];
  const schermen = ronde.schermen;
  const laag = document.createElement('div');
  laag.className = 'wn-laag';
  laag.innerHTML = `
    <div class="wn-venster" role="dialog" aria-modal="true" aria-labelledby="wn-titel-0">
      <div class="wn-boven"><span class="wn-nieuw">${ronde.uitgave === UITGAVE ? 'Nieuw in Kijkwijzer' : ronde.maand}</span><button class="wn-sluit" aria-label="Sluiten">✕</button></div>
      <div class="wn-schermen" tabindex="-1">${schermen
        .map(
          (s, i) => `
        <section class="wn-scherm" aria-label="${i + 1} van ${schermen.length}">
          <div class="wn-beeld" style="--van:${s.kleur[0]};--tot:${s.kleur[1]}">${s.beeld}</div>
          <p class="wn-label">${s.label}</p>
          <h2 id="wn-titel-${i}">${s.titel}</h2>
          <p class="wn-tekst">${s.tekst}</p>
          <p class="wn-waar">${s.waar}</p>
        </section>`
        )
        .join('')}</div>
      <div class="wn-onder">
        <div class="wn-stippen" aria-hidden="true">${schermen.map((_, i) => `<span${i ? '' : ' class="aan"'}></span>`).join('')}</div>
        <button class="hoofdknop wn-verder">Volgende</button>
      </div>
    </div>`;
  document.body.append(laag);
  document.documentElement.classList.add('wn-open');
  const rij = laag.querySelector('.wn-schermen');
  const verder = laag.querySelector('.wn-verder');
  const stippen = [...laag.querySelectorAll('.wn-stippen span')];
  const nu = () => Math.round(rij.scrollLeft / rij.clientWidth);
  const bij = () => {
    const i = nu();
    stippen.forEach((s, k) => s.classList.toggle('aan', k === i));
    verder.textContent = i === schermen.length - 1 ? 'Aan de slag' : 'Volgende';
  };
  rij.addEventListener('scroll', () => requestAnimationFrame(bij), { passive: true });
  const sluit = () => {
    markeerWatIsNieuw();
    document.removeEventListener('keydown', toets);
    document.documentElement.classList.remove('wn-open');
    laag.classList.add('weg');
    setTimeout(() => laag.remove(), 200);
  };
  const toets = (e) => {
    if (e.key === 'Escape') sluit();
    if (e.key === 'ArrowRight') rij.scrollBy({ left: rij.clientWidth, behavior: 'smooth' });
    if (e.key === 'ArrowLeft') rij.scrollBy({ left: -rij.clientWidth, behavior: 'smooth' });
  };
  document.addEventListener('keydown', toets);
  if (start > 0) {
    rij.style.scrollSnapType = 'none';
    rij.scrollLeft = start * rij.clientWidth;
    rij.style.scrollSnapType = '';
    bij();
  }
  verder.addEventListener('click', () => (nu() >= schermen.length - 1 ? sluit() : rij.scrollTo({ left: (nu() + 1) * rij.clientWidth, behavior: 'smooth' })));
  laag.querySelector('.wn-sluit').addEventListener('click', sluit);
  laag.addEventListener('click', (e) => e.target === laag && sluit());
  verder.focus();
}
