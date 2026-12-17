# AI HQ – steg 31–60: från försäljningsplan till repeterbar verksamhet

**Projekt:** AI HQ / AI-WEBBYRÅN  
**Status:** Byggplan med leveransartefakter. Stegen är inte automatiskt klara för att de står här.  
**Omsättningsmål:** 50 000 kr/mån fakturerat exkl. moms. Detta är ett mål, inte en prognos eller befintlig intäkt.  
**Projektgräns:** NÄTVERKET och HÄNG är helt separata.

## Block A – erbjudanden som går att sälja (31–36)

| Steg | Leverans | Klart när |
|---:|---|---|
| 31 | Produktifiera B2B-mötesbokning | En tydlig pilot med målgrupp, avgränsning, kvalificerat möte och rapport definierade. |
| 32 | Produktifiera webbshoplyft | Checklista, omfattning, leveransgränser och före/efter-mätning definierade. |
| 33 | Produktifiera AI-marknadsföringspartner | Fast antal innehållsdelar, revisionsgräns, godkännande och publiceringsansvar definierade. |
| 34 | Airbnb-värdpaket | Digital gästguide, annonsförbättring, flerspråkiga mallar och supportgränser definierade. |
| 35 | Digitala måltidsprodukter | Enkla allmänna menyer/recept testas; allergener och näringsvärden verifieras, inga medicinska planer. |
| 36 | Gemensam pris- och marginalstandard | Varje erbjudande har tidskalkyl, direkta kostnader, riskbuffert och lägsta godtagbara marginal. |

## Block B – säljmaskin och mötesbokning (37–42)

| Steg | Leverans | Klart när |
|---:|---|---|
| 37 | ICP per erbjudande | Bransch, storlek, geografi, beslutsroll, behov och exkluderingar är dokumenterade. |
| 38 | Prospektkvalificering | Lead får poäng för verifierat behov, budgetsignal, passform och leveransbarhet – aldrig påhittad köpsignal. |
| 39 | Kontakt- och integritetskontroll | Kanal, rättslig grund, information, invändningshantering och spärrlista är granskade före kampanj. |
| 40 | Mötesdefinition | Kund och byrå har skriftligt definierat vad som räknas som kvalificerat, genomfört möte. |
| 41 | Mötesbokningspilot | En liten pilot med manuell kontroll, tydlig tidsram och mätbara utfall är redo för ägarbeslut. |
| 42 | Säljpipeline och uppföljning | Varje lead har status, ansvarig, nästa steg, datum och källa; inga dubbla eller ogrundade poster. |

## Block C – leverans och kundupplevelse (43–48)

| Steg | Leverans | Klart när |
|---:|---|---|
| 43 | Kundbrief | Mål, målgrupp, material, åtkomst, ansvar och deadline är godkända. |
| 44 | Scope och ändringshantering | Ingår/ingår inte, revisioner, kundberoenden och tilläggsarbete framgår. |
| 45 | Leveransmallar | Standardiserade checklistor för mötesbokning, webb, e-handel och marknadsföring finns. |
| 46 | Kundgodkännande | Kunden kan godkänna utkast före publicering eller produktionsändring. |
| 47 | Leverans-QA | Funktion, mobil, tillgänglighet, fakta, länkar, stavning och kundens krav testas. |
| 48 | Efterleverans och retention | Resultat, överlämning, supportgräns, uppföljningsdatum och eventuell förnyelse dokumenteras. |

## Block D – teknik och säker drift (49–54)

| Steg | Leverans | Klart när |
|---:|---|---|
| 49 | Verifiera ägaridentitet | Exakt ägar-ID har fastställts via godkänd autentiserad metod. |
| 50 | Serverstyrd ägarspärr | Backend avvisar alla andra användare; UI-roll ensam räcker inte. |
| 51 | Separat AI HQ-databas | Egen instans/projekt eller annan godkänd isolerad lagring; aldrig NÄTVERKET/HÄNG. |
| 52 | Datamodell och RLS | Leads, uppgifter, projekt, godkännanden, ekonomi och audit-logg har testade behörigheter. |
| 53 | Jobbkö och körningslogg | Uppgifter kan skapas, låsas, återförsökas, avbrytas och spåras med idempotens. |
| 54 | Godkännande-API | Externa åtgärder kräver ett tidsbegränsat, autentiserat och loggat ägargodkännande. |

## Block E – ekonomi, mätning och kvalitet (55–60)

| Steg | Leverans | Klart när |
|---:|---|---|
| 55 | Ekonomimodell | Fakturerat, betalt, moms, kostnader, täckningsbidrag och resultat hålls isär. |
| 56 | Fakturaflöde | Fakturaunderlag kan skapas från accepterad order och avtalad milstolpe; utskick kräver godkännande. |
| 57 | Kapacitetsplan | Beräknade timmar per tjänst och månad visar om 50 000 kr-mixen kan levereras. |
| 58 | Veckovis KPI-rapport | Prospekt, verifierade behov, godkända kontakter, svar, möten, offerter, vunna affärer, fakturerat och betalt redovisas. |
| 59 | Säkerhets- och återställningstest | RLS, åtkomst, loggar, export, backup och restore testas med testdata. |
| 60 | Lanseringsgrind | Ägaren får en checklista med blockerare, risker, kostnader och tydligt GO/NO-GO-beslut. |

## Definition av stegstatus

- **Ej påbörjat:** ingen leverans finns.
- **Utkast:** dokument eller prototyp finns, ej verifierad.
- **Testas:** funktion testas med syntetiska data.
- **Verifierat:** acceptanskriterier är testade och bevis dokumenterade.
- **Blockerat:** kräver åtkomst, beslut, integration eller godkännande.

## Första prioriteringsordning

1. 31–33: erbjudanden som kan säljas med låg startkostnad.
2. 37–42: välj en nisch och förbered en liten, laglig och manuell mötesbokningspilot.
3. 43–48: säkerställ att vi kan leverera det vi säljer.
4. 49–54: bygg säker teknik innan riktiga kunduppgifter eller automatiska externa åtgärder.
5. 55–60: ekonomisk kontroll och lanseringsbeslut.

## Stoppregler

- Inga externa kontakter, samtal, utskick eller mötesbokningar utan uttryckligt godkännande.
- Ingen publicering, annons, betalning, prenumeration, offert, avtal eller faktura utan godkännande.
- Ingen kunddata i lokal prototyp eller osäker lagring.
- Ingen autonom telefonförsäljning eller massutskick.
- Ingen medicinsk kostrådgivning eller ogrundade närings-/hälsoanspråk.
- Inga kundreferenser, resultat eller konverteringssiffror som inte kan styrkas.
- Inga betalda uppgraderingar eller nya abonnemang utan separat beslut.

## Vad som faktiskt finns vid denna versions start

Tidigare 30-stegsplan, teamets arbetsstandard, 50 000 kr-intäktsplan, första revenue sprint och researchautomation finns dokumenterade. AI HQ är fortfarande en prototyp. Ingen separat AI HQ-backend, serverbaserad agentmotor, verifierad ägarunik åtkomst, bokföringsintegration eller bekräftad återkommande kundintäkt finns. Steg 31–60 är nästa genomförandefas, inte en statusrapport om färdig teknik.
