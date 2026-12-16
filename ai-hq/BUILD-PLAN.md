# AI HQ — byggplan och teknisk grund

Status: arbetsdokument för preview-grenen `ai-hq-foundation`. Detta dokument är inte en produktionsrelease.

## Mål
Ett privat ägarnav. **Endast AI-WEBBYRÅN är aktiv i nuläget.** NÄTVERKET och HÄNG ligger utanför AI HQ:s arbetsomfång och får inte anslutas eller bearbetas. En eventuell framtida utökning kräver ett uttryckligt ägarbeslut och separat dataseparation.

## Godkännandemodell
Agenter får självständigt göra offentlig research, analysera, skapa utkast, bygga isolerade prototyper och förbereda förslag.
Ägaren måste godkänna kundkontakt, publicering/annonsering, köp/abonnemang/betalning, avtal/juridiska åtaganden/fakturor samt ändringar i produktionssystem eller kunddata.
Ingen agent eller integration får kringgå dessa spärrar.

## Föreslagen MVP
1. Ägarinloggning och rollkontroll.
2. Dashboard med verksamhetsväljare och separata vyer.
3. Prospektregister med källa, verifieringsstatus, behov/hypotes, prioritet, nästa steg och kontaktutkast.
4. Uppgiftskö och status: förslag → väntar på godkännande → godkänd → utförd/avslagen.
5. Aktivitetslogg för agentåtgärder, beslut, godkännanden och fel.
6. Daglig researchrapport och manuell körning.
7. Export av rapporter och prospekt, utan automatisk kundkontakt.

## Dataseparation
Alla verksamhetsbundna poster ska ha `business_unit_id` och kontrolleras mot ägarens behörighet på serversidan. NÄTVERKET och AI-WEBBYRÅN får inte läsa eller ändra varandras kunddata. HÄNG är helt utanför AI HQ.

## Säkerhetskrav
- Privat databas; ingen publik åtkomst till kund- eller prospektregister.
- RLS på alla exponerade tabeller; deny-by-default.
- Autentisering krävs för dashboard och API.
- Hemliga nycklar endast på servern; aldrig i klientkod eller Git.
- AI-genererade påståenden ska ha källor och märkas verifierade respektive hypotes.
- Inga personuppgifter samlas in i första MVP:n om de inte är nödvändiga.
- Logga verktygsanrop, användare, beslut, godkännanden och fel.
- Separera utveckling/preview från produktion.
- Inga kundutskick eller betalningar automatiseras.

## Föreslagen datamodell (att implementera först efter separat projekt och verifierad åtkomst)
- `business_units`
- `profiles`
- `prospects`
- `research_sources`
- `tasks`
- `approval_requests`
- `activity_logs`
- `agent_runs`

## Startordning
1. Skapa ett nytt Supabase-projekt för AI HQ, utan att röra NÄTVERKET eller HÄNG.
2. Bekräfta kostnad/plan innan projekt skapas; använd EU-region.
3. Lägg in minsta säkra schema och RLS, testa anon/authenticated/owner access.
4. Koppla preview-appen med server-side secrets som läggs in av ägaren i Vercel.
5. Implementera dashboard, godkännandekö och logg.
6. Testa isolering mellan verksamheterna och negativ åtkomst innan någon produktionsrelease.

## Begränsning i nuläget
Masterprompt, preview-deployment och daglig researchautomation finns. Detta betyder ännu inte att en persistent multi-agent-runtime, databas, autentisering eller fullständig kontrollpanel är färdig. Inga hemligheter eller kunddata ska läggas i Git.


## Kommersiell startplan
Se `AI-WEBBYRAN-20-STEG.md`, `AI-WEBBYRAN-OFFER.md`, `AI-WEBBYRAN-MARKNADSANALYS.md` och `AI-WEBBYRAN-FIRST-BATCH.md`. Dashboarden är fortsatt en prototyp; inga riktiga kundregister eller agentkörningar är anslutna.
