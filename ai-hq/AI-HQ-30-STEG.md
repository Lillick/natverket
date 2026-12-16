# AI HQ – 30 steg till en kontrollerad, fungerande drift

**Omfattning:** AI HQ och AI-WEBBYRÅN. Endast AI-WEBBYRÅN är aktiv verksamhet i denna arbetsyta. NÄTVERKET och HÄNG ska hållas helt separata.

**Ärlig nulägesbild:** AI HQ är en webbprototyp med lokal demo-state, lokalt ekonomiregister och rollkontroll. Det finns ännu ingen riktig agentmotor, central databas för AI HQ, säker synkning, verifierad ägar-ID-spärr eller bokförings-/bankintegration. Denna plan är en genomförandeplan – den är inte bevis på att stegen redan är färdiga.

## 30 steg

| # | Arbetsområde | Definition av klart | Säkerhets-/godkännandekrav |
|---:|---|---|---|
| 1 | Avgränsning | AI HQ hanterar endast AI-WEBBYRÅN i nuläget. | Separata projekt och datakällor. |
| 2 | Ägaridentitet | Fastställ ett verifierat ägar-user-ID. | Inga antaganden om vem som är ägare. |
| 3 | Inloggning | Säker autentisering med sessionskontroll och utloggning. | Inga nycklar i klientkod. |
| 4 | Ägarspärr | Serverkontrollerad allowlist för exakt ägar-ID. | Adminroll ensam räcker inte. |
| 5 | Databasval | Välj separat säker lagring utan att återanvända NÄTVERKET/HÄNG-databaserna. | Ingen betald uppgradering utan godkännande. |
| 6 | Datamodell | Skapa tabeller för uppgifter, projekt, leads, godkännanden, ekonomi och loggar. | Minsta möjliga personuppgifter. |
| 7 | RLS och behörigheter | Ägaren ser och ändrar endast tillåtna poster. | Testa anon, authenticated och admin. |
| 8 | Revisionslogg | Logga viktiga läsningar, ändringar och godkännanden. | Loggen får inte kunna skrivas om av vanliga klienter. |
| 9 | Säkerhetskopiering | Definiera export, återställning och retention. | Testa återställning innan skarp drift. |
| 10 | Kontrollpanel | Visa verkliga statusar från backend, inte hårdkodade demo-siffror. | Okända värden visas som okända, aldrig som noll. |
| 11 | Uppgiftshantering | Skapa, tilldela, prioritera och avsluta uppgifter. | Alla uppgifter har ansvarig och status. |
| 12 | Agentorkestrering | Bygg en serverbaserad jobbkö med tydliga verktygsbehörigheter. | Ingen autonom extern åtgärd som standard. |
| 13 | Research-agent | Samla källbelagd marknads- och kundresearch. | Källa, datum och verifieringsgrad per uppgift. |
| 14 | Säljassistent | Förbereda personliga kontaktutkast och uppföljningar. | Skickas aldrig utan ägarens godkännande. |
| 15 | Webbproduktionsagent | Skapa isolerade utkast och demo-webbplatser. | Inga ändringar i kunders eller produktionssajter utan godkännande. |
| 16 | Marknadsföringsassistent | Förbereda SEO, innehåll och kampanjutkast. | Publicering/annonser kräver godkännande. |
| 17 | QA-agent | Kontrollera länkar, formulär, mobil, tillgänglighet och prestanda. | Rapportera testresultat och begränsningar. |
| 18 | Godkännandecenter | Samla alla beslut med underlag, risk och konsekvens. | Ägaren godkänner med autentiserad handling. |
| 19 | Byråns webbplats | Bygg egen tydlig, responsiv byråwebb med kontaktväg. | Publicera först efter ägarens godkännande. |
| 20 | Demoprojekt | Skapa minst två tydligt fiktiva branschdemonstrationer. | Inga påhittade kundreferenser. |
| 21 | Leadregister | Lagra företag, webbplats, källa, observation och status. | Undvik känsliga personuppgifter. |
| 22 | Leadverifiering | Kontrollera att företag och förbättringsmöjligheter är verkliga. | Skilj fakta från hypotes. |
| 23 | Säljpipeline | Följ lead → granskad → kontakt godkänd → dialog → offert → vunnen/förlorad. | Ingen masskontakt eller automatisk utsändning. |
| 24 | Kundprojekt | Brief, omfattning, leveransplan, ansvar och godkännanden. | Kunddata isoleras per projekt. |
| 25 | Ekonomimodul | Flytta ekonomiregister från lokal webbläsarlagring till säker backend. | Ingen riktig ekonomi-data innan ägarspärr/RLS testats. |
| 26 | AI CFO | Budget, kassaflöde, marginal, momsöversikt och månadsrapport. | Visa datakälla, period och uppskattningar tydligt. |
| 27 | Fakturaunderlag | Skapa fakturautkast och bevaka kundfordringar. | Ingen faktura skickas utan godkännande. |
| 28 | Bokföringsintegration | Utred och testa läs-/exportintegration till valt bokföringssystem. | Ingen bankinloggning eller hemlig nyckel i AI HQ. |
| 29 | Test och driftsättning | Säkerhetstest, användartest, ekonomisk avstämning, backup-test och felhantering. | Stoppa driftsättning vid kritiska fel. |
| 30 | Drift och förbättring | Mät intäkter, kostnader, leverans, kvalitet och agenternas nytta. | Månadsvis ägargranskning och möjlighet att pausa agenter. |

