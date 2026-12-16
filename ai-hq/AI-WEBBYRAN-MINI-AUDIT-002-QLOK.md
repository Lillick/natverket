# Mini-audit 002 – Qlok Bygg AB

**Datum:** 17 december 2026  
**Status:** Internt utkast. Visuell bekräftelse krävs innan extern användning. Inget har skickats.

## Sammanfattning
Qlok Byggs webbplats beskriver ett brett utbud av bygg- och renoveringstjänster och har en tydlig kontakt-/offertväg. I textinnehållet för både startsidan och kontaktsidan återkommer tekniska felmeddelanden i sektionen för kundomdömen. Det är en mer avgränsad ingång än att föreslå en ny webbplats.

## Observation
I kundomdömessektionen visas:
- “This API project was not found…”
- “REQUEST_DENIED”

Samma feltext finns i det hämtade innehållet på:
- https://qlokbygg.se/
- https://qlokbygg.se/kontakt/

Det kan vara en synlig widget-felvisning eller ett fallback-/renderingsläge som inte visas för vanliga besökare. Visuell kontroll i desktop och mobil är därför ett obligatoriskt steg.

## Rekommenderad förbättring om felet är synligt
1. Kontrollera vilken recensionstjänst/widget som används.
2. Kontrollera om API-nyckel, API-behörighet eller tillåten domän är felkonfigurerad.
3. Reparera kopplingen om kontot och behörigheten finns.
4. Om kopplingen inte kan repareras snabbt: visa en stabil alternativ omdömesyta med korrekt tillstånd eller ta bort felkomponenten tills den fungerar.
5. Testa startsida, kontaktsida och mobil.

Vi ska inte be om eller hantera kundens privata API-nycklar i ett första säljsamtal. Om arbete kräver kontoåtkomst ska det ske via kundens egen behörighetsstyrda process.

## Övrigt som fungerar i textgranskningen
- Tydlig tjänstemeny för bygg och renovering.
- Telefonnummer och e-post syns i sidfot.
- Kontaktformulär och offertväg finns.
- Kontaktsidan anger en ambition att svara inom 24 timmar.

Det här talar för att sälja en teknisk punktinsats, inte en total omgörning.

## Vad vi inte påstår
- Vi vet inte om felmeddelandena syns för vanliga besökare.
- Vi vet inte vilken leverantör som ansvarar för widgeten.
- Vi vet inte om Google/API-åtkomst nyligen har ändrats eller om texten kommer från ett testläge.
- Vi har inte testat formulärets faktiska leverans.
- Vi har inte mätt SEO, hastighet eller tillgänglighet.

## Nästa interna steg
1. Visuell QA på dator och mobil.
2. Identifiera widgetens leverantör utan att försöka komma åt privata konton.
3. Bedöm om felet kan åtgärdas med tillgänglig kompetens.
4. Räkna tid och pris för en begränsad punktinsats.
5. Låt ägaren godkänna eventuell kontakt.
