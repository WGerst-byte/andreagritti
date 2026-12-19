# Prüfbericht – Andrea-Gritti-Website & PWA

**Prüfdatum:** 19. Dezember 2026  
**Projektstand:** Cache-Version `andrea-gritti-2026-12-19.5`  
**Prüfumgebung:** Windows; Microsoft Edge 159.0.4402.72 (Headless, frisches Profil, DevTools-Protokoll/CDP); lokaler Python-HTTP-Server auf `127.0.0.1:8765`; Auslieferung bewusst im Unterpfad `http://127.0.0.1:8765/Andrea%20Gritti/` (Leerzeichen im Ordnernamen); Node.js 24.22.3 für das temporäre Testskript.

Die Website wurde nicht über `file://` und nicht auf `/` getestet, weil beides typische Unterpfad- und Service-Worker-Fehler verdecken würde. Die Testskripte und Screenshots lagen nur temporär vor und sind nicht Teil der Auslieferung; die wichtigsten Ansichten sind unter `docs/preview-*.webp` archiviert.

---

## 1. Statische Prüfung

**Ergebnis: 0 Fehler.**

Geprüft wurden `index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, `icon.svg`, Workflow und alle referenzierten lokalen Dateien:

- HTML mit lxml geparst; **106 eindeutige IDs**, keine Duplikate; **240 interne Anker** geprüft; alle Ziele vorhanden (die 75 Quellenziele werden zur Laufzeit aus `app.js` erzeugt und im Browsertest geprüft).
- Alle `href`-, `src`-, `srcset`- und CSS-`url()`-Verweise lokal vorhanden; keine root-absoluten Asset-Pfade, kein CSS-Import, keine externen Laufzeitressourcen.
- `manifest.json` per JSON-Parser gültig; `id`, `start_url`, `scope` lösen relativ zur Manifest-URL alle unter `https://user.github.io/repo/` auf; alle Icons und Shortcut-URLs innerhalb des Scopes.
- Icons per echter Signatur/Pixelmaß geprüft: `icon-192.png` 192 × 192, `icon-512.png` 512 × 512, `icon-maskable-512.png` 512 × 512, `apple-touch-icon.png` 180 × 180, `favicon-32.png` 32 × 32; alle RGB/deckend.
- Service Worker: Scope und Precache vollständig; **23 Einträge**, alle lokal vorhanden und im Unterpfad auflösbar.
- Datenbestand: **19 Zeitleisten-Einträge** in fünf Kategorien (Konstantinopel 7, Terraferma 4, Dogat 3, Recht & Kunst 2, Familie 3); **75 eindeutige Quellen**; Typverteilung 36 Forschung, 9 Quelle/Edition, 16 Nachschlagewerk, 14 Überblick/populär.
- Pflichtinhalte automatisiert im DOM gesucht und gefunden (u. a. 17. April 1455, 29. Mai 1453, Battista, Yedikule, 2.400 / 24.000 Dukaten, 2. Dezember 1503, Juli 1509, 1513, 20. Mai 1523, April-Abweichung, *Correzioni Gritti*, *Conservatori alle Leggi*, Sansovino, Willaert, Brief XX, *doxe tyran*, Bembo, Alvise, 29. September 1534, Medgyes, *Beyoğlu*, 28./27. Dezember, Pietro Lando, Aale, 75 Nachweise, iOS-Kurzweg).

---

## 2. Browser-E2E: 70/70 bestanden

Hauptlauf mit Edge 159 auf dem finalen Stand `2026-12-19.5`, Auslieferung im Unterpfad. Geprüfte Bereiche:

