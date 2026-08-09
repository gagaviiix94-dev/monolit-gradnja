# Monolit Gradnja — sajt

Statički sajt. Sve što je potrebno je u ovom folderu.

## Objavljivanje na GitHub Pages

1. Napravi novi repozitorijum na GitHub-u.
2. Prevuci sve fajlove iz ovog foldera u repozitorijum (Add file → Upload files) i potvrdi commit.
3. Settings → Pages → Source: **Deploy from a branch**, Branch: **main**, folder: **/ (root)** → Save.
4. Za par minuta sajt je dostupan na `https://<korisnicko-ime>.github.io/<repo>/`.

## Fajlovi

| Fajl | Stranica |
|---|---|
| index.html | Početna (uključuje Saradnju i Kontakt) |
| o-nama.html | O nama |
| usluge.html | Usluge |
| proces.html | Proces |
| tim.html | Tim |
| karijera.html | Karijera |
| support.js, animacije.js, podaci.js | Logika i sadržaj — ne brisati |
| *.dc.html | Interne kopije stranica koje početna učitava — ne brisati |
| .nojekyll | Sprečava GitHub da preskoči fajlove — ne brisati |

## Napomene

- Fontovi, ikone i mapa se učitavaju sa interneta (Google Fonts, Phosphor Icons, Leaflet/OpenStreetMap), pa je potrebna internet konekcija.
- Za sopstveni domen: Settings → Pages → Custom domain.
- Tekstovi i prevodi su u `podaci.js`.
