import { describe, it, expect } from 'vitest';
import { maakSportLijst, komendeDagen, zenderTekst } from '../scripts/sportvandaag.mjs';

describe('sport-vandaag.json', () => {
  const nu = new Date('2027-01-01T08:00:00Z');

  it('telt zeven dagen vanaf vandaag in Nederland', () => {
    expect(komendeDagen(new Date('2026-12-31T23:30:00Z'))[0]).toBe('2027-01-01');
    expect(komendeDagen(nu)).toHaveLength(7);
  });

  it('kiest een zekere zender, anders een met vraagteken', () => {
    expect(zenderTekst([{ naam: 'NOS', zeker: false }, { naam: 'Ziggo Sport', zeker: true }])).toBe('Ziggo Sport');
    expect(zenderTekst([{ naam: 'NOS', zeker: false }])).toBe('NOS?');
    expect(zenderTekst([])).toBe('');
  });

  it('zet voetbal binnen de week erin, in Nederlandse tijd en op volgorde', () => {
    const voetbal = { wedstrijden: [
      { competitie: 'PL', start: '2027-01-02T15:00:00Z', thuis: { naam: 'Arsenal' }, uit: { naam: 'Everton' } },
      { competitie: 'DED', start: '2027-01-02T11:30:00Z', thuis: { naam: 'PSV' }, uit: { naam: 'Ajax' } },
      { competitie: 'PL', start: '2027-01-20T15:00:00Z', thuis: { naam: 'Later' }, uit: { naam: 'Te laat' } },
    ] };
    const d = maakSportLijst({ voetbal, nu });
    const bal = d.items.filter((i) => i.sport === 'voetbal');
    expect(bal.map((i) => i.naam)).toEqual(['PSV – Ajax', 'Arsenal – Everton']);
    expect(bal[0]).toMatchObject({ dag: '2027-01-02', tijd: '12:30', zender: 'ESPN', thuis: 'PSV' });
    expect(bal[1]).toMatchObject({ tijd: '16:00', zender: 'Viaplay' });
  });

  it('geeft een begintijd alleen op de eerste dag van een kalenderevenement', () => {
    const d = maakSportLijst({ nu });
    for (const i of d.items.filter((x) => x.tijd && x.sport !== 'voetbal')) expect(i.start).toMatch(/Z$/);
    expect(d.vandaag).toBe('2027-01-01');
    expect(d.app).toContain('/kijkwijzer/');
  });
});
