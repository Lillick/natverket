# NÄTVERKET – MVP

NÄTVERKET är en statisk webb-MVP med publik informationssida, separat administratörsvy och en första företagsyta för NÄTVERKET PRO.

## Lokal struktur
- `index.html` – publik webbplats och befintlig admin-MVP.
- `foretag.html` – inloggad företagsyta för kontakter, affärsmöjligheter, uppgifter och aktivitetslogg.
- `supabase/SECURITY_AUDIT.sql` – read-only SQL-kontroller av RLS, policyer, funktioner och privilegier.
- `supabase/PRODUCTION_HARDENING.sql` – tidigare säkerhetsarbete för anonym åtkomst, RPC-behörigheter, GDPR-register och revisionslogg.
- `docs/CRM_ARCHITECTURE.md` – datamodell, behörighetsmodell och begränsningar för NÄTVERKET PRO.
- `docs/LAUNCH_CHECKLIST.md` – lanserings- och dataskyddskrav.

## Drift
Projektet är en statisk webbplats och kan publiceras via Vercel från GitHub. Ingen byggprocess krävs.

- Admin nås via `/?admin=1`.
- NÄTVERKET PRO nås via `/foretag.html`.
- Företagsytan använder endast Supabase public publishable key i webbläsaren. `service_role` får aldrig exponeras i klientkod.
- Företagskonton är inte öppna för självregistrering. En användare måste ha en aktiv post i `organization_memberships`.

## Dataskydd och lansering
Publikt intag är för närvarande stängt på serversidan. Supabase Edge Function `public-intake` är aktiv i version 22 men har `INTAKE_ENABLED = false`; den svarar därför med 503 och sparar inga nya kund- eller företagsförfrågningar. Den senast verifierade produktionswebben har äldre formulärmarkup som fortfarande kan se öppen ut. Den nya grenen `improve/20-launch-and-crm-upgrades` innehåller ett tydligt stängt läge. Publicera den först efter förhandsgranskning. Öppna inte intaget förrän lanseringschecklistan är godkänd.

NÄTVERKET PRO:s CRM-tabeller har RLS aktiverat. Anonyma användare saknar tabellåtkomst. Inloggade användare får endast åtkomst till organisationer där de har en aktiv medlemsrad; detta ska fortsatt verifieras med separata testkonton före extern pilot.

Abonnemang, Stripe och betalningar är inte aktiverade. Första versionen är en intern/testbar grund utan nya löpande kostnader.

Se `docs/LAUNCH_CHECKLIST.md` och `docs/CRM_ARCHITECTURE.md` innan externa användare tas in.


## Driftstatus 2026-12-14
- Supabase `public-intake`: version 22, ACTIVE, `verify_jwt=false`, hårt avstängd med `INTAKE_ENABLED=false`.
- Vercel produktion pekar fortfarande på en äldre release från `improve/marketplace-pro-flow`; den senaste arbetsgrenen är en förhandsversion och ska granskas före produktionssättning.
- Serverlåset är den auktoritativa spärren. Formulär i äldre webbversioner kan visas men kan inte skicka in uppgifter.


## Releaseförbättringar 2026-12-14
- Publika NÄTVERKET har förbättrad svensk tjänstesökning, synonymer, tomt läge, rensning, tillgänglig navigation och tydligare lanseringsstatus.
- NÄTVERKET PRO har prioriteringsöversikt, tillgängligare flikar, bättre mobilvy, formuläråterkoppling och online/offline-status.
- Källfilen för public-intake är synkad med verifierad live-version 22 och håller intaget stängt.
- Se docs/50-LANSERINGSFORBATTRINGAR-2026-12-14.md för hela listan 25 + 25 och blockerande lanseringsgrind.


## Klicksäkerhet och användbarhet – 2026-12-14
- Publika kategorikort och interna länkar har en gemensam, tangentbordsvänlig klickhantering.
- Stängda publika formulär har klickbara statusknappar men samlar inte in data; fälten är fortsatt låsta och serverintaget är avstängt.
- PRO har säkrare flikbyte, formulärväxling, sök/rensa, uppdatering, kortkommandon och CSV-exportskydd.
- Full checklista med 50 punkter per produkt: `docs/100-KLICKFIXAR-50-50-2026-12-14.md`.
