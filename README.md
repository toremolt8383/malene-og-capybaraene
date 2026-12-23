# Malene og Capybaraene

Et norsk nettleserspill med seks capybaraer, et verdenskart og 25 spillbare baner fordelt på fem verdener, pluss en egen øvingsbane.

## Spill lokalt

Åpne `index.html` i en nettleser, eller kjør `python3 -m http.server 3000` i prosjektmappen og åpne `http://localhost:3000`.

Velg capybara og start en bane på **Lett** eller **Normal**. Lett går 15 prosent saktere. Begge åpner neste bane ved målgang, og kartet viser hvilken vanskelighetsgrad som er fullført. **Øvingsbanen** kan velges fra kartet. Trykk på banen eller bruk mellomrom for å hoppe. Hold inne for å hoppe igjen ved landing. Spillet passer best på iPad i liggende retning. Hopp gjennom gullringene eller sprekk ballongene ved 25, 50 og 75 prosent for å aktivere kontrollpunkter. Etter en kollisjon fortsetter du fra det siste aktiverte kontrollpunktet. Det siste bonusmålet står ved målgang. Øvingsbanen har egne kontrollpunkter.

Fullfør en ordinær bane for å åpne neste. Vulkanøya åpner Glimmerøyene. Etter Regnbuepalasset følger Fossefallriket, Tannhjulriket og Stjernehimmelen, med fem baner i hver. Her venter trappepartier i flere høyder, rutsjebaner og ballonger som gir stjerner og kontrollpunkter når du sprekker dem i et hopp. Etter målgang kan du gå videre med samme figur og ny valgfri vanskelighetsgrad, spille banen igjen eller gå tilbake til kartet. Øvingsbanen gir ingen verdener eller figurer. Gullringer og ballonger gir stjerner første gang du treffer dem. Du kan trygt løpe under dem. Eldre registrert målgang beholder opplåsingene i den første verdenen og gir tilgang til Glimmerøyene hvis Vulkanøya var fullført. Tre figurer er tilgjengelige fra start. Nå 50 prosent for Andungen, fullfør banen i valgfri modus for Prinsessa, og fullfør normalmodus for Regnbuen. Nettleseren lagrer fremgang, figurvalg og egne innstillinger for musikk og lydeffekter på enheten.

## Publiser på GitHub Pages

Legg prosjektfilene i roten av standardgrenen. I repositoriets **Settings → Pages** velger du **Deploy from a branch**, standardgrenen og **/(root)**. Del adressen GitHub Pages viser når publiseringen er ferdig. Spillerne trenger bare lenken.

## Legg til en verden

Utvid `worlds.js` med en verden og en kartnode med samme ID. Kartnoden bruker `from` for å tegne en sti fra en annen node. Banen åpnes når verdenen ved starten av stien er fullført. Noder uten banedata vises som låste.

Hver bane har fart, målavstand, kontrollpunkter, pigger og blokker. Piggene bruker `[x, bredde]` og blokkene `[x, bredde, høyde]`. Kontrollpunktene bør ha god plass på bakken rundt seg. Hver spillbar verden får sin egen lagrede rekord.

## Planlagte utvidelser

En senere fase kan legge til spillerprofiler med kallenavn og kode, synkronisert fremgang og en privat oversikt over spilløkter, sist spilt og fullførte baner.

## Velkomst og bruksstatistikk

Spillet lagrer spillerne på enheten. Velg navn i spillerlisten for å hente fremgang og figurvalg. En ny spiller kan velge å ta med gjestens fremgang. Spill som gjest er fortsatt tilgjengelig. **Slett spiller** fjerner valgt lokal spiller og fremgang etter bekreftelse. Navnene brukes bare i nettleseren.

Når deling er på, sender spillet bare en tilfeldig nettleserkode, en øktkode og fremgang per bane til mottaket. **Bruksstatistikk** på startsiden forklarer hva som deles. Tidligere valg om å slå av deling blir respektert. Den separate, private spilleroversikten på ChatGPT Sites krever innlogging som eier.

## Fullskjerm og hjemskjerm

Bruk **Fullskjerm** i nettlesere med støtte for det. Forsiden har også **Legg til på hjemskjermen**. På iPad og iPhone viser spillet Safari-stegene for å legge til ikonet og åpne spillet som nettapp. Enkelte nettlesere holder lokal fremgang i nettappen adskilt fra vanlige faner.

Oppdater filoversikten og cacheversjonen i `sw.js` når nye ressurser skal være tilgjengelige uten nett.
