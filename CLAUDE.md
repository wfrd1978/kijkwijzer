# CLAUDE.md — Kijkwijzer

Lees dit bestand en SPEC.md aan het begin van elke sessie.

## Voor wie en waarom

Kijkwijzer is een persoonlijke mobiele webapp om films en series bij te houden. De eigenaar is geen programmeur. Het doel is een rustige, betrouwbare app die echt gebruikt wordt: snel toevoegen, direct zien waar je iets kunt kijken, en je eigen oordeel bewaren. Eenvoud gaat boven features. Kijkwijzer wordt gebouwd op dezelfde manier als de boekenapp van de eigenaar (repository `boeken-app`); houd beide apps herkenbaar gelijk.

## Fases

1. **Kern** — sleutel instellen; zoeken en toevoegen; status, sterren, kijkdatum, notitie; waar kijken in NL; mijn lijst met zoeken en filteren; dubbel-waarschuwing; backup/terugzetten naar Google Drive; mijn diensten; samen kijken delen; ontdekken; tips voor mij.
2. **Verdieping** — voortgang bij series, melding als een titel bij je dienst verschijnt, trailer, acteurs bij films en series, sport: Formule 1, wielrennen en voetbal.
3. **Delen** — lijsten en tips delen; mogelijke koppeling met de boekenapp.

Werk alleen aan de fase die actief is. Fase 1 is af. Nu actief: **Fase 2**.

## Gekozen techniek (en waarom, in gewoon Nederlands)

| Onderdeel | Keuze | Waarom |
|---|---|---|
| Soort app | Webapp die je op je beginscherm zet (PWA) | Werkt als een app, zonder App Store |
| Bouwgereedschap | Vite + gewoon JavaScript, geen framework | Gelijk aan de boekenapp; weinig onderdelen, makkelijk te volgen |
| Opslag | IndexedDB op de telefoon, via Dexie.js | Gelijk aan de boekenapp; werkt offline |
| Backup | JSON-bestand via het deelmenu naar Google Drive (map Kijkwijzer) | Gratis, data blijft van de eigenaar |
| Film- en seriegegevens | TMDB (gratis sleutel, door de eigenaar zelf in de app geplakt) | Beste gratis bron, inclusief NL-streaminginfo |
| Online zetten | GitHub Pages via GitHub Actions, automatisch bij elke push en elke ochtend | Gratis; geen server nodig |
| Voetbalschema | football-data.org, opgehaald door GitHub tijdens het online zetten (`scripts/voetbal.mjs`) en klaargezet als `voetbal.json` | football-data staat ophalen vanuit de app niet toe; de sleutel staat als GitHub-geheim `FOOTBALL_DATA_KEY`, niet in de code |
| Europa League, Conference League en KNVB Beker | TheSportsDB (gratis sleutel '123'), met OpenLigaDB als vangnet; ook opgehaald door `scripts/voetbal.mjs` en in `voetbal.json` gezet | Football-data heeft ze niet gratis; beide bronnen zijn gratis en open |
| Live standen | Het scorebord van ESPN voor alle competities (niet officieel; alleen in deze app, bewuste keuze van de eigenaar), met OpenLigaDB als reserve; de Tweede Divisie (sinds 2026/27 niet meer bij ESPN) via het live-overzicht van TheSportsDB (gratis sleutel '123') | Alleen tijdens een wedstrijd, elke minuut; aan/uit in Instellingen |
| Tweede Divisie (o.a. GVVV) en boksen | TheSportsDB (gratis sleutel '123'): de Tweede Divisie 's nachts via `scripts/voetbal.mjs`, de eerstvolgende bokspartij haalt de app zelf, één keer per dag | Gratis en open; geen andere gratis bron |
| Landentoernooien (Nations League, EK, WK) en motorsport (MotoGP, DTM, GT World Challenge, WEC) | TheSportsDB (gratis sleutel '123'), 's nachts opgehaald door GitHub (`scripts/voetbal.mjs`, `scripts/motorsport.mjs`); de eerstvolgende interland per gekozen land haalt de app zelf, één keer per dag | Gratis en open; geen eigen sleutel nodig |
| Sportnieuws | Koppen uit de RSS-feeds van NOS Sport en (sinds 5 december 2026) de openbare feed van Wielerflits, elk kwartier opgehaald door GitHub (`scripts/nieuws.mjs` → `nieuws.json`) | Volgens artikel 7 van de NOS-voorwaarden alleen de kop, letterlijk, met bronvermelding en link. Wielerflits op dezelfde manier (kop, bron, link), zonder uitdrukkelijke toestemming: bewuste keuze van de eigenaar. DPG-sites staan overnemen niet toe |
| Sportverhalen (lezen in de app) | Een geplande taak ('Sportverhalen Kijkwijzer', 06:43 en 23:43) zoekt het nieuws van alle sporten in de app, controleert het in meerdere bronnen en schrijft het in eigen woorden in `public/verhalen.json`, met bronnen en links. De gedeelde app leest dit bestand mee | Nieuwssites staan overnemen niet toe; een eigen samenvatting met bronvermelding wel, zoals het boekennieuws van de boekenapp. Het bestand is openbaar en dus algemeen |
| Foto's van sporters en coureurs | Eerst een vrije foto van Wikipedia; anders een foto van TheSportsDB, 's nachts opgehaald door GitHub (`scripts/fotos.mjs` → `fotos.json`) | Niet vrij van rechten: bewuste keuze van de eigenaar, voor eigen gebruik, met bron in beeld |
| Sportfoto's (stadions, circuits) | Vrije foto's van Wikimedia Commons via Wikidata, 's nachts opgehaald door GitHub (`scripts/fotos.mjs` → `fotos.json`), met maker en licentie in beeld | Gratis en vrij te gebruiken; officiële en TheSportsDB-foto's hebben onduidelijke rechten |

