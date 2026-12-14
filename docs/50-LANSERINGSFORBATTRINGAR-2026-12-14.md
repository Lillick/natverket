# NÄTVERKET + NÄTVERKET PRO – 25 + 25 lanseringsförbättringar
Datum: 2026-12-14
Arbetsgren: improve/20-launch-and-crm-upgrades

## NÄTVERKET – 25 förbättringar
1. Svensk teckennormalisering i tjänstesökningen.
2. Synonym- och närliggande sökord för flyttstäd, hundrastning, quiz, LED-skärm och IT-support.
3. Resultaträknare för matchande tjänsteområden.
4. Tydlig rensa-knapp.
5. Escape-tangenten rensar sökningen.
6. Hjälpsamt tomt sökresultat med förslag på bredare ord.
7. Tillgänglig sökroll och etikett.
8. Tydligare navigation med lagerordning.
9. Mobilnavigation som kan bläddras horisontellt.
10. Synliga tangentbordsfokus på länkar, knappar och fält.
11. Stöd för reducerad rörelse.
12. Formulärknappar hålls avstängda medan publikt intag är stängt.
13. Statusmeddelanden får konsekventa ARIA-live-attribut.
14. Canonical-länk för indexering.
15. Temafärg för mobilens webbläsarchrome.
16. Ankarnavigering får scrollmarginal.
17. Skydd mot horisontell overflow.
18. Samma sökflöde fungerar med tangentbord och pekskärm.
19. Träffantal uppdateras direkt.
20. Kategorikort filtreras utan sidomladdning.
21. Tomt läge ger konkret väg vidare.
22. CTA-länkar får tydligare tillgängliga namn.
23. Stängt formulärläge samlar inte in personuppgifter.
24. Privat- och företagsvägarna hålls tydliga.
25. Lanseringsstatus visar att pilot förbereds för hela Sverige och att intaget är stängt tills kontrollerna är klara.

## NÄTVERKET PRO – 25 förbättringar
1. Ny arbetsöversikt räknar försenade uppgifter.
2. Räknare för uppgifter med deadline inom sju dagar.
3. Räknare för aktiva affärsmöjligheter.
4. Försenade uppgifter markeras som prioriterade.
5. Noll försenade uppgifter visas som positiv status.
6. Statistikrutorna får bättre radbrytning.
7. Tydliga tangentbordsfokusmarkeringar.
8. Klickytor får bättre minsta höjd.
9. Flikar får tab-roller och aria-selected.
10. Flikar kan styras med piltangenter, Home och End.
11. Aktiv flik får korrekt tangentbordsposition.
12. Flikraden blir lättare att nå under scroll.
13. Hoppa-till-arbetsyta-länk för tangentbordsanvändare.
14. Inloggningsfel fångas upp med begripligt meddelande.
15. Inloggningsknappen får konsekvent upptagetläge.
16. E-postfält får autofyllnings- och inputMode-hintar.
17. Telefonfält får telefonanpassade hintar.
18. Datumfält får dagens datum som lägsta datum där det är relevant.
19. Sökfält kan rensas med Escape.
20. Sökfält undviker olämplig autofyllning.
21. Formulär får tydligare upptagetläge vid sparning.
22. Online/offline-händelser ger tydlig återkoppling.
23. Mobilvyn får en kolumn på mycket smala skärmar.
24. Rörelse stängs av vid användarpreferens.
25. Befintliga organisationsfilter, rollkontroller och RLS fortsätter vara grunden för dataåtkomst; UI ersätter aldrig serverbehörighet.

## Lanseringsgrind – fortfarande blockerande
- [ ] Kontrollera preview i mobil och desktop.
- [ ] Testa sökning med svenska termer och synonymer.
- [ ] Testa företagsinloggning med separata organisationer och roller.
- [ ] Verifiera att vanliga medlemmar och viewer inte kan utföra otillåtna ändringar via API.
- [ ] Testa lösenordsåterställning, session och utloggning.
- [ ] Färdigställ juridiskt ansvarig part, dataskyddskontakt, lagringstider, personuppgiftsbiträden, integritetspolicy och villkor.
- [ ] Genomför backup- och återställningstest.
- [ ] Bestäm pilotbemanning, supportadress och incidentansvar.
- [ ] Testa Stripe-flöde i testläge innan riktiga betalningar tas emot.
- [ ] Öppna inte public-intake förrän ovanstående är godkänt.

## Säkerhetsnotering
Supabase Edge Function public-intake är live i version 22 och INTAKE_ENABLED = false. Källfilen i arbetsgrenen synkas till samma verifierade version så att en framtida deploy inte av misstag återöppnar intaget. Ingen databasbehörighet, RLS-policy, kunddata eller betalningskonfiguration ändras i denna release.