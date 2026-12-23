# Malene og Capybaraene

Et norsk nettleserspill med seks capybaraer, et verdenskart og to spillbare baner i Capybaradalen og på Badeøya.

## Spill lokalt

Åpne `index.html` i en nettleser, eller kjør `python3 -m http.server 3000` i prosjektmappen og åpne `http://localhost:3000`.

Velg capybara og trykk **Spill** eller **Øvingsmodus**. Trykk på banen eller bruk mellomrom for å hoppe. Hold inne for å hoppe igjen ved landing. Spillet passer best på iPad i liggende retning. I normalmodus starter du fra begynnelsen når du treffer en hindring. I øvingsmodus starter du fra sist passerte kontrollpunkt.

Fullfør Capybaradalen i valgfri modus for å åpne Badeøya. Tre figurer er tilgjengelige fra start. Nå 50 prosent for Andungen, fullfør banen i valgfri modus for Prinsessa, og fullfør normalmodus for Regnbuen. Nettleseren lagrer fremgang, figurvalg og lydinnstilling på enheten.

## Publiser på GitHub Pages

Legg prosjektfilene i roten av standardgrenen. I repositoriets **Settings → Pages** velger du **Deploy from a branch**, standardgrenen og **/(root)**. Del adressen GitHub Pages viser når publiseringen er ferdig. Spillerne trenger bare lenken.

## Legg til en verden

Utvid `worlds.js` med en verden og en kartnode med samme ID. Kartnoden bruker `from` for å tegne en sti fra en annen node. Banen åpnes når verdenen ved starten av stien er fullført. Noder uten banedata vises som låste.

Hver bane har fart, målavstand, kontrollpunkter, pigger og blokker. Piggene bruker `[x, bredde]` og blokkene `[x, bredde, høyde]`. Kontrollpunktene bør ha god plass på bakken rundt seg. Hver spillbar verden får sin egen lagrede rekord.

## Planlagte utvidelser

En senere fase kan legge til spillerprofiler med kallenavn og kode, synkronisert fremgang og en privat oversikt over spilløkter, sist spilt og fullførte baner.