Geen betaalde diensten, geen eigen server en geen sleutels in de code. De TMDB-sleutel komt alleen in de opslag op de telefoon; de football-data-sleutel alleen als geheim in GitHub. De versie in de app is het moment van de laatste codewijziging, zodat de dagelijkse run geen melding "Nieuwe versie" geeft.

Adres van de app: https://wfrd1978.github.io/kijkwijzer/

Naam in de app: **Kijkwijzer** — *Van aftrap tot aftiteling.* (Op 4 december 2026 een paar uur Spotlight geheten; op verzoek van de eigenaar terug naar Kijkwijzer. Sinds 5 december 2026 heeft de kleine ij van KIJK twee rode ogen als puntjes, en is het icoon KijK met de rode ogen; de naam blijft Kijkwijzer.)

## De gedeelde app (apart project)

**Woordgebruik:** de eigenaar spreekt van **"mijn eigen app"** (deze repository) en **"de gedeelde app"** (`kijkwijzer-app`). Standaard wordt er in mijn eigen app ontwikkeld; de gedeelde app wordt alleen aangepast als de eigenaar daar specifiek om vraagt.

Voor familie en vrienden is er een apart project: repository `kijkwijzer-app`, adres https://wfrd1978.github.io/kijkwijzer-app/. Het is een kopie van deze app met een eigen geschiedenis; de twee worden los van elkaar ontwikkeld. Verbeteringen gaan alleen over als de eigenaar daarom vraagt. Omdat beide apps op hetzelfde webadres staan, gebruikt die app een eigen database en een voorvoegsel voor zijn opslag; deze app mag sleutels met een voorvoegsel en de opslag van die app niet aanraken.

## Werkafspraken

1. **Kleine stappen.** Eén stap = één zichtbaar resultaat dat de eigenaar op de telefoon kan testen. Begin elke stap met één zin: wat we gaan bouwen en hoe je het test.
2. **De eigenaar test zelf.** Na elke stap geef je het adres en een korte testinstructie (maximaal drie handelingen). Pas als de eigenaar zegt dat het werkt, is de stap klaar.
3. **Git-commit na elke werkende stap.** Duidelijk Nederlands bericht, bijvoorbeeld Stap 3: sterren en notitie toevoegen. Nooit committen wat nog niet werkt.
4. **Uitleg in gewoon Nederlands.** Licht keuzes kort toe: wat, waarom, en wat het alternatief was. Geen vakjargon zonder uitleg. Vraag het bij twijfel in plaats van te gokken.
5. **Data is heilig.** Nooit iets wijzigen aan de opslag of backup zonder de eigenaar te waarschuwen en eerst een backup te laten maken.
6. **Spec bijhouden.** Verandert er iets aan de plannen, werk dan SPEC.md bij in dezelfde commit. De versies in deze repository zijn leidend.
7. **Hergebruik de boekenapp.** Neem onderdelen die daar al werken (backup, sterren, dubbel-waarschuwing, PWA-opzet) over in plaats van ze opnieuw te bedenken.
8. **Privacy.** Noem nergens de naam, het mailadres of andere persoonsgegevens van de eigenaar: niet in code, documentatie, README, commitberichten of de app zelf. Gebruik "de eigenaar" of "je". Commits gaan op naam van het GitHub-account met het `noreply`-adres van GitHub.

## Stappenplan Fase 1

