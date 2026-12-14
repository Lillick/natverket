# NÄTVERKET – 20 förbättringar i webbgrenen
Datum: 2026-12-14
Branch: `improve/20-launch-and-crm-upgrades`
Preview: https://natverket-fx9qjj1ki-naetverket.vercel.app/

Dessa förbättringar är implementerade i `index.html` i arbetsgrenen och byggda i en Vercel Preview som nått READY. De är inte publicerade på produktionsaliaset.

## 20 genomförda förbättringar

1. Hoppa-till-innehåll-länk för tangentbords- och skärmläsaranvändare.
2. Tydlig fokusmarkering för tangentbordsnavigering.
3. Minst 44 px klick-/tryckyta för knappar och länkar.
4. Bättre touch-hantering på mobil.
5. 16 px formulärtext för att undvika oönskad zoom på iPhone.
6. Skydd mot horisontell sidscrollning.
7. Mjuk ankarnavigering med hänsyn till reducerad rörelse.
8. Respekt för operativsystemets inställning för minskad animation.
9. Tydligare visuellt läge för inaktiva knappar och fält.
10. Laddningsindikator på knappar under formulärsändning.
11. Stabil höjd och bättre läsbarhet för statusmeddelanden.
12. Synligare markering av ogiltiga fält.
13. Tydligare etiketter och radavstånd i formulär.
14. Förbättrad lagerordning för hero-/innehållsytor.
15. Säkrare responsiv layout med min-width-skydd.
16. Bilder begränsas till behållarens bredd.
17. Länkar kan radbrytas utan att spränga mobil-layouten.
18. Primära CTA-länkar blir fullbredd på små skärmar.
19. Bilder får lazy-loading och asynkron avkodning.
20. Statusregioner får konsekventa ARIA-attribut och tydliga uppdateringar.

## Ytterligare robusthet i formulärhanteraren
- Dubbla inskickningar blockeras per formulär.
- Textvärden trimmas och e-post normaliseras till gemener.
- 12 sekunders timeout med begripligt felmeddelande.
- Offline-läge upptäcks före nätverksanrop och visas i gränssnittet.
- Anrop skickas utan cookies/credentials och med `cache: no-store`.
- Ogiltiga JSON-svar hanteras utan att UI:t fastnar i laddningsläge.
- Korrekta autofyllningshintar för e-post, telefon, ort, namn och företag.

## Intagskonflikten – löst på serversidan
- Identifierat att tidigare Edge Function version 21 hade `INTAKE_ENABLED = true`.
- Driftsatt version 22 med `INTAKE_ENABLED = false`.
- Lästs tillbaka version 22 och verifierat att avstängningsflaggan är `false` och att funktionen svarar 503 innan den behandlar formulärdata.
- Produktionswebben kan fortfarande visa äldre formulär tills den nya webbgrenen publiceras. Serverlåset hindrar att formulärdata tas emot under tiden.

## Releasegräns
- Preview är READY.
- Produktionsaliaset har inte ändrats.
- Ingen databas, RLS-policy, betalningsinställning eller kunddata har ändrats.
- Nästa steg är visuell kontroll av preview och därefter separat beslut om produktionssättning.
