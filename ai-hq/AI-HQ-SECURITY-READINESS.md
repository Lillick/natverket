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
