# AI-WEBBYRÅN — första arbetsbatchen

Datum: 2026-12-17  
Läge: Aktiv research och förberedelse. Inga kundkontakter skickade.

## Arbetsbatch A — status
- [x] Definiera mål: första betalande kunden och återkommande intäkt.
- [x] Avgränsa verksamheten till AI-WEBBYRÅN.
- [x] Göra första marknadsprisjämförelsen.
- [x] Skapa 20-stegsplan.
- [x] Skapa första erbjudande- och kontaktutkast.
- [x] Skapa gemensam arbetsstandard för teamroller och överlämningar.
- [x] Genomföra första researchrundan och dokumentera tre leadspår.
- [ ] Färdigställa 30 verifierade prospekt (5 researchspår dokumenterade, alla behöver kvalificering).
- [ ] Göra visuella/tekniska QA-kontroller av de prioriterade webbplatserna.
- [ ] Förbereda fem personliga mini-audits och kontaktutkast.
- [ ] Kalkylera faktisk leveranskostnad och kapacitet.
- [ ] Bekräfta vilket teknikspår som kan levereras utan nya abonnemang.
- [ ] Bygga byråns egen webbplats.
- [ ] Skapa två fiktiva demoexempel.
- [ ] Aktivera en säker, beständig leadpipeline och godkännandekö.

## Dokumenterade leadspår
1. MNT Växjö Bud & Transport – tydliga mallrester på den publika webbplatsen; webb-/mobilkontroll återstår. Fil: AI-WEBBYRAN-LEAD-001-MNT.md
2. Hello Clean – blandat språk och upprepad text i den engelska kontaktsidan; visuell kontroll krävs eftersom viss duplicering kan komma från sidans markup. Fil: AI-WEBBYRAN-LEAD-002-HELLO-CLEAN.md
3. Cowell Business Development AB – kontaktuppgifter/formatering behöver verifieras; startsidan kunde inte hämtas i researchen. Fil: AI-WEBBYRAN-LEAD-003-COWELL.md
4. Pickupcenter Småland – kontaktintroduktionen återkommer i textutdraget; kan vara responsiv markup och kräver visuell kontroll. Fil: AI-WEBBYRAN-LEAD-004-PICKUPCENTER.md
5. Qlok Bygg AB – recensionssektionen returnerar API-fel i hämtat sidinnehåll på startsida och kontaktsida; visuell QA krävs. Fil: AI-WEBBYRAN-LEAD-005-QLOK-BYGG.md

Leadspåren är inte likvärdigt kvalificerade. Inget företag har kontaktats och inget av dem har bekräftat köpintresse.

## Marknadsinsikt
Svenska prisexempel visar ett brett spann: mindre hemsidor säljs för låga engångspriser, medan fullservice-abonnemang ligger högre och inkluderar drift, support och förbättringar. Vår konkurrensfördel bör vara personlig analys, tydligt kundvärde och ansvar över tid — inte ett orealistiskt lågt pris.

## Beslut som kräver ägaren
- Slutliga priser och villkor.
- Vilka företag som kontaktas och med vilket meddelande.
- Val av betalda verktyg, hosting och abonnemang.
- Avtal, fakturering och publicering.

## Viktig teknisk status
AI HQ:s panel är fortfarande en prototyp med lokal demodata. Teamets arbetsstandard och researchunderlag är dokumenterade i GitHub, men en riktig agentmotor, beständig säker databas, automatiskt samarbete mellan agenter och fungerande prospektpipeline är inte driftsatta ännu. Riktiga kunduppgifter ska inte registreras i prototypens lokala lagring.


## Uppdatering 17 december 2026
- AI HQ-kontrollpanelen har uppdaterats så att agentroller inte längre visas som redo när agentmotorn saknas.
- Kontrollpanelen visar nu 3 dokumenterade researchspår, tydligt märkta som dokumentation och inte som ett färdigt säkert leadregister.
- Tre personliga kontaktutkast har skapats i `AI-WEBBYRAN-FIRST-CONTACT-DRAFTS.md`.
- **Inget har skickats.** Alla externa kontakter kräver ägarens uttryckliga godkännande.

- Säljplan skapad: `AI-WEBBYRAN-GTM-PLAN.md` med målgrupper, mini-audit, instegsjobb, leadpoäng, veckomål och stoppregler.