| Bereich | Geprüfte Punkte | Ergebnis |
|---|---|---|
| Grundzustand | Titel, H1, 19 Zeitleisten-Einträge, 75 Quellen, keine kaputten Bilder, drei lokale Schriften geladen, kein horizontaler Überlauf, Desktop-Navigation | 10/10 |
| Manifest & PWA | `Page.getAppManifest` ohne Fehler und mit korrekter URL; `Page.getInstallabilityErrors` leer | 3/3 |
| Service Worker | Scope `/Andrea%20Gritti/`, Registrierung aktiv, Seite kontrolliert, eigener Cache `.5`, 23 Einträge, alle im Unterpfad, keine Konsolen-/Netzwerkfehler | 7/7 |
| Zeitleiste | Filter „Terraferma“ → 4; Suche „Padua“ → 2; Reset → 19; Suche „1537“ → 2; Leerzustand; Leerzustand-Reset | 8/8 |
| Quellen | Zähler 75/36/9/16/14; Filter Forschung → 36; „Finlay“ → 1; „Damiani“ → 2 (Duplikate 45/63); Leerzustand; Reset; Sprung zu `#ref-8` | 7/7 |
| Theme | Wechsel, aria-label/theme-color, Persistenz nach Reload, kein Überlauf im Dark-Mode, Rückwechsel | 5/5 |
| Offline (Emulation) | App-Shell nach Reload vollständig (19/75, Bilder, Schriften), SW-Kontrolle, Query-Strings `?utm_source=test` und `index.html?x=1`, Rückkehr online | 6/6 |
| Mobile (390 px) | kein Überlauf, Bottom-Nav sichtbar, Desktop-Nav aus, Menü-Button, kompaktes Installationsicon, Inhalt vollständig, aktiver „Chronik“-Zustand, Öffnen per Dialog mit Fokus, Escape schließt und gibt Fokus zurück, Menülink springt zu `#dogat` | 9/9 |
| Responsive | kein horizontaler Überlauf bei 320, 360, 768, 1024 und 1440 px | 5/5 |
| Installationsbutton | simuliertes `beforeinstallprompt` wird abgefangen; UI-Hinweis; `prompt()` aus Klick; beide Buttons nach Annahme deaktiviert mit „App installiert“ | 3/3 |
| iOS-Simulation | Hinweis mit Safari/Home-Bildschirm; Button öffnet Anleitung; Text enthält Teilen → Zum Home-Bildschirm → Hinzufügen; Fokus auf iOS-Anleitung; kein Überlauf; Schließen mit Fokus-Rückgabe; keine unerwarteten Fehler | 7/7 |

**Summe der ausgewiesenen Prüfungen:** 10 + 3 + 7 + 8 + 7 + 5 + 6 + 9 + 5 + 3 + 7 = **70 bestanden, 0 fehlgeschlagen**.

Zusätzlich visuell geprüft (Screenshots): Desktop-Hero, Auftakt, Mythencheck, Rollenübersicht, Terraferma, Dogat, Kunst, Stimmen, Alvise, Tod/Aale, Bilanz, Zeitleiste, Quellen, App-Bereich; mobil: Hero, Auftakt, Mythencheck, gestapelte Rollenkarten, Zeitleiste, Quellenliste, Menü, Installationsdialog; Dark Mode; Update-Banner. Die Rollentabelle wurde nach einem ersten Screenshot-Durchlauf auf schmalen Displays auf gestapelte Karten umgestellt und anschließend erneut geprüft.

---

## 3. Kaltstart offline: 5/5 bestanden

Ablauf: Nach dem E2E-Lauf wurde der HTTP-Server beendet, Edge beendet und **mit demselben Profil neu gestartet**. Die Seite wurde bei laufendem Ausfall neu geöffnet.

| Prüfung | Ergebnis |
|---|---|
| Server ist nachweislich aus | bestanden |
| App-Shell lädt aus dem Service-Worker-Cache: H1, 19 Einträge, 75 Quellen, Bilder, drei Schriften, CSS, kein Überlauf | bestanden |
| SW aktiv (`activated`), Controller vorhanden, Cache `andrea-gritti-2026-12-19.5`, 23 Einträge, Scope korrekt | bestanden |
| `?utm_source=cold-test` liefert die vollständige App-Shell | bestanden |
| Tiefer, unbekannter Pfad liefert die eigenständige Offline-Seite („Diese Seite ist gerade nicht im Cache.“) mit Link zur Startseite – keine kaputte Shell, keine 404-Datei des Servers | bestanden |

Ein früherer Offline-Test hatte für den tiefen Pfad noch die Server-404 gezeigt. Ursache war die Testumgebung: Die CDP-Netzwerkemulation griff bei einer neuen Top-Level-Navigation nicht, der Server war weiterhin erreichbar. Mit tatsächlich abgeschaltetem Server und Browser-Neustart verhält sich der Service Worker wie vorgesehen.

---

## 4. Update-Flow: 13/13 bestanden

Der Test wurde mit der Ausgangsversion `.4` und einer Testversion `.5-test` durchgeführt; danach wurden `index.html` und `sw.js` **bytegenau** aus dem Backup wiederhergestellt (Hash-Vergleich bestanden). Die Update-Logik ist mit der finalen `.5` identisch; finaler E2E- und Kaltstart-Lauf erfolgten auf `.5`.

