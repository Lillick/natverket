# AI HQ – statisk QA och smoke-test

AI HQ innehåller två statiska sidor:
- `index.html` – privat kontrollpanel (SSO + applikationsinloggning).
- `byra/index.html` – publik byråsida som endast är ett förhandsutkast.

## Kör smoke-test
Från repositoryts rot:

```bash
python ai-hq/scripts/check_site.py
```

Testet använder bara Pythons standardbibliotek och kontrollerar:
- att båda HTML-sidorna finns,
- att ID:n inte dupliceras,
- att interna ankarlänkar pekar på befintliga ID:n,
- att lokala länkar pekar på befintliga filer/mappar,
- och redovisar antal länkar, formulär och knappar.

## Manuella tester före publicering
### AI HQ
- Öppna via Vercel SSO som avsedd ägare.
- Kontrollera att utloggad användare nekas.
- Kontrollera att användare utan adminroll nekas.
- Verifiera ägarunik serverkontroll innan skarp drift.
- Testa alla navigationsknappar, länkar, kalkylfält och CSV-export.
- Bekräfta att ingen demodata presenteras som verkliga kundärenden eller intäkter.

### AI-WEBBYRÅN
- Kontrollera mobil och desktop.
- Testa alla CTA-länkar.
- Lägg till riktig kontaktväg och fungerande formulär först efter dataskyddsgranskning.
- Lägg till integritetspolicy, cookiesinformation och bolags-/avsändaruppgifter där det krävs.
- Kontrollera att alla påståenden och prisuppgifter är korrekta.
- Publicera inte utan ägarens uttryckliga godkännande.

## Begränsning
Smoke-testet ersätter inte webbläsartest, tillgänglighetsgranskning, säkerhetstest, formulärtest, prestandamätning eller juridisk granskning. Det körs inte automatiskt i CI ännu.
