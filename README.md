# Andrea Gritti (1455–1538) – Website & PWA

Eine quellenkritische, vollständig statische Biografie über den venezianischen Getreidekaufmann, Gesandten, Verteidiger Paduas und Dogen **Andrea Gritti** – als Renaissance-inspirierte Website und installierbare Progressive Web App (PWA) für iOS und Android.

**Kein Build-Schritt. Keine externen Skripte oder Fonts zur Laufzeit. Direkt auf GitHub Pages veröffentlichbar.**

![Startseite der Andrea-Gritti-Website auf dem Desktop](./docs/preview-desktop.webp)

*Weitere Ansichten: [Mobil](./docs/preview-mobile.webp) · [Zeitleiste mobil](./docs/preview-chronologie.webp) · [Quellenapparat](./docs/preview-quellen.webp) · [Dark Mode](./docs/preview-dark.webp).*

> **Vollständige Dateiausgabe:** Alle acht angeforderten Dateien (`index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, `icon.svg`, `.github/workflows/deploy.yml`, `README.md`) stehen zusätzlich ungekürzt in [docs/QUELLTEXT.md](./docs/QUELLTEXT.md) – praktisch zum Kopieren. Die Binärassets (Porträt, Schriften, PNG-Icons) liegen im Projekt bzw. im Release-Archiv.

---

## 1. Was enthalten ist

- **Sechs Kapitel** mit rund 20 Minuten Lesezeit: Herkunft und 1453-Mythos, Konstantinopel, Terraferma, Dogat und Reformen, *Renovatio urbis*, Stimmen und Familie – dazu Auftakt, Bilanz, Chronologie und Quellenapparat.
- **Quellenkritik statt Legendenbildung**: Battista statt Andrea 1453; informelle Bailo-Vertretung nach 1492 statt eines belegten Bailats; *orator*-Mandat 1503; *Correzioni Gritti* 1537 statt angeblicher Neukodifikation; 28. Dezember 1538 breit belegt, 27. Dezember abweichend; die Aal-Anekdote ausdrücklich als unsichere spätere Überlieferung.
- **Filterbare Zeitleiste** mit 19 Ereignissen von 1453 bis 1538, Kategorie-Filtern und Volltextsuche.
- **Durchsuchbarer Quellenapparat** mit allen 75 Nachweisen, Kategorie-Filtern und direkt verlinkbaren Einzelbelegen (`#ref-1` … `#ref-75`).
- **Eigener „App installieren“-Button** (Header und Installationsbereich) mit `beforeinstallprompt`-Unterstützung für Android/Desktop sowie verständlicher iOS-Anleitung **Teilen → Zum Home-Bildschirm → Hinzufügen**.
- **Offline-PWA**: vollständiger Service Worker mit Cache-First-Strategie, Versionsverwaltung, Update-Hinweis und Offline-Fallback.
- **Dark/Light-Mode** mit Speicherung der Auswahl und Respektierung der Systemeinstellung.
- **Zugängliche, mobile-first Oberfläche**: Bottom-Navigation auf Smartphones, Skip-Link, sichtbare Fokusringe, semantische Landmarks, `aria-live`-Statusmeldungen, reduzierte Bewegung bei `prefers-reduced-motion`, Druckansicht.
- **Lokale Assets**: Schriften (Cormorant Garamond, Lora, Source Sans 3, SIL OFL 1.1), Porträt (Public Domain), Icons. Keine CDN-Abhängigkeiten.

---

## 2. Dateien

```text
.
├── index.html                      # gesamte Website, semantisch und ohne Framework
├── styles.css                      # Designsystem, Dark/Light-Mode, responsive Layouts
├── app.js                          # Zeitleiste, Quellenfilter, Theme, Dialoge, PWA-Logik, SW-Update
├── manifest.json                   # PWA-Manifest (standalone, relative Pfade, Icons, Shortcuts)
├── sw.js                           # Service Worker: Precache, Cache-First, Offline, Update-Flow
├── icon.svg                        # Vektor-Icon (Dogenhut + Monogramm AG)
├── icons/
│   ├── icon-192.png                # PWA-Icon 192 × 192, purpose "any"
│   ├── icon-512.png                # PWA-Icon 512 × 512, purpose "any"
│   ├── icon-maskable-512.png       # deckendes Maskable-Icon 512 × 512
│   ├── apple-touch-icon.png        # iOS 180 × 180, deckend
│   ├── favicon-32.png              # Favicon-Fallback
│   └── icon-square.svg             # vollflächige Quelle für PNG-Exporte
├── assets/
│   ├── images/
│   │   ├── gritti-tizian-640.webp  # responsive Porträtgrößen
│   │   ├── gritti-tizian-900.webp
│   │   ├── gritti-tizian-640.jpg   # Fallback / <picture>
│   │   └── gritti-tizian-900.jpg
│   └── fonts/
│       ├── cormorant-garamond.woff2
│       ├── cormorant-garamond-italic.woff2
│       ├── lora.woff2
│       ├── lora-italic.woff2
│       ├── source-sans-3.woff2
│       └── OFL-*.txt               # Schriftlizenzen
├── .github/workflows/deploy.yml    # automatische Veröffentlichung auf GitHub Pages
├── .nojekyll                       # nützlich für Branch-Deployments; für Actions nicht nötig
├── docs/
│   ├── preview-*.webp              # Vorschaubilder für diese README (nicht für die App nötig)
│   ├── PRUEFBERICHT.md             # Testumfang, Ergebnisse, Grenzen der Prüfung
│   └── QUELLTEXT.md                # alle acht angeforderten Dateien vollständig zum Kopieren
└── README.md
```

Alle Website-Pfade sind **relativ** (`./styles.css`, `./manifest.json`, `./icons/...`). Die Website funktioniert daher auch in einem GitHub-Pages-Unterverzeichnis wie `https://benutzername.github.io/repository-name/`.

---

## 3. Schnellstart lokal

Für den Service Worker braucht die Seite **HTTP auf `localhost` oder HTTPS** – ein Doppelklick auf `index.html` (`file://`) reicht für die Optik, aktiviert aber keinen Service Worker.

```powershell
# Im Projektordner (Python 3 vorausgesetzt)
python -m http.server 8080
# Danach im Browser öffnen: http://localhost:8080/
```

Alternativen ohne Python: VS Code mit „Live Server“, `npx serve`, GitHub Desktop + Vorschau oder ein beliebiger statischer Webserver. Der Server muss nicht auf `/` laufen; für einen Unterpfad-Test den übergeordneten Ordner servieren und `http://localhost:8080/Andrea%20Gritti/` öffnen.

Nach dem ersten vollständigen Laden (Service Worker aktiv, ca. 1–2 Sekunden) im Browser unter **DevTools → Application → Service Workers / Cache Storage** prüfen:

- Scope: `http://localhost:8080/` (bzw. `/repository-name/` auf GitHub Pages)
- Cache: `andrea-gritti-2026-12-19.5` mit allen 23 Einträgen aus `PRECACHE`
- Offline-Test: DevTools → Network → „Offline“ (oder Server stoppen) → Seite neu laden. Die komplette Biografie inklusive Zeitleiste, Quellenliste, Porträt und Schriften muss erscheinen.

---

## 4. Auf GitHub Pages veröffentlichen

### Schritt 1 – Repository anlegen

1. Auf GitHub ein neues Repository anlegen, z. B. `andrea-gritti`.
2. Als Sichtbarkeit **Public** wählen (bei privaten Repositories ist GitHub Pages je nach Tarif eingeschränkt).
3. Kein Template und keine README-Initialisierung nötig, wenn du die Dateien anschließend hochlädst. Wenn du per Git arbeitest, kannst du das Repository auch leer initialisieren.

### Schritt 2 – Dateien hochladen

**Variante A (empfohlen): Git oder GitHub Desktop**

```powershell
git init
git branch -M main
git add .
git commit -m "Andrea-Gritti-Website und PWA"
git remote add origin https://github.com/DEIN-NAME/DEIN-REPO.git
git push -u origin main
```

Dabei werden auch der versteckte Ordner `.github/` und die Workflow-Datei mitgenommen.

**Variante B: GitHub-Weboberfläche**

1. Im leeren Repository **Add file → Upload files** öffnen und den gesamten Inhalt des Projektordners hochladen (Ordner `assets`, `icons`, `docs` und die Dateien im Root). Der `.github`-Ordner wird beim Drag-and-drop im Browser unter Umständen nicht mitgenommen.
2. Deshalb den Workflow zusätzlich manuell anlegen: **Add file → Create new file**, als Dateiname `.github/workflows/deploy.yml` eingeben (die Schrägstriche erzeugen die Ordner) und den vollständigen Inhalt aus `.github/workflows/deploy.yml` einfügen. Anschließend **Commit changes**.
3. `.nojekyll` ist für den Actions-Workflow nicht nötig; für ein späteres Branch-Deployment kann die leere Datei über **Add file → Create new file** als `.nojekyll` angelegt werden.

### Schritt 3 – GitHub Pages aktivieren

1. Repository → **Settings → Pages**.
2. Unter **Build and deployment → Source** die Option **GitHub Actions** auswählen (nicht „Deploy from a branch“).
3. Der Workflow `Website auf GitHub Pages veröffentlichen` startet automatisch bei jedem Push auf `main` (oder `master`) und kann unter **Actions → Website auf GitHub Pages veröffentlichen → Run workflow** auch manuell gestartet werden.
4. Im Reiter **Actions** den grünen Lauf abwarten. Die Adresse steht anschließend unter **Settings → Pages** bzw. in der Deployment-Ausgabe, z. B.  
   `https://dein-name.github.io/dein-repo/`.
5. Beim ersten Deployment kann die URL kurzzeitig noch einen 404 zeigen. Warte ein bis zwei Minuten und lade neu. Prüfe, dass unter **Settings → Pages → Enforce HTTPS** HTTPS aktiv ist (GitHub Pages stellt es normalerweise automatisch bereit).

Der Workflow verwendet die minimal nötigen Rechte (`contents: read`, `pages: write`, `id-token: write`), die Umgebung `github-pages` und die Concurrency-Gruppe `pages`, sodass keine parallelen Deployments entstehen. Die verwendeten Action-Versionen sind `actions/checkout@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5` und `actions/deploy-pages@v5` (Stand Dezember 2026).

> **Kein Repository-Umbenennen nötig:** Wenn du das Repository später umbenennst oder in ein Unterverzeichnis verschiebst, bleiben alle Pfade gültig, weil Manifest, Service Worker und Assets relativ auflösen.

### Optional: Veröffentlichung ohne Actions

Falls du lieber klassisch veröffentlichen willst: **Settings → Pages → Source: Deploy from a branch → Branch: main, Ordner: / (root)**. Die Dateien im Root (inklusive `.nojekyll`) funktionieren auch dort. Der mitgelieferte Workflow ist dann nicht nötig und sollte deaktiviert werden, damit es nicht zu zwei konkurrierenden Veröffentlichungen kommt.

---

## 5. App installieren

### Android (Chrome/Edge) und Desktop (Chrome/Edge)

1. Die GitHub-Pages-Seite einmal in Chrome oder Edge öffnen. Der Service Worker muss installiert sein.
2. Auf **„App installieren“** im Header oder im Abschnitt **„Das Dossier in der Hosentasche“** klicken. Sobald der Browser die Seite als installierbar einstuft, wird der native Installationsdialog geöffnet.
3. Alternativ über das Browsermenü: **„App installieren“**, **„Diese Seite als App installieren“** oder **„Zum Startbildschirm hinzufügen“**.
4. Die App erscheint mit eigenem Icon und startet im Standalone-Modus ohne Browserleiste.

Falls der native Dialog noch nicht angeboten wurde, öffnet der Button eine Anleitung mit den passenden Browsermenü-Schritten. Der Installations-Button bleibt sichtbar; er versteckt sich nicht, wenn `beforeinstallprompt` nicht ausgelöst wurde.

### iPhone und iPad (Safari)

Ein Installationsdialog wie bei Chrome gibt es auf iOS nicht. Deshalb ist die Anleitung sowohl im Installationsbereich als auch im Dialog des Buttons sichtbar:

1. Die Seite in **Safari** öffnen (nicht im In-App-Browser von Instagram, Facebook o. Ä.).
2. Auf das **Teilen-Symbol** tippen (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm“** wählen.
4. Mit **„Hinzufügen“** bestätigen.

Kurzform: **Teilen → Zum Home-Bildschirm → Hinzufügen**.

Die App startet danach mit dem Icon `apple-touch-icon.png` vom Home-Bildschirm. Für Offline-Betrieb die Seite vorher einmal vollständig online laden; iOS verwaltet den Cache nach eigenem Ermessen, daher kann das System den Offline-Cache bei Speicherknappheit leeren.

### Update-Hinweis

Bei einer neuen Version erkennt der Service Worker die geänderte `sw.js`. Die alte Seite bleibt aktiv, bis im unteren Bildschirmrand **„Neue Version verfügbar“** erscheint. Ein Klick auf **„Jetzt aktualisieren“** aktiviert den neuen Worker und lädt die Seite einmalig neu. Es gibt keine automatische Reload-Schleife.

---

## 6. Inhalte ändern und neue Version veröffentlichen

1. Text in `index.html` bzw. Daten in `app.js` ändern.
2. Bei geänderten precachten Dateien in `sw.js` die Zeile  
   `const CACHE_VERSION = "2026-12-19.5";`  
   erhöhen, z. B. auf `"2026-12-20.1"` (und optional die Versionsangabe im Footer aktualisieren).
3. Neue lokale Bilder, Schriften oder Skripte zusätzlich in `PRECACHE` in `sw.js` aufnehmen. Dateien, die nicht im Precache stehen, werden beim ersten Online-Abruf nachgecacht, sind aber beim allerersten Offline-Start möglicherweise noch nicht verfügbar.
4. Committen und pushen. Nach dem Deployment den Update-Hinweis testen: Seite online neu laden, Banner sollte erscheinen; klicken; prüfen, dass alter Cache gelöscht und ein eventuell vorhandener Fremd-Cache auf derselben Origin nicht angetastet wurde.

**Wichtig bei GitHub Pages:** Der CDN-Cache kann neue Dateien für einige Minuten noch nicht ausliefern. Nach einem Push ggf. warten und die Seite online neu laden. Die Versionserhöhung in `sw.js` ist der verlässliche Auslöser für das Update.

### Zeitleiste erweitern

In `app.js` im Array `TIMELINE` einen Eintrag ergänzen:

```js
{
  day: "12. März", year: "1528", category: "dogat",
  title: "Kurzer Titel",
  text: "Ein bis zwei Sätze mit Belegstelle.",
  flags: ["Optionaler Hinweis"],
  refs: [1, 8]
}
```

Neue Kategorien müssen zusätzlich in `TIMELINE_CATEGORIES` gepflegt und als Filter-Button in `index.html` ergänzt werden. Die Zähler in den Filter-Chips berechnet `app.js` automatisch; die statischen Startwerte im HTML sollten bei neuen Einträgen angepasst werden.

### Quellen erweitern

Im Array `SOURCES` in `app.js` mit dem Schema `[Nummer, Titel, URL, Typ, optionale Anmerkung]` ergänzen. Erlaubte Typen: `forschung`, `edition`, `lexikon`, `ueberblick`. Die Filtersummen berechnet die Seite automatisch; die statischen Zahlen in `index.html` (derzeit 75 / 36 / 9 / 16 / 14) entsprechend anpassen.

---

## 7. PNG-Icons und icon.svg

Die Icons sind bereits fertig im Repository enthalten und im Manifest registriert:

| Datei | Größe | Verwendung |
|---|---|---|
| `icons/icon-192.png` | 192 × 192 | Manifest, `purpose: "any"` |
| `icons/icon-512.png` | 512 × 512 | Manifest, `purpose: "any"` |
| `icons/icon-maskable-512.png` | 512 × 512 | Manifest, `purpose: "maskable"`, deckend |
| `icons/apple-touch-icon.png` | 180 × 180 | iOS-Home-Bildschirm, deckend |
| `icons/favicon-32.png` | 32 × 32 | Favicon-Fallback |
| `icon.svg` | Vektor | Favicon, Manifest-SVG, Brand-Marke |

Das Motiv ist ein goldener Dogenhut (*Corno ducale*) mit den Initialen **AG** auf venezianisch-rotem Grund. `icon.svg` hat abgerundete Ecken und transparente Außenecken und ist für Browser/Favicon gedacht. Für deckende PNG-Icons dient `icons/icon-square.svg` als vollflächige Vorlage.

**Optional neu erzeugen** (ImageMagick; SVG-Unterstützung vorausgesetzt):

```powershell
magick -background "#7A1C1C" icons/icon-square.svg -resize 512x512 icons/icon-512.png
magick -background "#7A1C1C" icons/icon-square.svg -resize 512x512 icons/icon-maskable-512.png
magick -background "#7A1C1C" icons/icon-square.svg -resize 192x192 icons/icon-192.png
magick -background "#7A1C1C" icons/icon-square.svg -resize 180x180 icons/apple-touch-icon.png
magick -background "#7A1C1C" icons/icon-square.svg -resize 32x32 icons/favicon-32.png
```

Alternativ `icon.svg` in Inkscape, Figma oder einem SVG-Editor öffnen und als PNG mit transparentem oder rotem Hintergrund exportieren. Für zuverlässige Installierbarkeit in Chrome/Android **nicht** nur auf SVG setzen: 192er- und 512er-PNGs im Manifest behalten und `icon-maskable-512.png` deckend exportieren, mit dem Motiv innerhalb der zentralen Sicherheitszone. Nach Austausch der Icons `CACHE_VERSION` erhöhen.

---

## 8. Quellenkritische und redaktionelle Hinweise

Die Website ist eine quellenkritische Synthese des übergebenen Dossiers `andrea_gritti.md` (Stand 19. Dezember 2026) und seines Apparats mit 75 Nachweisen. Sie ergänzt keine erfundenen Zitate oder Szenen. Besonders heikle Stellen sind im Text kenntlich gemacht:

- **1453:** Andrea wurde am 17. April 1455 geboren; der Großonkel Battista verteidigte Konstantinopel. Battista war 1453 nicht Bailo; er wurde erst im April 1479 gewählt. Der Eintrag „Andreas Gritti“ in Verteidigerlisten wird quellenkritisch eingeordnet.
- **Konstantinopel:** Getreidekaufmann – informeller Vertreter nach 1492 – Informant – *orator* 1503. Kein förmliches Bailat für Andrea belegt.
- **„Teppiche“:** überliefertes Einzelwort ohne konkreten Briefwortlaut; der breiter belegte Kern ist die getarnte Berichterstattung und die Festnahme 1499.
- **Zahlen:** 2.400 Dukaten Lösegeld (1502) vs. rund 24.000 Dukaten geschätzte Geschäftsverluste.
- **Frieden 1502/1503:** Einigung Dezember 1502; 20. Mai 1503 mit dem Abschluss verbunden; Abreise 22. Mai; Bestätigung durch den Sultan in der anschließenden Gesandtschaft; *Relazione* vor dem Senat am 2. Dezember 1503.
- **Terraferma:** Rückeroberung Paduas im Juli 1509 (nicht 1510); Verteidigung Paduas 1513; französische Gefangenschaft nach Brescia 1512.
- **Dogat:** Wahl am 20. Mai 1523 (April-Angabe schwächer belegt); „fabianische“ Gleichgewichtspolitik ohne strikte Neutralität; 1537 erneuter Krieg mit dem Osmanischen Reich nach dem Angriff auf Korfu.
- **Recht:** *Correzioni Gritti* 1537 regeln die Zulassung der *avvocati*; keine vollständige Neukodifikation, keine umfassende Senatsreform belegt.
- **Kunst:** Sansovino, Tizian, Aretino, Willaert stehen in unterschiedlichen Beziehungen zu Gritti; „imperiale Größe“ ist eine Deutung des Programms, kein Beweis für Alleinentscheidung.
- **Stimmen:** Sanudos Lob (1513) und Priulis *doxe tyran* (1523) sind sekundär vermittelt und situationsgebunden; Bembos offizielle Geschichtsschreibung ist keine neutrale Instanz.
- **Alvise Gritti:** eigener Akteur, *Beyoğlu* bezieht sich auf ihn; Tod am 29. September 1534 in Medgyes (abweichend 1535). Kein verlängerter Arm Andreas.
- **Tod:** Ende Dezember 1538, 28. Dezember breiter belegt, 27. Dezember abweichend; Bestattung in San Francesco della Vigna; Nachfolger Pietro Lando. Die Aal-Anekdote ist ausdrücklich als ungesicherte spätere Überlieferung markiert.

Die Einordnung der 75 Nachweise in die Kategorien „Forschung“, „Quelle/Edition“, „Nachschlagewerk“ und „Überblick/populär“ beschreibt die Funktion im Apparat. Wikipedia-, Blog- und Reisebeiträge dienen nur als Überblick und tragen keine strittigen Aussagen allein. Mehrfachnummern können auf dieselbe Studie in verschiedenen Zugängen führen.

### Bildnachweis

**Tizian, *Doge Andrea Gritti*, um 1546/1550**, Öl auf Leinwand, National Gallery of Art, Washington, Samuel H. Kress Collection, 1961.9.45. Public Domain. Das Bildnis entstand nach Grittis Tod und ist kein Porträt nach dem Leben. Quelle: [National Gallery of Art](https://www.nga.gov/artworks/46144-doge-andrea-gritti) / [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Titian_-_Portrait_of_Doge_Andrea_Gritti_-_WGA22956.jpg). Die Bilddateien wurden für das Web verkleinert und als WebP/JPEG aufbereitet; das Motiv wurde nicht verändert.

### Schriften

Cormorant Garamond, Lora und Source Sans 3 stehen unter der **SIL Open Font License 1.1**. Die Lizenztexte liegen in `assets/fonts/OFL-*.txt`. Alle Schriften werden lokal ausgeliefert.

### Rechte an Texten und Code

Für die redaktionellen Texte und den eigenen Code wird in diesem Repository keine bestimmte Lizenz gesetzt. Das übergebene Dossier und die zitierten Werke Dritter bleiben davon unberührt. Wenn du die Website öffentlich betreibst, kannst du selbst eine passende Lizenz (z. B. CC BY 4.0 für die Texte) ergänzen; prüfe zuvor die Rechte an allen übernommenen Inhalten.

---

## 9. Barrierefreiheit, Datenschutz, Betrieb

- **Datenschutz:** keine Cookies, keine Tracker, keine externen Skripte, keine externen Schrift-CDNs. `localStorage` speichert ausschließlich die Designwahl (`gritti-theme`). Externe Links werden nur durch Klick aufgerufen.
- **Barrierefreiheit:** Skip-Link, semantische Überschriftenhierarchie, Tabellenüberschriften, sichtbare Fokuszustände, ausreichende Kontraste, `aria-live` für Filter- und Installationsstatus, echte `<dialog>`-Elemente mit Escape-Schließen, `prefers-reduced-motion` und eine Druckansicht. Formularfelder haben Labels; dekorative Grafiken sind `aria-hidden`.
- **Ohne JavaScript:** Die Kapitel, Fußnoten, Bildunterschrift und der installierbare Rahmen bleiben lesbar. Zeitleiste, Quellenliste, Filter und Installationsdialog benötigen JavaScript; ein Hinweis darauf erscheint oben.
- **Browser:** moderne Evergreen-Browser (Chrome/Edge/Firefox/Safari). Installations-Prompt nur in Chromium-Browsern; iOS wie beschrieben über Safari. Der Service Worker setzt HTTPS oder `localhost` voraus.
- **Hosting:** reine statische Dateien; keine Serverlogik, keine Datenbank, kein Build. GitHub Pages ist ausreichend.

---

## 10. Fehlerbehebung

| Problem | Ursache / Lösung |
|---|---|
| Kein „App installieren“-Dialog | Die Seite muss über HTTPS oder `localhost` laufen; Manifest, PNG-Icons und Service Worker müssen erreichbar sein. Der Button öffnet dann die Anleitung. Bei bereits installierter App oder im Standalone-Modus ist der Button deaktiviert. |
| Offline fehlt etwas | Beim ersten Besuch wurden nicht alle Dateien geladen/gecacht. Einmal online vollständig laden, unter DevTools → Application → Cache Storage prüfen, ob der aktuelle Cache alle `PRECACHE`-Einträge enthält. Danach offline neu laden. |
| Alte Version bleibt sichtbar | `CACHE_VERSION` in `sw.js` wurde nicht erhöht oder der GitHub-Pages-CDN liefert noch die alte `sw.js`. Nach dem Deploy warten, online neu laden; ggf. unter Application → Service Workers „Update“ auslösen. Der Update-Hinweis erscheint, wenn ein neuer Worker wartet. |
| Workflow startet nicht | Der Push muss auf `main` oder `master` erfolgen; alternativ unter Actions → Workflow → „Run workflow“. Der Workflow muss im Default-Branch unter `.github/workflows/deploy.yml` liegen. |
| Pages-Deployment schlägt fehl | Unter Settings → Pages muss die Source auf **GitHub Actions** stehen. Für die Umgebung `github-pages` müssen `pages: write` und `id-token: write` erlaubt sein. Bei privaten Repositories den Tarif prüfen. |
| Unterpfad / Repository umbenannt | Alle Pfade sind relativ; Manifest-`scope`, `start_url`, Icons und Service-Worker-Registrierung müssen im Unterordner automatisch passen. Keine Pfade auf `/` oder einen festen Repository-Namen ändern. |
| Icons werden nicht akzeptiert | Es müssen echte PNGs mit den angegebenen Pixelmaßen sein; das Manifest prüft die deklarierte Größe. Maskable-Icon deckend exportieren, Motiv in der Sicherheitszone halten. |
| iOS zeigt kein Offline-Verhalten | Zuerst in Safari installieren und die Seite einmal online vollständig laden, dann über das Home-Bildschirm-Icon starten. iOS kann Caches bei Speichermangel leeren. |
| Zeitleiste oder Quellen leer | JavaScript muss aktiviert sein; bei aktivem Filter/Suche ggf. „Suche und Filter zurücksetzen“ klicken. Nach Änderungen an `app.js` die Browser-Konsole auf Syntaxfehler prüfen. |

---

## 11. Lokale Prüfung – Kurzcheckliste

Der ausführliche [Prüfbericht](./docs/PRUEFBERICHT.md) dokumentiert Umgebung, Umfang und Ergebnisse. Kurzfassung (Edge 159, lokaler Server im Unterpfad `/Andrea%20Gritti/`, 19. Dezember 2026):

- [x] HTML wohlgeformt, alle internen Ankerziele vorhanden, alle lokalen Dateien auflösbar
- [x] `manifest.json` gültig; alle Icon-URLs relativ und im Scope; Icons als echte PNGs mit korrekten Maßen
- [x] Service-Worker-Scope im Unterpfad; Precache vollständig, keine externen Ressourcen
- [x] 70/70 automatisierte Browserprüfungen bestanden (Inhalt, Filter, Suche, Theme, Dialoge, Fokus, PWA-UI, iOS-Simulation, responsive 320–1440 px)
- [x] Offline-Reload der App-Shell, auch mit Query-String; keine Shell-Auslieferung für unbekannte tiefe Pfade
- [x] Kaltstart offline bei abgeschaltetem Server: 5/5 Prüfungen bestanden (inklusive eigener Offline-Seite für tiefe Pfade)
- [x] Service-Worker-Update: 13/13 Prüfungen bestanden (Banner, bestätigter Reload, alter Cache gelöscht, fremder Cache erhalten)
- [x] Zeitleisten- und Quellenfilter, Suche, Zähler, Reset und Leerzustände
- [x] Dark/Light-Mode inklusive Speicherung und Systempräferenz
- [x] Menü- und Installationsdialog per Tastatur bedienbar, Escape/Backdrop schließt
- [x] Installations-Button mit simuliertem `beforeinstallprompt` sowie iOS-Anleitung
- [x] Update-Hinweis mit bestätigtem Worker-Wechsel ohne Reload-Schleife
- [x] Responsive Layouts (320 px, 360 px, 390 px, 768 px, 1024 px, 1440 px), kein horizontaler Überlauf
- [x] Druckansicht: 45-seitiges PDF mit allen 19 Zeitleisten-Einträgen und 75 Nachweisen erzeugt; Bedienelemente ausgeblendet

**Noch offen:** Ein echter Installationstest auf Android-Chrome und iOS-Safari ist auf den jeweiligen Geräten bzw. nach dem Live-Deployment auf GitHub Pages zu wiederholen. Der GitHub-Actions-Lauf selbst wurde nicht gegen ein echtes Repository ausgeführt (der Workflow ist syntaktisch vollständig und verwendet die geprüften Action-Versionen). Headless-Tests ersetzen die Geräteprüfung nicht.

---

**Kurz gesagt:** Dateien in ein GitHub-Repository legen → Settings → Pages → Source „GitHub Actions“ → warten → URL öffnen → auf dem Smartphone installieren → offline lesen. Viel Freude mit dem Dossier.
