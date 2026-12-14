# Projecten · Victor Van Sande

Eén pagina die alle sites en apps van Victor Van Sande bundelt, elk met een
korte uitleg, een voorbeeldbeeld, een link naar de site en een link naar de
broncode. Live op `https://victorvansande.github.io/hub/` (GitHub Pages,
branch `main`, map `/ (root)`).

Geen framework en geen build: `index.html` (inhoud, Nederlands inline en Engels
in `data-en`), `style.css` en `main.js` (taal, licht en donker, filters).

## Wat erin staat

| Nr | Project | Adres | Repo |
|----|---------|-------|------|
| 01 | Cv en portfolio | victorvansande.be | cv |
| 02 | Orbit | victorvansande.github.io/orbit | orbit |
| 03 | Kwick Weather | victorvansande.github.io/kwick | kwick |
| 04 | My True Colors | victorvansande.github.io/color | color |
| 05 | Aligno | victorvansande.github.io/aligno | aligno |
| 06 | De Macht van Misleiding | `thesis/` op deze site | Thesis |
| 07 | GekkooPedia | gekkoo.victorvansande.workers.dev | gekkoopedia |
| 08 | De Gekkoo-steunpuzzel | puzzel.victorvansande.workers.dev | puzzel |
| 09 | Gekkoo for Color | victorvansande.github.io/splash | splash |
| 10 | Herentalse Bierfeesten | bierfeesten.victorvansande.workers.dev | bierfeesten |

`thesis/index.html` is een kopie van `visualisatie/macht-van-misleiding.html` uit
de repo Thesis, die zelf geen GitHub Pages heeft. Enkel de kop is toegevoegd
(tekenset, viewport, noindex). Wie de visualisatie in Thesis aanpast, kopieert
ze hier opnieuw.

Bewust niet opgenomen (persoonlijk of intern): slaap (sleeper), het streepkarton
van KSA (streep), Operatie Erfpacht, de Bonsai-almanak, en de kopieën van
GekkooPedia (website, gekkooessen). Lege repo's: essen, gekkoo-website.

## Een project toevoegen

1. Screenshot op 1440 × 900 (16:10), bovenaan de pagina. Twee webp-versies in
   `assets/shots/`: `<naam>-1200.webp` en `<naam>-600.webp`, kwaliteit 80.
2. Een `<article class="kaart">` in `index.html`, met `data-cat` (app, gekkoo,
   evenement, werk), een accent `--a` (donker) en `--a-l` (licht, donker genoeg
   voor 4,5:1 op `#f6f1ea`), en de Engelse tekst in `data-en` en `data-en-alt`.
3. Het nummer van de volgende kaarten, de tellers bij de filters en het getal bij
   de titel (`.titel-aantal`, ook in `assets/og-source.html`) ophogen.
4. Cache-versie `?v=N` bij `style.css` en `main.js` ophogen als die wijzigen.

## Linkafbeelding

`assets/og-image.jpg` komt uit `assets/og-source.html`: serveer de map
(`python3 -m http.server 4600`) en maak met Playwright een screenshot van
1200 × 630 als jpeg, nadat `document.fonts.ready` klaar is.

## Lettertypes

Big Shoulders Display en Familjen Grotesk, zelf gehost uit de pakketten van
Fontsource (SIL OFL 1.1, licenties in `fonts/`), dezelfde als op het cv.