## Godkännandepolicy

AI HQ får självständigt förbereda analyser, förslag, kodutkast, rapporter och kontaktutkast inom givna behörigheter. Följande kräver alltid ägarens uttryckliga godkännande: extern kommunikation, publicering, annonser, köp och abonnemang, betalningar, fakturautskick, avtal, juridiska åtaganden, skattedeklarationer, ändringar i produktionsmiljöer och ändringar av kunddata.

## Byggordning och stoppvillkor

- **Första blocket (1–10):** identitet, säkerhet och datagrund. Blockerar riktiga kund- och ekonomidata tills klart.
- **Andra blocket (11–18):** uppgifter, agenter och godkännandeflöde. Börja med simulerade jobb.
- **Tredje blocket (19–24):** sälj- och leveransmaskinen. Kundkontakt kräver ägarens godkännande.
- **Fjärde blocket (25–30):** ekonomi, integration, test och drift. Ingen bokförings-/bankåtgärd utan godkännande.

## Status vid planens skapande

- AI HQ-gränssnitt och navigering: prototyp finns.
- AI-WEBBYRÅN-arbetsplan och erbjudandeutkast: dokumenterade.
- Ekonomimodul: lokal prototyp finns med register, fakturareferenser, projektkalkyl, budgetberäkning och CSV-export.
- Agentmotor och central jobbkö: inte driftsatta.
- Säker separat AI HQ-databas: inte ansluten.
- Unik ägar-ID-spärr: inte färdigverifierad.
- Ekonomisk data: får inte betraktas som säkerhetskopierad eller synkad; använd inte riktiga känsliga uppgifter i prototypen.
- Kundprospekt: ingen verifierad 30-företagslista ännu.
- Produktion: ändringar på denna branch är inte automatiskt produktionssatta.

## Definition av färdig AI HQ

AI HQ räknas inte som färdig förrän ägarspärr, separat säker datalagring, revisionslogg, backup/återställning, fungerande jobbkö, godkännandeflöde, testad ekonomi och end-to-end QA är verifierade. En snygg dashboard eller en plan räcker inte.


## Statusuppdatering 17 december 2026
- AI HQ-kontrollpanelens statusetiketter har korrigerats så att inga agentroller felaktigt framstår som driftsatta.
- Byråns webbplats finns som förhandsutkast i `ai-hq/byra/index.html`; kontaktformulär, juridiska sidor och publiceringsgodkännande återstår.
- Fem researchspår är dokumenterade. De är inte fem verifierade köpare och inget företag har kontaktats.
- Två mini-audits är framtagna: MNT Växjö Bud & Transport och Qlok Bygg AB. Qlok-observationen kräver visuell bekräftelse.
- Säljplan och leveranskostnadsmodell är dokumenterade.
- Vercel SSO-skydd är aktiverat för alla deploymentmiljöer enligt projektinställningarna. Det är inte i sig en verifierad ägarunik spärr.
- Vercel-projektet saknade miljövariabler vid kontrollen. Ingen separat AI HQ-backend/databas är ansluten.
- Vercel API-deploymentkvoten för Hobby-teamet nåddes under denna arbetsbatch; senaste kodändringar efter deploymenten med commit `9ca8e9c` har inte fått en verifierad ny deployment. Ingen betald uppgradering görs.

**Slutsats:** Fortsatt research och utkast kan förberedas. Skarp drift, verklig CRM/ekonomi, autonom agentkörning och ägarunik åtkomst är fortfarande blockerade av säker backend och verifierad identitet.


## Ytterligare arbetsleveranser efter senaste statusraden
- Lead 005 Qlok Bygg AB dokumenterad med källbelagda API-fel i recensionssektionen och krav på visuell verifiering.
- Mini-audit 002 och villkorat kontaktutkast för Qlok skapade.
- Kundbrief och offertmall skapade för strukturerade kundmöten och godkända offerter.
- Statisk smoke-testkod och manuell QA-checklista skapade.
- Kontrollpanelens etiketter har ändrats från “VD-läge” och “Ägare · Full kontroll” till prototyp-/adminstatus, eftersom ägarunik åtkomst inte är verifierad.
- Vercel senaste verifierade deployment är fortfarande commit `9ca8e9c`. Senare branchändringar är sparade i GitHub men ej bekräftade i en ny deployment på grund av Vercels kostnadsfria API-deploymentkvot. Ingen betalplan eller kvotökning har aktiverats.
