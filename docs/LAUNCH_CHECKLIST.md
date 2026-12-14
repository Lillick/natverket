# NÄTVERKET – lanseringschecklista och verifieringsstatus

Senast tekniskt kontrollerad: 2026-12-14. Detta dokument skiljer mellan kontroller som faktiskt har körts och sådant som fortfarande kräver mänsklig eller juridisk verifiering.

## Status: kontrollerad pilot är inte ännu godkänd

Publikt intag är stängt på serversidan. VIKTIGT: den senast verifierade produktionswebben har äldre formulärmarkup som kan se öppen ut, men Edge Function är nu låst. Öppna inte intaget innan alla blockerande punkter nedan är klara.

## Genomfört och verifierat tekniskt

- [x] 42 av 42 tabeller i `public` har RLS aktiverat (live-kontroll 2026-12-14).
- [x] 0 publika tabeller har anon SELECT/INSERT/UPDATE/DELETE-behörighet enligt live-kontroll 2026-12-14.
- [x] 7 publika SECURITY DEFINER-funktioner hittades; aktuell ACL-kontroll visar 0 EXECUTE för `anon` och 0 för `authenticated`.
- [x] Publika intags-RPC:er kan inte köras direkt av anon eller vanliga inloggade användare; Edge Function använder server-side service key.
- [x] Sju admin-RPC:er är ändrade från SECURITY DEFINER till SECURITY INVOKER och använder tabellernas admin-only RLS. Endast is_admin() är kvar som SECURITY DEFINER för att undvika rekursiv RLS-kontroll mot profiles.
- [x] Edge Function `public-intake` är ACTIVE version 22 med `INTAKE_ENABLED = false` (verifierat 2026-12-14).
- [x] Arbetsgrenens webbformulär har `PUBLIC_INTAKE_ENABLED = false`. Produktionsaliaset har äldre formulärmarkup; serverlåset returnerar 503 och tar inte emot uppgifter.
- [x] Företagsansökningar är endast åtkomliga för plattformsadministratör via RLS. Ingen direkt anonym åtkomst.
- [x] Adminvyn har flik för företagsintresse, statusgranskning och intern granskningsanteckning. Godkänd status skapar inte automatiskt konto.
- [x] Adminvyn kan registrera och uppdatera GDPR-rättighetsärenden.
- [x] Databasen har metadata-baserad audit-logg med 13 triggers, inklusive CRM och företagsansökningar.
- [x] Tenant-organisationens SELECT-policy har korrigerats så att aktiv medlemsrad jämförs mot organisationens faktiska ID.
- [x] CRM-uppdateringar låser skaparattribution till aktuell användare.
- [x] Live-kontrollen visar inga anon-grants till publika tabeller och inga EXECUTE-rättigheter för anon/authenticated på de sju kontrollerade SECURITY DEFINER-funktionerna. Security Advisor har samtidigt kvar varningar om multipla tillåtande policies, oindexerade foreign keys, oanvända index och två server-only-tabeller utan policies; se aktuell Advisor innan pilot.

## Kvarvarande tekniska kontroller före pilot

- [ ] Testa med två separata företagskonton och två organisationer: konto A får aldrig läsa, ändra eller se konto B:s kontakter, affärer, aktiviteter eller uppgifter.
- [ ] Testa rollerna owner, admin, member och viewer med riktiga testkonton.
- [ ] Testa administratörsinloggning, utloggning, lösenordsåterställning, e-postbekräftelse och sessionsutgång.
- [ ] Aktivera MFA för administratörskontot där det stöds.
- [ ] Testa de sju SECURITY INVOKER-admin-RPC:erna med både admin och vanligt konto. is_admin() är fortsatt SECURITY DEFINER eftersom den måste läsa adminroll utan rekursiv RLS; funktionen returnerar endast sant/falskt och anon saknar EXECUTE.
- [ ] Slutför test av formulärens server-side validering, honeypot, storleksgräns, CORS och rate-limit innan intaget öppnas. Rate-limit behöver testas även vid samtidiga anrop.
- [ ] Kontrollera att endast publishable/anon-nyckel finns i klientkod. Service-role/secret får endast finnas som server-side secret.
- [ ] Verifiera Vercel-deploy, domän, HTTPS, mobil och desktop i riktiga webbläsare. GitHub-commit är inte i sig bevis på lyckad Vercel-deploy.
- [ ] Säkerhetskopiera databasen och genomför dokumenterat återställningstest.
- [ ] Kontrollera loggning, incidentlarm, kontaktvägar och vem som bevakar inkomna ansökningar.

## Supabase-varningar som kräver beslut

- [ ] Leaked Password Protection är avstängt. Supabase dokumenterar att skyddet mot kända läckta lösenord kräver Pro-plan eller högre. Aktivera om planen redan stöder det; uppgradera inte utan kostnadsbeslut.
- [ ] Security Advisor varnar för åtta SECURITY DEFINER-funktioner som kan anropas av authenticated. Funktionerna är avsedda för adminflödet och innehåller admin-kontroller. De ska testas med vanligt konto och dokumenteras; varningen är inte ett bevis på sårbarhet men får inte ignoreras.
- [ ] `public_intake_rate_limits` har RLS och saknar policyer/klientbehörigheter avsiktligt. Endast server-side service role ska använda tabellen.