| Prüfung | Ergebnis |
|---|---|
| Ausgangszustand: `.4` aktiv, kein Testmarker, kein wartender Worker, Banner verborgen | bestanden |
| Fremder Cache `fremder-cache-test` auf derselben Origin angelegt | bestanden |
| Nach Auslieferung von neuem `index.html` + neuer `sw.js`: `registration.update()` führt zu wartendem Worker (`installed`) | bestanden |
| Update-Banner erscheint, Seite wird **nicht** automatisch neu geladen; alte Seite und alter Cache bleiben aktiv | bestanden |
| Neuer Cache `.5-test` wird parallel angelegt | bestanden |
| Klick auf „Jetzt aktualisieren“: neuer Worker übernimmt, Seite wird **einmal** neu geladen (1 Load-Event) | bestanden |
| Neue Inhalte (Testmarker, H1, 19 Zeitleisten-Einträge, 75 Quellen) sichtbar, neuer Worker kontrolliert, kein wartender Worker, Banner aus | bestanden |
| Alter App-Cache `.4` gelöscht; neuer Cache enthält alle 23 Einträge; fremder Cache bleibt erhalten; keine Reload-Schleife | bestanden |
| Originaldateien exakt wiederhergestellt (SHA-256) | bestanden |

---

## 5. Druckansicht

Mit Edge im Print-Medienmodus bei A4-Seitengröße geprüft. Ergebnis: **45-seitiges PDF** (ca. 5,1 MB, temporär), das die vollständige Biografie, alle 19 Zeitleisten-Einträge und alle 75 Nachweise enthält.

- Header, Bottom-Nav, Installationsbereich, Such-/Filterleisten und Footer-Navigation ausgeblendet.
- Hero, Kapitel, Karten und Nachweise auf Weiß mit dunklem Text; Überschriften nicht am Seitenende isoliert; Karten und Nachweise `break-inside: avoid`.
- Zeitleiste (19 Einträge) und Quellenliste (75 Einträge) im Ausdruck sichtbar; Textauszug des PDFs enthielt „Treccani“ und „Agnadello“.
- Kein horizontaler Überlauf im Print-Medium.

---

## 6. Grenzen und offene Geräteprüfungen

Headless-Tests ersetzen keine echten Geräte. **Nicht abschließend geprüft** wurden:

- echter nativer Installationsdialog in Edge/Chrome (der `beforeinstallprompt`-Pfad wurde per synthetischem Event inklusive `prompt()`/`userChoice` getestet; `Page.getInstallabilityErrors` meldete keine Fehler);
- Android-Chrome und iOS-Safari auf physischen Geräten (inklusive Home-Screen-Icon, Standalone-Statusleiste, Safe Areas und iOS-Speicherverwaltung);
- ein tatsächlicher GitHub-Actions-Lauf gegen ein Live-Repository sowie die CDN-Auslieferung von GitHub Pages (Workflow, Permissions und Action-Versionen wurden statisch geprüft; die Versionen wurden am 19.12.2026 über die GitHub-Release-API verifiziert);
- ein vollständiger Screenreader- oder Kontrast-Audit mit spezialisierten Werkzeugen; Fokusführung, Dialoge, semantische Struktur und `aria-live` wurden im Browser funktional geprüft.

Vor einem öffentlichen Release empfiehlt sich daher: Repository anlegen, Workflow laufen lassen, die Live-URL auf HTTPS und korrekte MIME-Typen prüfen und die Installation auf einem Android- und einem iOS-Gerät testen.

---

## 7. Reproduzierbare Kernprüfungen nach dem Deployment

1. `https://<name>.github.io/<repo>/` in einem frischen Browserprofil öffnen.
2. DevTools → Application: Manifest fehlerfrei, Service Worker aktiv, Scope `/repo/`, Cache `andrea-gritti-2026-12-19.5`, 23 Einträge.
3. In der Zeitleiste „Terraferma“ filtern (4 Treffer), „Padua“ suchen (2 Treffer), zurücksetzen; Quellen „Forschung“ filtern (36), „Finlay“ suchen (1), zurücksetzen.
4. Einmal online vollständig laden; danach Network → Offline; Startseite, Query-URL und einen unbekannten Pfad testen.
5. Dark/Light-Mode umschalten und neu laden; Menü per Tastatur bedienen.
6. Installation auf Android-Chrome und iOS-Safari wie in der README beschrieben durchführen.
7. Für ein Update `CACHE_VERSION` erhöhen, deployen, online neu laden, Banner bestätigen und Cache-Bereinigung prüfen.