- Lead 004 dokumenterad med tydlig varning om att observationen ännu inte är visuellt bekräftad.
- Kontrollpanelen länkar nu direkt till säljplan, researchbatch och kontaktutkast.

- Säkerhetsgenomgång dokumenterad i `AI-HQ-SECURITY-READINESS.md`: Vercel SSO-skydd är aktiverat, men unik ägar-ID-spärr och separat backend saknas. Inga Vercel-miljövariabler fanns vid kontrollen.
- Första detaljerade mini-audit skapad för MNT: `AI-WEBBYRAN-MINI-AUDIT-001-MNT.md`. Fortfarande ingen kontakt skickad.
- Första utkastet till byråns publika webbplats finns på `/byra/` i förhandsvisningen. Det är inte lanseringsklart; kontaktväg och juridiska sidor återstår.

- Kalkylmodell för leveranskostnad, täckningsbidrag och marginal skapad: `AI-WEBBYRAN-DELIVERY-COST-MODEL.md`. Priser förblir preliminära tills faktiska timmar och direkta kostnader är kända.

- Mini-audit 002 för Qlok Bygg AB skapad: `AI-WEBBYRAN-MINI-AUDIT-002-QLOK.md`. Rekommenderad ingång är en avgränsad teknisk punktinsats om felet bekräftas visuellt.

- Statisk smoke-test utan externa beroenden skapad i `scripts/check_site.py`, med körinstruktion och manuell QA-checklista i `AI-HQ-QA.md`. Testet är manuellt, inte automatiskt i CI.

- Kundbrief och offertmall skapade: `AI-WEBBYRAN-CUSTOMER-BRIEF.md` och `AI-WEBBYRAN-OFFER-TEMPLATE.md`. De samlar in minsta nödvändiga information och kräver ägarens godkännande före offertutskick.


## Samlad status – 17 december 2026, arbetsbatch fortsättning
- **5 researchspår:** MNT, Hello Clean, Cowell, Pickupcenter Småland och Qlok Bygg AB. Kvaliteten varierar; Qlok/Pickupcenter kräver visuell bekräftelse. Ingen är bekräftad köpare.
- **2 mini-audits:** MNT och Qlok.
- **4 kontaktutkast:** MNT, Hello Clean, Cowell och Qlok. Qlok-utkastet får endast användas om felet bekräftas visuellt.
- **Byråwebb:** Förhandsutkast finns i `byra/index.html`; ingen kontaktväg är ansluten och sidan är inte godkänd för lansering.
- **Säljmaterial:** Säljplan, leveranskostnadsmodell, kundbrief och offertmall finns dokumenterade.
- **QA:** Statisk smoke-testkod och manuell QA-checklista finns.
- **Säkerhet:** Vercel SSO är på, men owner-ID allowlist och backend saknas. Inga riktiga kund- eller ekonomidata ska läggas in.
- **Distribution:** Senaste verifierade Vercel deployment är commit `9ca8e9c`. Senare branchändringar är sparade i GitHub men ännu inte verifierat publicerade. Vercels kostnadsfria API-deploymentkvot har nåtts; ingen uppgradering görs.
- **Extern aktivitet:** 0 kontakter skickade, 0 offerter skickade, 0 kundköp bekräftade.


## Intäktsfokus – samordnad arbetsbatch 17 december 2026
- Befintliga roller har använts som ett gemensamt arbetsflöde: research → analys → sälj → leverans → ekonomi → QA.
- Ny leverans skapad: `AI-WEBBYRAN-FIRST-REVENUE-SPRINT.md`.
- Prioritering: Qlok Bygg endast om recensionsfelet bekräftas visuellt; MNT som alternativ med tydligare textobservation men osäker köpbenägenhet.
- Förslag till första betalda leverans: en liten, avgränsad webbplatsfix. Prisram 2 900–4 900 kr exkl. moms är en intern hypotes, inte godkänt kundpris.
- Ett befintligt kundresearch-automationsjobb har startats manuellt i ChatGPT; körningen behöver genomföras i den här konversationen och är inte ett fristående nattarbetande säljteam.
- **Ingen outreach, offert eller faktura har skickats.** Kundintresse saknas tills en mottagare svarar.
- Säkerhets- och kostnadsgränser oförändrade: inga nya betalda tjänster, ingen användning av NÄTVERKET/HÄNG-databaser, inga kunduppgifter i prototypen.
