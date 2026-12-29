# Oslo Drift: źródła i przekazanie projektu

Gra motocyklowa 3D na telefon (iPhone, ekran w poziomie). Miasto w stylu Oslo, drifty, kółka w miejscu, skoki, kamera jak w Ace Combat.

- Gra na żywo: https://szatanamas-a11y.github.io/oslo-drift/ (gałąź `gh-pages`, zbudowane pliki; `main` ma to samo)
- Źródła: ta gałąź, `source`
- Stan: **Wersja 59**. Numer jest w `index.html` (`<p id="ver">`), podbijaj przy każdej publikacji.

## Uruchomienie

```bash
npm install
npm run build                       # dist/pwa: gotowa strona
npx http-server dist/pwa            # albo dowolny serwer plików
```

Wersja nierozpakowana też działa: podaj katalog główny dowolnym serwerem i otwórz `index.html` (three.js idzie wtedy z CDN).
`npm run build` wymaga Pythona z Pillow. `npm run build:apk` wymaga dodatkowo JDK, `aapt`, `dalvik-exchange`, `zipalign`, `apksigner` i android-23. Klucza podpisu nie ma w repozytorium; skrypt utworzy nowy, więc taki APK nie zaktualizuje starej instalacji.

**Publikacja:** skopiuj zawartość `dist/pwa/` na `gh-pages` i wypchnij. Telefon pobiera nową wersję przy następnym otwarciu.

## Mapa kodu (`js/`)

| Plik | Co robi |
|---|---|
| `main.js` | start, ekran wyboru (`stage3`), sterowanie, pętla, HUD, lista motocykli `RIDES` |
| `physics.js` | `BikePhysics` (poślizg opon, drift, skok), `SPEC`/`PANIGALE`, `ChaseCamera` |
| `render.js` | cienie, odbicia, HDR, mgła, bloom, ACES; poziomy jakości `TIERS` |
| `vis.js` | ukrywa auta, drzewa i drobiazgi zasłonięte przez budynki |
| `street.js` | światła drogowe z fazami, pasy, znaki, przystanki, ławki |
| `materials.js`, `glsl.js` | shadery i wspólne oświetlenie |
| `duo.js` | wyścig we dwoje: pokój, losowanie trasy, bramki, drugi motocykl, wynik |
| `net.js` | połączenie graczy: kod pokoju, pośrednik MQTT (szyfrowany), połączenie bezpośrednie WebRTC |
| `city.js`, `traffic.js`, `textures.js` | miasto, ruch uliczny, tekstury proceduralne |
| `bike.js` | Svartpilen 401; `panigale.js` i `panels.js`: Panigale V4 |
| `rider.js`, `body.js` | kierowcy, pozy, animacja; wyglądy w `LOOKS` |
| `rd5.js` | **generowany** model czerwonej postaci (siatka, kości, atlas); nie edytuj ręcznie |
| `delivery.js` | dostawy: ludzie z torbami, walce światła, trail do klienta |
| `clock.js` | żółty licznik czasu dostawy |
| `lite.js` | lekka grafika, domyślna na telefonie |
| `play.js` | szary plac testowy, `PLAY = true` włącza go zamiast miasta |
| `music.js` | muzyka w tle z pliku gracza (plik zostaje na jego telefonie) |
| `lens.js`, `audio.js`, `haptics.js` | krople na ekranie, dźwięk, wibracje |

Układ: +z do przodu, +y w górę, +x w **lewo** kierowcy. Metry.

Najczęściej ruszane:
- przechył kamery w zakręcie: `ChaseCamera`, linia `this.rollV +=` (`lerp(0.62, 0.68, …)` to udział pochylenia motocykla, 13 i 7.2 to sprężyna i tłumienie),
- prędkości i osiągi: `SPEC`, `PANIGALE`,
- ekran wyboru: `stage3` w `main.js` (miejsce, kamera, pozy `PZ`), animacja w `show()` w `rider.js`, napisy i logotypy w `index.html` (`.hero`). Logotypy to własne uproszczone rysunki SVG,
- jakość: `LV` w `main.js` dobiera poziom sam, celem jest 60 kl./s,
- kto na czym jedzie: `RIDES` w `main.js`; drugi argument `make(kind, look)` to numer wyglądu.

## Postacie

- `0` Marky: kombinezon (Svartpilen)
- `5` Amber: czerwona kurtka i spodenki, kabaretki, kask (Panigale)
- `1`-`4` starsze wersje, nieużywane w grze

