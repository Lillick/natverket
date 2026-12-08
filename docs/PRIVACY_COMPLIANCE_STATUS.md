# NÄTVERKET – dataskyddsstatus och driftchecklista
Senast uppdaterad: 2026-12-08
Omfattning: nuvarande företagsintressepilot. Detta dokument är internt och är inte ett juridiskt utlåtande.

## Genomfört och verifierat tekniskt
- Supabase-projektet Nätverket ligger i EU-regionen eu-west-1 (Irland).
- RLS är aktiverat på samtliga tabeller i public-schemat.
- Anonyma roller har 0 direkta tabellbehörigheter i public-schemat.
- Anonyma roller har 0 EXECUTE-behörigheter på funktioner i public-schemat.
- Adminhjälpfunktionen is_admin() har flyttats från public till private-schemat; den är inte längre exponerad som public RPC.
- RLS-fel rättade: employee_devices_insert, leave_requests_insert_self och training_materials_select jämför nu radens organization_id med rätt organisation.
- Företagsintresse tas emot via public-intake Edge Function med server-side service key, inputvalidering, storleksgräns, honeypot och rate limiting.
- Intresseanmälan kräver uttryckligt samtycke; servern skriver samtyckesmetadata med version 2026-12-08-company-v2.
- Schemalagd rensning körs varje timme: företagsintresse äldre än 12 månader och rate-limit-hash äldre än 24 timmar tas bort.
- Inga poster fanns i company_applications, privacy_records eller public_intake_rate_limits vid kontrollen 2026-12-08.
- Säkerhetsrådgivarens varning för public.is_admin() försvann efter flytten. Kvarvarande varningar: leaked-password protection är avstängt; public_intake_rate_limits har RLS utan policy (avsiktligt deny-by-default).

## Begränsningar och kontroller som måste göras manuellt före full lansering
1. Vercel-avtal/plan: kontrollera att kontot och avtalet som faktiskt används ger ett giltigt personuppgiftsbiträdesavtal för den behandling som sker. Vercels publicerade DPA anger att den gäller kunder på Pro- och Enterprise-planer. Om Hobby/Free används måste hostingens personuppgiftsflöde och avtalsgrund lösas innan fler personuppgifter samlas in.
2. Supabase DPA: kontrollera/ingå Supabases DPA och dokumentera aktuell underbiträdeslista samt bedömning av internationella överföringar. Primär databasregion i EU innebär inte att supportdata, loggar, metadata och underbiträden alltid stannar i EU.
3. Auth-skydd: leaked-password protection är avstängt. Supabase anger att funktionen är tillgänglig på Pro-plan och högre. På Free: använd minst 12 tecken och stark lösenordspolicy i Authentication > Sign In / Providers > Email, samt MFA för administratörskonton om möjligt.
4. Konto- och åtkomstskydd: slå på MFA för GitHub, Vercel och Supabase; begränsa administratörer; ta bort gamla tokens; kontrollera att inga service_role-nycklar finns i frontend eller GitHub.
5. Driftprov: skicka en testanmälan med testdata, kontrollera att den hamnar privat i adminvyn, kontrollera att inga uppgifter syns publikt, testa radering/återkallat samtycke och kontrollera att cron-jobbet körs utan fel.
6. Rättighetsrutiner: utse ansvarig person som tar emot registerutdrag, rättelse, radering, invändning och återkallat samtycke; svara inom GDPR:s tidsfrister; dokumentera varje ärende.
7. Incidentrutin: dokumentera hur misstänkta personuppgiftsincidenter upptäcks, bedöms, dokumenteras och vid behov anmäls till IMY inom 72 timmar.
8. Dokumentera intresseavvägningen för pseudonymiserad IP-hash som används mot spam, samt behandlingsregistret och gallringsrutinen.

## Aktuell lanseringsgräns
- Endast företagsintresseanmälan i pilotfasen.
- Privatkundsformulär, personregistrering, bindande bokningar och betalningar ska förbli avstängda tills separata dataflöden, informationstexter, villkor, åtkomstregler och tester är färdiga.
- Ingen juridisk eller teknisk kontroll här innebär en garanti om full GDPR-efterlevnad. Styrelsen/bolaget ansvarar för slutlig bedömning och för att leverantörsavtal faktiskt är på plats.
