# AI-WEBBYRÅN – lead 005: Qlok Bygg AB

**Kontrollerat:** 17 december 2026  
**Status:** Delvis verifierat – textbaserad webbgranskning. Visuell QA återstår.  
**Kontakt skickad:** Nej.

## Företag och officiella källor
- **Företag:** Qlok Bygg AB
- **Webbplats:** https://qlokbygg.se/
- **Kontakt:** https://qlokbygg.se/kontakt/
- **Ort:** Uttran, Stockholms län
- **Verksamhet:** Bygg, snickeri, renovering och totalentreprenad enligt webbplatsen.
- **Publik kontakt:** info@qlokbygg.se, +46 766 288 227.
- **Officiella uppgifter på webbplatsen:** organisationsnummer 559297-4124 och adress Sandstuguvägen 47, 147 60 Uttran.

## Verifierade observationer i sidinnehållet
1. På startsidan visar kundomdömessektionen felmeddelandet: “This API project was not found. This API project may have been deleted or may not be authorized to use this API. You may need to enable the API under APIs in the console.”
2. Samma omdömessektion visar även “REQUEST_DENIED”.
3. På kontaktsidan återkommer samma felmeddelanden i kundomdömessektionen.

Källor:
- Startsida: https://qlokbygg.se/ – observerat i den hämtade sidtexten i kundomdömessektionen.
- Kontaktsida: https://qlokbygg.se/kontakt/ – samma API-fel visas i sidinnehållet.
- LinkedIn-företagsprofil: https://se.linkedin.com/company/qlokbygg – beskriver företaget som bygg- och entreprenadföretag i Uttran.

**Viktig kontroll:** Textbaserad sidhämtning visar felmeddelandena, men de kan vara dolda av sidans visuella komponent eller visas endast i ett fallbackläge. Kontrollera visuellt i vanlig webbläsare och mobil innan vi kontaktar företaget eller beskriver det som ett synligt fel.

## Möjlig affärsmöjlighet – hypotes
Om besökare faktiskt ser API-felen kan de minska förtroendet i en sektion som ska visa kundomdömen. En liten förbättring kan vara att:
- reparera recensionernas Google/API-koppling,
- visa en stabil, tillåten omdömeslösning eller ta bort den trasiga widgeten,
- säkerställa att kontakt-/offertknappar fungerar även om externa tjänster fallerar.

Det finns inget belägg för att företaget vill köpa hjälp eller saknar en befintlig webbleverantör.

## Förslag till första erbjudande
En avgränsad teknisk kontroll och åtgärd av recensionssektionen, inklusive kontroll av mobilvisning och kontaktväg. Sälj inte en total omgörning på detta underlag.

## Kvalificering
- Konkret teknisk observation: 2/2 (felmeddelanden återkommer i sidinnehållet)
- Möjlig kundnytta: 2/2 (recensionsyta kan påverka förtroende)
- Rätt uppdragsstorlek: 1/2 (måste kontrollera befintlig leverantör och åtkomst)
- Publik kontaktväg: 2/2
- Leveransbarhet: 1/2 (API-/Google-konfiguration kräver teknisk kontroll)
- **Nästa steg:** Visuell QA först. Ingen kontakt före bekräftelse och ägarens godkännande.
