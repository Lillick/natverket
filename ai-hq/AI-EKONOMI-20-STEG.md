# AI HQ – AI-ekonomiavdelningen: 20 steg

**Omfattning:** Endast AI-WEBBYRÅN. Ekonomiavdelningen ska vara privat i AI HQ och arbeta med företagets egna ekonomiska uppgifter. NÄTVERKET och HÄNG ingår inte.

**Status:** Arbetsplan och lokal kalkylprototyp. Detta dokument innebär inte att bokföring, bankkoppling, fakturering eller deklaration är driftsatt.

## Grundprinciper och säkerhetsgränser

- Verkliga siffror ska komma från verifierade fakturor, kvitton, bank-/bokföringsunderlag eller uttryckligen inmatade uppgifter.
- AI:n får analysera, kategorisera förslag, räkna och förbereda underlag.
- Ägaren måste godkänna betalningar, överföringar, löneuttag, fakturautskick, påminnelser, bokföringsposter, deklarationer, avtal och ändringar i ekonomisystem.
- Inga banklösenord, kortuppgifter eller hemliga API-nycklar får skrivas i AI HQ eller vanliga chattar.
- Ekonomiska rapporter ska visa period, källa, om belopp är inklusive/exklusive moms och om värdet är faktiskt, uppskattat eller manuellt inmatat.
- AI:n ersätter inte auktoriserad redovisningskonsult eller företagets ansvariga företrädare.

## 20 genomförandesteg

### 1. Definiera ekonomimodellen
Fastställ att ekonomimodulen gäller AI-WEBBYRÅN och vilket bolag som faktiskt fakturerar kunderna. Håll andra projekt separata.

**Leverans:** Dokumenterad avgränsning och ansvarsfördelning.

### 2. Skapa kontoplanens arbetskategorier
Förbered kategorier för webbprojekt, löpande support, licenser, hosting, programvara, marknadsföring, underkonsulter, bankavgifter och övriga kostnader.

**Leverans:** Förslag till kategorisering som redovisningskonsulten granskar innan skarp användning.

### 3. Bygg intäktsregister
Registrera kund, projekt, offertvärde, fakturanummer, fakturadatum, förfallodatum, moms, betalstatus och intäktsperiod.

**Leverans:** Spårbart intäktsregister.

### 4. Bygg kostnadsregister
Registrera leverantör, kostnadstyp, datum, belopp exklusive moms, momsbelopp, betalstatus, återkommande intervall och underlagslänk.

**Leverans:** Kostnadsregister med källa för varje post.

### 5. Skapa budget för 12 månader
Gör försiktig, normal och offensiv prognos för antal projekt, snittintäkt, supportavtal, licenser, marknadsföring och övriga kostnader.

**Leverans:** Tre budgetscenarier med tydliga antaganden.

### 6. Räkna lönsamhet per webbprojekt
Beräkna pris exklusive moms minus arbetstid, inköpta tjänster, licenser, betalavgifter och uppskattad supporttid.

**Leverans:** Projektkalkyl och lägsta rekommenderade pris. Antaganden ska visas öppet.

### 7. Räkna täckningsbidrag och kapacitet
Visa täckningsbidrag per tjänst, uppskattade timmar per leverans och hur många projekt som ryms per månad.

**Leverans:** Kapacitets- och marginalrapport.

### 8. Skapa kassaflödesprognos
Visa förväntade inbetalningar och utbetalningar per vecka/månad, inklusive förfallodatum. Skilj på resultat och likvida medel.

**Leverans:** Rullande 13-veckors kassaflödesprognos när underlag finns.

### 9. Skapa momsöversikt
Samla utgående och avdragsgill ingående moms per period. Flagga saknade eller osäkra underlag och visa beräknat nettobelopp.

**Leverans:** Momsunderlag för granskning – inte automatisk deklaration.

### 10. Skapa skatte- och årsbokslutschecklista
Lista datum och underlag som behöver kontrolleras för bolagets skatter, årsredovisning och deklaration. Alla datum och regler ska verifieras mot aktuell myndighetsinformation eller redovisningskonsult.

