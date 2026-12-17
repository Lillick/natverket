# AI HQ – säkerhetsstatus och blockerare

**Senast kontrollerat:** 17 december 2026  
**Projekt:** Vercel `ai-hq`, branch `ai-hq-foundation`  
**Status:** Förhandsvisning skyddad på plattformsnivå, men applikationens ägarspärr är inte färdigverifierad. Ingen skarp kund- eller ekonomidrift.

## Vad som är verifierat
- Vercel-projektets inställningar visar SSO-skydd aktiverat för alla deploymentmiljöer (`deploymentType: all`).
- Projektinställningarna visar att lösenordsskydd inte är aktiverat.
- Projektets miljövariabellista är tom vid kontrollen. Inga backendhemligheter eller separat databasanslutning är konfigurerade i Vercel.
- AI HQ:s nuvarande inloggningskod validerar Supabase-sessionen och kontrollerar att profilen har rollen `admin`.
- Koden innehåller fortfarande ingen serverkontrollerad allowlist för ett enda verifierat ägar-ID.
- Ekonomiregistret och demo-state sparas i `localStorage` i webbläsaren.
- Vercel-förhandsvisningen är inte samma sak som en produktionssatt, ägarunik applikation.

## Säkerhetsbedömning
**SSO-skydd:** Bra extra barriär. Det begränsar åtkomst till behöriga Vercel-teammedlemmar, men bevisar inte i sig att exakt en person – ägaren – har åtkomst. Teammedlemskap och behörigheter måste granskas.

**Applikationsbehörighet:** Otillräcklig för kravet “bara ägaren”. En Supabase-profil med rollen `admin` är inte samma sak som en explicit ägaridentitet.

**Dataskydd:** Ingen riktig kunddata, personuppgifter, bankuppgifter, bokföringsdata eller kundhemligheter ska läggas in i AI HQ-prototypen.

## Obligatoriskt före skarp drift
1. Fastställ ägarens exakta Supabase Auth user UUID genom en autentiserad ägarsession – inte genom gissning eller Vercel-konto-ID.
2. Lägg UUID:t i en server-side miljövariabel `AI_HQ_OWNER_USER_ID`; aldrig i klientkod eller Git.
3. Lägg till en server-side kontroll som validerar Supabase access token och jämför user ID med `AI_HQ_OWNER_USER_ID`. Om variabeln saknas eller kontrollen misslyckas ska åtkomst nekas.
4. Flytta Supabase URL och anon key till korrekt konfiguration; service-role-nyckel får aldrig exponeras i webbläsaren.
5. Anslut separat AI HQ-datalagring. Återanvänd inte NÄTVERKETs eller HÄNGs Supabase-projekt.
6. Skapa RLS-policyer som endast tillåter ägaren att läsa/skriva AI HQ-data; testa anon, authenticated och otillåten admin.
7. Flytta ekonomimodul och leadregister från `localStorage` till skyddad backend.
8. Skapa append-only revisionslogg, backup/restore och testade behörighetsgränser.
9. Kontrollera Vercel-teamets medlemmar och behåll SSO-skyddet.
10. Genomför penetration-/end-to-end-test innan skarpa kund- eller ekonomidata tillåts.

## Kostnads- och integritetsbegränsning
Det finns ingen godkänd ny betald databas eller tjänst. De två befintliga Supabase-projekten ska inte återanvändas. Bygg inte en lösning som råkar lägga AI HQ-data i NÄTVERKET eller HÄNG. Om separat lagring inte kan skapas säkert på befintlig kostnadsfri kapacitet ska funktionen förbli avstängd tills ägaren godkänner ett separat alternativ.

## Ägaråtgärd som behövs senare
När en autentiserad ägarsession finns tillgänglig behöver servern läsa och verifiera det exakta Supabase user UUID:t. Ingen sådan identitet är fastställd i denna arbetsbatch. Fråga inte efter lösenord, service-role-nycklar eller andra hemligheter i chatten.


## Ny kontroll – förhandsvisning och inloggningsflöde (17 december 2026)
- Den senast kontrollerade Vercel-deployen är READY, men den kör en äldre commit än den senaste källkoden på grenen.
- Vercel SSO-skyddet kan kringgås med en tidsbegränsad delningslänk för visning, men detta löser inte applikationens egen inloggning.
- Den publicerade HTML-koden läser Supabase URL och anon key från `sessionStorage`-nycklarna `nu` och `nk`. Om de saknas skickas besökaren till `/?admin=1`.
- Ingen fungerande inloggningsvy som sätter dessa värden hittades i den publicerade sidan. Därför är den nuvarande adminvägen inte användbar för ägaren ännu.
- En separat statisk förhandsvisning med endast exempeldata har lagts till på `ai-hq/preview/index.html` i grenen. Den är inte en adminpanel, innehåller inga riktiga kundregister och har ännu inte verifierats i en Vercel-deploy.
- Senaste commit för den säkra förhandsvisningen: `6949c5a2426e9841511188be4e8cafc2dcaa26b3`.
- GitHub Actions-smoketest har ännu inte rapporterat någon körning för den committen. Inget testresultat får därför beskrivas som godkänt.

### Nästa säkra steg
1. Få den statiska förhandsvisningen deployad när Vercels deploykvot tillåter det och verifiera HTTP 200 samt mobilvy.
2. Bygg en riktig Supabase Auth-inloggningsvy först när en separat AI HQ-backend och dess publika klientkonfiguration är fastställda.
3. Lägg till serverkontrollerad ägar-ID-allowlist innan någon privat data eller adminfunktion aktiveras.


## Backend foundation – kod förberedd 17 december 2026
- Separat SQL-migration skapad under `ai-hq/supabase/migrations/` för tasks, leads, approvals, finance entries, agent jobs och activity.
- Alla sex tabeller får RLS och saknar direkta grants till `anon` och `authenticated`; server-API:t är avsedd åtkomstväg.
- Server-API finns under `/api/` med CRUD för tasks, leads, approvals, finance och agent-jobb. Det validerar access token via Supabase Auth och jämför användarens UUID med `AI_HQ_OWNER_USER_ID` innan servernyckeln används.
- API:t failar stängt med 503 om någon miljövariabel saknas och 403 för annan användare.
- Health endpoint visar endast om konfiguration finns, aldrig nycklar eller användardata.
- Utökade smoke checks verifierar API-filer, ägarkontroll, RLS och att servernyckelreferenser inte hamnar i klientens HTML.

**Inte ännu aktiverat eller verifierat:** Ingen separat AI HQ Supabase-instans är skapad eller ansluten. Migrationen är inte körd. Vercel-miljövariabler saknas tills vidare. Ägar-UUID är inte fastställt. Inga live-databas-, RLS- eller inloggningstester kan därför godkännas ännu. AI-modellruntime, jobbkö, schemalagda agentkörningar och bokföringsintegration är inte anslutna.
