# NÄTVERKET – MVP

NÄTVERKET är en statisk webb-MVP med publik informationssida, separat administratörsvy och en första företagsyta för NÄTVERKET PRO.

## Lokal struktur
- `index.html` – publik webbplats och befintlig admin-MVP.
- `foretag.html` – inloggad företagsyta för kontakter, affärsmöjligheter, uppgifter och aktivitetslogg.
- `affarer.html` – publik AFFÄRER-yta för granskade upphandlingar och företagsmöjligheter (under utveckling).
- `supabase/SECURITY_AUDIT.sql` – read-only SQL-kontroller av RLS, policyer, funktioner och privilegier.
- `supabase/PRODUCTION_HARDENING.sql` – tidigare säkerhetsarbete för anonym åtkomst, RPC-behörigheter, GDPR-register och revisionslogg.
- `docs/CRM_ARCHITECTURE.md` – datamodell, behörighetsmodell och begränsningar för NÄTVERKET PRO.
- `docs/LAUNCH_CHECKLIST.md` – lanserings- och dataskyddskrav.

## Drift
Projektet är en statisk webbplats och kan publiceras via Vercel från GitHub. Ingen byggprocess krävs.

- Admin nås via `/?admin=1`.
- NÄTVERKET PRO nås via `/foretag.html`.
- Företagsytan använder endast Supabase public publishable key i webbläsaren. `service_role` får aldrig exponeras i klientkod.
- Publika formulär är öppna för företagsintresse, personliga intresseanmälningar och kundförfrågningar. Dessa är ansökningar/förfrågningar – inte automatiskt godkända konton eller publicerade profiler.
- Företagskonton i NÄTVERKET PRO är fortfarande manuellt aktiverade; en användare måste ha en aktiv post i `organization_memberships`.

## Dataskydd och lansering
Publika formulär är öppna via Supabase Edge Function `public-intake`: företagsintresse, personliga intresseanmälningar och kundförfrågningar. Formulären kräver samtycke, valideras på serversidan och skyddas med honeypot och hastighetsbegränsning. Personansökningar lagras separat i `person_applications` med RLS och endast serverbehörighet.

Öppningen är ett verksamhetsbeslut och innebär inte att hela GDPR-checklistan är juridiskt godkänd. Kvarstående punkter i `GDPR-LAUNCH-CHECKLIST.md` ska slutföras och dokumenteras.

NÄTVERKET PRO:s CRM-tabeller har RLS aktiverat. Anonyma användare saknar tabellåtkomst. Inloggade användare får endast åtkomst till organisationer där de har en aktiv medlemsrad; detta ska fortsatt verifieras med separata testkonton före extern pilot.

NÄTVERKET PRO:s CRM-yta använder Supabase och kräver ett manuellt aktiverat företagskonto. Stripe Checkout- och webhookfunktioner finns, men självbetjäning/nykundsköp är inte färdigöppnat förrän livekonto, pris och onboarding är verifierade. Mappen `foretagskoll/` är en separat frontendprototyp med localStorage-demodata och får inte säljas som ett färdigt system.

Se `docs/LAUNCH_CHECKLIST.md` och `docs/CRM_ARCHITECTURE.md` innan externa användare tas in.