## GDPR och juridik – blockerar publik registrering

Följande uppgifter kan inte fyllas i korrekt genom kod utan beslut från verksamheten:

- [ ] Fastställ vilken juridisk person som är personuppgiftsansvarig och dess fullständiga namn.
- [ ] Fastställ offentlig kontaktadress för dataskyddsfrågor och postadress.
- [ ] Dokumentera ändamål och rättslig grund separat för företagsintresse, kundförfrågningar, leverantörsprofiler, CRM, matchning, marknadsföring och nyhetsbrev.
- [ ] Bestäm lagringstid/gallringsregel för varje kategori och hur gallring genomförs.
- [ ] Lista personuppgiftsbiträden och underbiträden (hosting, databas, e-post, analys, support), var data behandlas och eventuella tredjelandsöverföringar.
- [ ] Teckna/granska personuppgiftsbiträdesavtal där det behövs.
- [ ] Färdigställ integritetspolicy med registrerades rättigheter, klagomål till IMY, mottagare, överföringar och lagringstider.
- [ ] Färdigställ villkor och ansvarsfördelning för förmedlingsmodellen. Granska konsumentinformation, avtalspart, avgifter, avbokning, reklamation, försäkring, tillstånd, skatt och RUT/ROT-information.
- [ ] Bedöm cookies, lokal lagring, analys och eventuella spårningstekniker. Lägg bara till samtyckesbanner om icke-nödvändiga cookies/spårning faktiskt används.
- [ ] Dokumentera incidentrutin, register över behandlingar och bedöm om DPIA krävs.
- [ ] Låt integritetspolicy och användarvillkor granskas juridiskt innan publik lansering.

## Pilotupplägg som rekommenderas

1. Börja med en sluten pilot för ett fåtal företag som kontaktas manuellt.
2. Ta emot företagsintresse först när integritetstext, rättslig grund, lagring och server-side rate-limit är färdiga.
3. Granska företagen manuellt och verifiera kontaktperson/bolag innan konto skapas.
4. Skapa företagskonto och medlemskap manuellt. Ingen självregistrering eller automatiskt godkännande i första piloten.
5. Testa två separata företag och dokumentera att dataisoleringen fungerar.
6. Öppna därefter för en begränsad pilot. Publik kund-/personregistrering och betalningar är separata beslut.

## Viktigt

Tekniska kontroller är inte juridiskt GDPR-godkännande, penetrationstest eller garanti för felfri drift. Öppna inte formulär och lägg inte in riktiga personuppgifter förrän blockerande punkter är genomförda.


## Driftspärr – verifierad 2026-12-14
- [x] Identifierat konflikt: Supabase version 21 hade `INTAKE_ENABLED = true`, medan README och lanseringschecklista beskrev intaget som stängt.
- [x] Stängt intaget genom att driftsätta `public-intake` version 22 med `INTAKE_ENABLED = false`.
- [x] Verifierat att version 22 är ACTIVE. Ingen databasbehörighet, RLS-policy eller betalningsinställning ändrades.
- [ ] Publicera den stängda formulärvyn till produktionsaliaset efter visuell kontroll. Fram till dess kan den äldre produktionssidan visa formulär som inte går att skicka.
- [ ] Öppna intaget först efter juridisk, teknisk och operativ lanseringsgrind.


## Extra verifiering efter 25 + 25 förbättringar
- [ ] Kontrollera svensk synonymbaserad tjänstesökning, rensa-knapp, Escape och tomt sökresultat i mobil och desktop.
- [ ] Kontrollera navigation, tangentbordsfokus och reducerad rörelse.
- [ ] Kontrollera PRO:s prioriteringskort med försenade uppgifter, kommande deadlines och aktiva affärer.
- [ ] Kontrollera PRO-flikar med tangentbord och skärmläsarens aria-selected.
- [ ] Kontrollera PRO med owner, admin, member och viewer; UI-roller får inte ersätta RLS/API-behörighet.
- [ ] Bekräfta att supabase/functions/public-intake/index.ts och live Edge Function version 22 båda har INTAKE_ENABLED = false tills intaget godkänns.


## Klicktest – före produktionssättning
- [ ] På publika sidan: klicka på varje kategori på bild, rubrik och kortyta; kontrollera att rätt behovsflöde öppnas.
- [ ] På publika sidan: klicka på varje navigationslänk och CTA på desktop och mobil.
- [ ] Kontrollera att stängda formulär visar ett meddelande vid klick och inte skickar eller lagrar uppgifter.
- [ ] Testa sökning, synonymträffar, Escape och Rensa.
- [ ] I PRO: testa alla fem flikar, knapparna Ny kontakt/Ny affär/Ny uppgift, Spara, Uppdatera och Logga ut.
- [ ] I PRO: testa Ctrl/Cmd+K, Alt+1–5, Escape, sök/Rensa och CSV-export i Excel/Numbers.
- [ ] Testa med owner, admin, member och viewer; kontrollera att läsbehörighet inte kan skriva via API.
- [ ] Verifiera med riktig webbläsare och testkonton. Preview READY är inte samma sak som ett genomfört end-to-end-test.