### Jak powstaje postać 5

`python3 tools/build6.py` (`numpy scipy pillow trimesh`) czyta `ref/amber.glb` (model 3D zrobiony z planszy, kask zamiast twarzy) i zapisuje `js/rd5.js`: skala, 16 kości, wagi, poprawki faktury (pasek, nogawka, gwiazda), trzepotanie kurtki. **To jest obecny model Amber.** Kabaretki rysuje shader (`k==20` w `materials.js`), dłonie rysuje `rider.js`. Pozy ekranu startowego: `js/poses.js`.

Starsza droga, model składany z płaskich plansz (zachowana dla porównania):

`python3 tools/build5.py` (ok. 10 s; `numpy scipy scikit-image pillow fast-simplification`) czyta plansze z `ref/` i zapisuje `js/rd5.js`:

1. `tools/prof.py` wycina sylwetki z widoków przód, bok, tył,
2. z obrysów powstaje pole odległości, z niego siatka (marching cubes), potem uproszczenie,
3. wagi dla 16 kości: 0 biodra, 1 klatka, 2-3 ramiona, 4-5 przedramiona, 6-7 uda, 8-9 łydki, 10 głowa, 11-12 stopy, 13-15 kucyk,
4. faktura jest zdejmowana z planszy do atlasu 3072×2048, a na nią dorysowywane są szwy i zagniecenia spodenek (`seams`).

Skala planszy: 600 px/m, wiersz podłogi 1210. Kształt bioder i pośladków: słownik `GL`. Szczupłość talii: `hx`, nóg: `SL`, linia od biodra do kolana: `flow`. Stan spodenek: `LOW` (1/600 m). Kabaretki rysuje shader w `materials.js` (`knit`), trzepotanie kurtki `glsl.js` (`jkH`). Kask: `KS` (skala) i `KR` (osadzenie).
Plansze: `sheet-2c` czerwona (źródło modelu), `sheet-2b` pomocnicza ręka, `sheet-1` czarny kombinezon (stąd kask). Twarze są celowo zamazane, model ich nie używa. Ponowne wygenerowanie z tych kopii daje minimalnie inną siatkę niż `rd5.js` w repozytorium.

## Testy (`test/`)

Playwright z Chromium. Obrazy trafiają do `shots/` (utwórz katalog).

```bash
node test/live.cjs            # dotyk i przebieg gry; argument 1 = Ducati
node test/app.cjs pwa dist/pwa    # działanie bez sieci
node test/bot.mjs 3           # bot jeździ po mieście, liczy uderzenia i drifty
node test/pani/bot.mjs        # to samo na Panigale
node test/rider.mjs           # czy ręce i stopy trzymają się motocykla
bash test/perf.sh             # czas klatki i udział etapów
bash test/red.sh              # postać 5 w pozie T: przód, bok, tył
bash test/figure.sh           # postać na motocyklu, 6 ujęć (RIDE=0 lub 1)
python3 test/cmp.py           # model pod planszą w tej samej skali (po DPR=2 bash test/red.sh)
```

## Znane problemy

- W pozie T z włączonym cieniem własnym przy pasku pojawiają się ciemne plamki. Przyczyna nieznana; `test/red.sh` wyłącza ten cień. W ujęciach na motocyklu ich nie widać.
- Kucyk z boku wygląda jak drewniany: ma fakturę rzutowaną tylko z tyłu.
- Testy szły na programowym renderowaniu. Płynność nowej postaci (ok. 43 tys. trójkątów) na prawdziwym iPhonie nie była mierzona.
- iPhone nie pozwala stronom na wibracje, na Androidzie działają.

## Do zrobienia

1. Lepszy kucyk (pasma, faktura boczna).
2. Czarna postać z `ref/sheet-1.jpg`: plansza gotowa, modelu 3D brak.
3. Pomiar płynności na iPhonie i ewentualnie uproszczona siatka na słabsze telefony.

## Życzenia właściciela, których warto pilnować

- Bez napisów i punktów za drifty i skoki, bez warunków gry na ekranie startu.
- Kierowca blisko dolnej krawędzi ekranu, licznik jako półprzezroczysty łuk z białym wskaźnikiem.
- A = gaz, B = hamulec, bez kolorów. Drift bez osobnego przycisku: puść i dodaj gaz w zakręcie.
- Postać: naturalne proporcje, gładki materiał opinający sylwetkę, kask zamiast twarzy.