| Stap | Resultaat om te testen |
|---|---|
| 0 | Lege app online op GitHub Pages en op het beginscherm te zetten |
| 1 | TMDB-sleutel instellen; zoeken op titel met posters |
| 2 | Titel toevoegen; lijst met posters |
| 3 | Titel openen: status, sterren, kijkdatum, notitie; wijzigen en verwijderen |
| 4 | Waar kijken in NL op de titelpagina |
| 5 | Zoeken, filteren en sorteren in mijn lijst + dubbel-waarschuwing |
| 6 | Backup maken en terugzetten (+ herinnering na 14 dagen) |
| 7 | Mijn diensten: per dienst Abonnement / Tonen / Verbergen; "Bij jou te zien" en doorklikken op de titelpagina |
| 8 | Samen kijken: titel delen als uitnodiging, met optioneel dag en tijd |
| 9 | Ontdekken: trending + filter op mijn diensten |
| 10 | Tips voor mij |

## Stappenplan Fase 2

| Stap | Resultaat om te testen |
|---|---|
| 11 | Trailer en acteurs (foto en rol) op de titelpagina |
| 12 | Tikken op een acteur: andere films en series met die acteur, en die op je lijst zetten |
| 13 | Zoeken op acteur in Mijn lijst |
| 14 | Melding in de app: "Nieuw bij jouw diensten" voor titels op Wil ik zien (bij openen, max. 1x per dag gecontroleerd; geen pushmelding, want geen server) |
| 15 | Voortgang bij series: bij welk seizoen en welke aflevering je bent, met één tik naar de volgende aflevering |
| 16 | Sport: nieuw scherm in het menu, met Formule 1 (komende races in Nederlandse tijd, en waar te zien) |
| 17 | Wielrennen in Sport: kalender van de grote koersen met zender, meegeleverd in de app en per seizoen bijgewerkt |
| 18 | Voetbal in Sport: wedstrijdschema via football-data.org. Kan niet rechtstreeks vanuit de app; bij de start kiezen of GitHub het dagelijks ophaalt (sleutel als GitHub-geheim) |
| vervallen | Films en series op gewone tv: geen toegestane gratis tv-gids, en niet nodig |
| vervallen | Importeren uit Letterboxd/IMDb/Netflix: er is geen kijkgeschiedenis om te importeren |

## Stappenplan Nieuw ontwerp (na fase 2)

Gebaseerd op de schets "Kijkwijzer – schets nieuw ontwerp" en de keuzes in SPEC.md (werklijst).

| Stap | Resultaat om te testen |
|---|---|
| 19 | Nieuwe look op alle schermen: stevige smalle koppenletter, donker als basis, felle accentkleur (letters in de app zelf, niet van Google) |
| 20 | Nieuwe indeling: onderin Vandaag, Films & series (Ontdekken · Wil ik zien · Gezien, één zoekveld) en Sport; Instellingen als tandwiel |
| 21 | Status Bezig opheffen (eerst backup): series met voortgang staan bij Wil ik zien en op Vandaag bij Verder kijken |
| 22 | Vandaag compleet: kijktip uit je lijst bij jouw diensten, en Deze week (maandag tot en met zondag) |
| 23 | Sport met schakelaar Voetbal · Formule 1 · Wielrennen |
| 24 | Instellingen opgeschoond in vier blokken |

Het nieuwe ontwerp is af (stap 19–24).

## Stappenplan Vandaag verder inrichten

| Stap | Resultaat om te testen |
|---|---|
| 25 | Nieuwe afleveringen van series op je lijst: op Vandaag (gisteren en vandaag) en in Deze week |
| 26 | Deze week: eerst als blok op Vandaag ("Straks deze week"), daarna (op verzoek) een eigen knop onderin |
| 26b | Nieuw voor jou op Vandaag: elke dag een recent verschenen film of serie bij jouw diensten, in jouw smaak |
| 27 | Nieuws op Vandaag; eerst samen een gratis, toegestane bron kiezen |

## Geplande taken (als de bouwsessie kwijt is)

Aan de bouwsessie gekoppeld: 'Sportverhalen Kijkwijzer' (dagelijks 06:43 en 23:43, `public/verhalen.json`), 'Onderhoud sportgegevens Kijkwijzer' (elke 8e van de maand, 19:54, beide apps) en de herinneringen 'wintersportkalenders bijwerken' (1 maart 2027) en 'zomersportkalenders bijwerken' (1 oktober 2027). De opdrachten staan privé in de account bij de geplande taken. Is de sessie weg: in een nieuwe sessie met deze repository de taken opzoeken (list_triggers), hun opdracht overnemen, opnieuw aan de nieuwe sessie koppelen (zelfde tijden), de oude verwijderen en een proefrun doen.