**Leverans:** Årshjul med ansvarig och status.

### 11. Skapa fakturaflöde
Förbered fakturautkast med kunduppgifter, leverans, pris, moms, betalvillkor och referens. Kontrollera dubbletter och obligatoriska uppgifter.

**Leverans:** Fakturaunderlag som ägaren granskar innan utskick.

### 12. Skapa bevakning av kundfordringar
Visa förfallna, kommande och betalda fakturor. Förbered vänliga påminnelseutkast utan att skicka dem automatiskt.

**Leverans:** Veckolista för kundfordringar.

### 13. Skapa leverantörs- och abonnemangskontroll
Identifiera återkommande kostnader, förnyelsedatum, uppsägningstider och oanvända verktyg.

**Leverans:** Månatlig kostnadsgranskning. Inga abonnemang sägs upp utan godkännande.

### 14. Skapa löne- och ägaruttagsplanering
Bygg scenarier för lön, arbetsgivarrelaterade kostnader, utdelningsfrågor och kvarvarande likviditet. Beräkningar ska verifieras med aktuell rådgivning innan beslut.

**Leverans:** Beslutsunderlag – inga automatiska löneutbetalningar eller uttag.

### 15. Skapa ekonomiska varningar
Flagga låg kassa, fallande marginal, sena kundbetalningar, oväntade kostnader, för låg prissättning och kommande skatte-/momsbetalningar.

**Leverans:** Prioriterad varningslista med källa och rekommenderad kontroll.

### 16. Skapa månadsrapport
Sammanställ intäkter, kostnader, resultat före skatt, kundfordringar, momsöversikt, likviditet och jämförelse mot budget.

**Leverans:** En lättläst månadsrapport med avvikelser och kommentarer.

### 17. Skapa behörigheter och revisionsspår
Begränsa åtkomst till ägaren och uttryckligen godkända ekonomifunktioner. Logga vem som läst, ändrat, importerat och godkänt data.

**Leverans:** Åtkomstmodell, loggning och säkerhetsgranskning före riktiga data.

### 18. Koppla bokföringssystem säkert
Undersök först om befintligt bokföringssystem har lämplig export eller säker integration. Börja helst med läsning/export; skrivbehörighet kräver separat riskbedömning och godkännande.

**Leverans:** Testad integrationsplan utan att lagra bankinloggningar i AI HQ.

### 19. Testa mot verkliga men avstämda perioder
Jämför rapporterna med bokföringssystemets rapporter och kontoutdrag. Testa moms, periodisering, dubbletter, krediteringar och återbetalningar.

**Leverans:** Avstämningsprotokoll och lista över avvikelser innan skarp drift.

### 20. Driftsätt AI CFO med mänsklig kontroll
Aktivera återkommande rapporter och bevakningar först när datakällor, behörigheter, backup, loggning och avstämning är godkända.

**Leverans:** En kontrollerad AI-ekonomiavdelning som ger ägaren beslutsunderlag – men aldrig genomför ekonomiska åtgärder på egen hand.

## Status just nu

- Dashboard: lokal prototyp med manuell inmatning och grundläggande beräkning av omsättning, rörelseresultat före skatt, nettomoms och obetalda kundfakturor.
- Lagring: siffrorna sparas lokalt i webbläsaren på den enhet där de matas in. De synkas inte mellan enheter och är inte säker bokföringslagring.
- Integrationer: ingen bank-, faktura- eller bokföringskoppling.
- Redovisning: inga verifikationer bokförs och inga deklarationer skickas.
- Säkerhet: nuvarande AI HQ-inloggning kontrollerar adminroll, men är ännu inte låst till en unik ägaridentitet. Lägg inte in riktiga känsliga ekonomiska underlag förrän ägarspärr och säker lagring är färdigtestade.

## Rekommenderad byggordning

Börja med steg 1–8 och få kalkylerna att stämma. Därefter steg 9–16. Genomför steg 17–19 före import av verkliga ekonomiska data. Steg 20 först efter godkänd testning.
