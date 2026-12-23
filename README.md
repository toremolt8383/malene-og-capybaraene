# Malene og Capybaraene

Et norsk nettleserspill. Prototypen inneholder én figur og én original bane i Capybaradalen.

## Spill lokalt

Åpne `index.html` i en nettleser, eller kjør `python3 -m http.server 3000` i prosjektmappen og åpne `http://localhost:3000`.

Trykk på banen eller bruk mellomrom for å hoppe. Hold inne for å hoppe igjen ved landing. Spillet passer best på iPad i liggende retning. I normalmodus starter du fra begynnelsen når du treffer en hindring. I øvingsmodus starter du fra sist passerte kontrollpunkt.

## Publiser på GitHub Pages

Legg prosjektfilene i roten av standardgrenen. I repositoriets **Settings → Pages** velger du **Deploy from a branch**, standardgrenen og **/(root)**. Del adressen GitHub Pages viser når publiseringen er ferdig.

## Utvid banen

`worlds.js` inneholder banedata og kan utvides med flere verdener. Hver verden har fart, målavstand, kontrollpunkter, pigger og blokker. Piggene bruker `[x, bredde]` og blokkene `[x, bredde, høyde]`. Alle mål bruker samme enheter som spillets tegneflate. Kontrollpunktene bør ha god plass på bakken rundt seg. Prototypen velger Capybaradalen direkte. Et senere kart kan velge hvilken verden som sendes til spillmotoren.
