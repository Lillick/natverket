# AFFÄRER + ANBUD – genomförandeplan

Status: planerad utveckling på separat branch. Ingen produktionsdeploy eller databasmigration är gjord.

## Produktbeslut
AFFÄRER och ANBUD blir funktioner i befintliga NÄTVERKET – inte en separat app. Behåll nuvarande tjänstemarknad, TALANG, MATCH, profiler, förfrågningar, NÄTVERKET PRO, CRM, Supabase och Stripe.

## Funktioner
1. AFFÄRER: sökbara affärsmöjligheter och upphandlingar med kategori, köpare, region, sista anbudsdag, uppskattat värde när det är publicerat, källa och original-länk.
2. BEVAKNING: företag sparar branscher/regioner och får en samlad lista med relevanta möjligheter.
3. MATCH: företag kan efterfråga samarbetspartner och föreslå kompletterande kompetens/kapacitet. Kontaktuppgifter visas först efter uttryckligt godkännande.
4. ANBUD: privat arbetsyta i PRO per organisation: kravlista, dokumentstatus, anteckningar, deadlines, partnerkandidater och AI-utkast.
5. AI-stöd: sammanfattar upphandlingsunderlag, extraherar krav och flaggar saknade bevis/dokument. AI får aldrig påstå att krav är uppfyllda utan underlag och får aldrig skicka in anbud.
6. ADMIN: granska källor, dubbletter, publicering, partnerförslag och AI-resultat.

## Första versionen – avgränsning
- Börja med manuellt verifierade affärsmöjligheter och upphandlingar med källa/original-länk. Bygg inte en automatisk skrapare innan datakälla, API-villkor, återanvändningsrätt och uppdateringsfrekvens är verifierade.
- Företag kan anmäla intresse och begära partner-matchning.
- AI-anbudsanalys körs först via AI HQ:s godkända backendflöde; aldrig med en AI-nyckel i webbläsaren.
- Nya moduler är avstängda bakom feature flag tills behörigheter, datakvalitet och tester är klara.

## Dataskydd och behörighet
- Publika AFFÄRER-listan visar bara admin-godkända poster och aldrig personliga kontaktuppgifter.
- Intresseanmälningar och partnerförfrågningar är privata för avsändarens organisation och plattformsadmin.
- Anbudsutrymmen och dokumentmetadata isoleras per organisation med RLS och aktiv PRO-behörighet.
- Partnerkontakt kräver uttryckligt godkännande. Ingen automatisk publicering av företags- eller personuppgifter.
- AI-genererat innehåll märks som utkast och kräver mänsklig granskning.
- Ingen automatisk anbudsinlämning, e-post, Stripe-ändring eller extern kontakt.

## Teknisk arkitektur
- Publik produkt: befintlig statisk NÄTVERKET-webb på Vercel.
- Backend: befintligt NÄTVERKET Supabase-projekt `xocavmntkdwwukcrrzml` (verifierat mot befintliga tabeller och CRM-policies).
- PRO: återanvänd `tenant_organizations`, `organization_memberships` och befintlig CRM-identitet; nya poster knyts till organisationen.
- AI HQ: separat privat drift-/researchyta i repo `Lillick/AI-HQ`; NÄTVERKET ska fortsätta fungera om AI HQ är nere.
- Stripe: ingen ny prisprodukt eller betalningsändring förrän paket och betalningsvilja har validerats.

## Genomförande i ordning
1. Inventera befintlig routing, auth, PRO-medlemskap, Edge Functions, policies och deploy-konfiguration.
2. Bygg AFFÄRER-lista och detaljvy med manuellt verifierade poster, källhänvisning och intresseanmälan.
3. Lägg till partner-matchning och privat PRO-arbetsyta för sparade möjligheter/anbudschecklistor.
4. Koppla AI HQ via server-till-server-jobb med tydlig approval-gate, loggning och kostnadsgräns.
5. Verifiera RLS med två separata företagskonton, anonym användare och admin; testa XSS, rate limits, dubbletter och felhantering.
6. Pilot med 5–10 företag innan publik lansering; mät aktiva bevakningar, intresseanmälningar, partnerintroduktioner och betalningsvilja.

## Acceptanskriterier
- Befintliga sidor, registreringar, CRM, Stripe och inloggning fungerar oförändrat.
- Endast godkända affärsmöjligheter visas offentligt.
- Företag A kan aldrig läsa företag B:s bevakningar, intressen, dokument eller anbudsanteckningar.
- Anonym användare kan inte läsa eller skriva privata poster.
- Partnerkontakt och AI-utkast kräver godkännande.
- Käll-länk, publiceringsstatus, sista anbudsdag och senast verifierad tid visas.
- Inga liveändringar förrän separat godkännande och QA.

## Öppna beslut som kan vänta
- Exakt pris för AFFÄRER/ANBUD och vilka funktioner som ingår i PRO.
- Vilken officiell/licensierad upphandlingskälla som ska användas för automatisk import.
- Vilka första branscher som ska ingå i piloten.

## Första implementationen i utvecklingsgrenen
- `affarer.html`: publik lista med sökning, kategorifilter, regionfilter och originalkällor.
- `index.html?admin=1`: administratör kan registrera, granska, publicera och arkivera möjligheter samt granska partnerförfrågningar.
- `foretag.html`: PRO-flik för sparade möjligheter, anbudsutrymmen, kravlista och partnerförfrågningar.
- `supabase/ADD_AFFARER_ANBUD.sql`: föreslagen tabell- och RLS-migration. **Inte applicerad på liveprojektet.**
- Vercel preview byggs från grenen. Ingen produktionsdeploy har gjorts.
- AI HQ: fem planerade uppgifter har lagts i `ai_hq_tasks` (Research, Analysis, QA, Web, COO). De är planerade, inte automatiskt körda.
