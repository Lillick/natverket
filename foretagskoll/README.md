# FÖRETAGSKOLL – separat SaaS-produkt

Arbetsnamn för en allt-i-ett företagsassistent med Sverige som första marknad och Norden som nästa steg.

## Lokal struktur
- `index.html` – första klickbara arbetsytan.
- Kundregister, offerter, uppdrag, fakturaunderlag, utgifter, tidrapportering, planering och rapportöversikt finns som första UI-flöden.

## Viktigt om denna förhandsversion
- Detta är en frontend-prototyp med demodata.
- Poster sparas endast i webbläsarens localStorage.
- Ingen riktig autentisering, serverdatabas, filuppladdning, e-post, betalning eller bokföringsintegration är ansluten.
- Använd inte riktiga personuppgifter eller ekonomiska underlag i prototypen.

## Nästa tekniska etapp
1. Skapa separat Supabase-projekt/databas för Företagskoll.
2. Implementera autentisering och tenant-isolering med RLS.
3. Bygg datamodell för företag, medlemmar, kunder, offerter, uppdrag, fakturaunderlag, utgifter och tid.
4. Lägg till säker filhantering för kvitton.
5. Testa behörigheter, export, backup och GDPR innan pilot.
6. Lägg till abonnemang och betalningar först efter produkt- och prisvalidering.

## Publicering
Appen ligger i mappen `foretagskoll/` i monorepot. En separat Vercel-applikation ska skapas med Root Directory satt till `foretagskoll`. Detta påverkar inte NÄTVERKETs befintliga deployment om den behåller sin nuvarande rotmapp.
