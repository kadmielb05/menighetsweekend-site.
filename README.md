# Menighetsweekend programside

En enkel side du kan dele med deltakerne. Innholdet hentes fra `program.json`, slik at du enkelt kan oppdatere programmet uten å endre designet.

## Kjør lokalt

1. Åpne mappen i VS Code.
2. Installer utvidelsen **Live Server** (valgfritt, men enkelt).
3. Høyreklikk `index.html` og velg **Open with Live Server**.

Hvis du ikke har Live Server, kan du starte alt automatisk:

```powershell
cd C:\Users\kadmi\menighetsweekend-site
.\start-site.ps1
```

Eller dobbeltklikk `start-site.bat`.

Alternativt kan du bruke en lokal server i terminal:

```powershell
cd C:\Users\kadmi\menighetsweekend-site
python -m http.server 5500
```

Åpne deretter `http://localhost:5500` i nettleseren.

## Oppdatere programmet

- Rediger kun `program.json`.
- Lagre filen. Last siden på nytt.
- Endringene vises automatisk på siden.

## Publisere og dele en lenke (GitHub Pages)

1. Opprett et nytt repo på GitHub.
2. Push hele mappen.
3. Gå til repo -> **Settings** -> **Pages**.
4. Velg `Deploy from a branch`, branch `main`, folder `/ (root)`.
5. Etter 1-2 minutter får du en offentlig lenke du kan dele.

## Tips under arrangementet

- Hold `program.json` åpen i VS Code.
- Gjør små endringer og push til GitHub når noe oppdateres.
- Deltakerne trenger bare samme lenke hele helgen.
