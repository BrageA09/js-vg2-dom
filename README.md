# JavaScript og DOM

I denne oppgaven kobler du JavaScript til en nettside. Så langt har koden din kjørt i konsollen. Nå skal den endre det brukeren ser: tekst, farger, lister og knapper.

**DOM** (Document Object Model) er nettleserens oversikt over alt som finnes på en nettside. Med JavaScript kan du finne et element i DOM-en og endre det mens siden er åpen.

## Innhold

Oppgaven er delt inn i to oppgaver: BreiLAN og Bollefabrikken på Breivang VGS. Begge oppgavene inneholder ferdig .html og .css, oppgavene ligger i .js filene i hver mappe. 

- `index.html` – nettsiden. Den er ferdig, og du trenger ikke endre den.
- `style.css` – utseendet. Det er også ferdig.
- `oppgaver.js` – her står oppgavene, og her skriver du koden din.

`breilan/` har i tillegg mappen `media/` med logoene. Nettsiden er laget etter [breilan.no](https://breilan.no/). 

## Hendelser du kan lytte etter


```javascript
element.addEventListener("hendelse", function () {
  // koden som skal kjøres
});
```

| Hendelse | Skjer når … |
|---|---|
| `"click"` | noen klikker, eks knapp|
| `"input"` | teksten i et felt endres, for hver bokstav |
| `"submit"` | et skjema sendes (husk `event.preventDefault()`) |
| `"change"` | en verdi er valgt, for eksempel i en nedtrekksliste |
| `"keydown"` | en tast trykkes ned |
| `"mouseover"` / `"mouseout"` | musa går inn på / ut av et element |
| `"dblclick"` | noen dobbeltklikker |
| `"focus"` / `"blur"` | et felt blir valgt / forlatt |

Full liste: [MDN – Event reference](https://developer.mozilla.org/en-US/docs/Web/Events)


## Når du står fast

1. Les feilmeldingen i konsollen. Hvilken linje står det?
2. Sjekk at id-en i JavaScript er skrevet nøyaktig som i HTML. Store og små bokstaver teller.
3. Bruk `console.log()` for å se hva en variabel inneholder.
4. Les hintet under oppgaven.
5. Spør sidemannen, og så læreren.

Bruk av KI følger KI-reglementet. Legg også ved hvordan du har brukt KI. 

## Refleksjon

Når du er ferdig med oppgavene, fyller du ut `refleksjon.md`. Svar kort og med egne ord.

## Levering

Velg én av disse måtene:

- **Zip-fil:** Komprimer hele mappen til en zip-fil og last den opp.
- **Offentlig repo:** Gjør repoet ditt public på GitHub (Settings → Danger Zone → Change visibility) og lever lenken.

> **Advarsel:** Et public repo kan ses av alle på internett. Vil du ikke det, leverer du heller som zip-fil. Leverer du via et public repo, må du sjekke at ingen filer inneholder sensitiv informasjon, som passord, API-nøkler, fullt navn, adresse eller telefonnummer.

Sjekk at `refleksjon.md` er fylt ut, og at alt er pushet før du leverer.

## Vurdering

Det som teller mest, er innsats og at du forstår koden du har skrevet.

| Kompetansemål | Lav måloppnåelse | Middels måloppnåelse | Høy måloppnåelse |
|---|---|---|---|
| Vurdere fordeler og ulemper ved ulike programmeringsspråk og velge og anvende relevante programmeringsspråk og algoritmer i eget arbeid | Har gjort noen av de grunnleggende oppgavene, med hjelp | Har gjort de grunnleggende oppgavene i begge delene og kan forklare koden sin | Har gjort ekstraoppgavene og kan forklare hvordan delene av koden henger sammen |
| Vurdere brukergrensesnitt til IT-tjenester og designe tjenester som er tilpasset brukernes behov | Siden og spillet viser tekst og reagerer på klikk | Brukeren får tydelige meldinger, for eksempel ved tomt felt eller for få boller | Har gjort grep som gjør siden lettere å bruke, for eksempel vis/skjul, lys modus eller eget tema |
| Gjøre rede for hensikten med teknisk dokumentasjon og utarbeide teknisk dokumentasjon for IT-løsninger | `refleksjon.md` er delvis fylt ut | Alle spørsmål i `refleksjon.md` er besvart | Svarene er presise og bruker riktige begreper som DOM, hendelse og funksjon |
| Beskrive og anvende relevante versjonskontrollsystemer i utviklingsprosjekter | Har lagret koden i et repo på GitHub | Har committet underveis med forståelige meldinger | Har én commit per oppgave med tydelige meldinger |
