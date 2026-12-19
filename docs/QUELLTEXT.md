# Vollständige Dateiausgabe – Andrea Gritti (Website & PWA)

Stand: 19. Dezember 2026 · Version 1.0.0 · Cache `andrea-gritti-2026-12-19.5`

Dieses Dokument enthält die **acht angeforderten Textdateien vollständig und ungekürzt** – ohne Platzhalter und ohne Auslassungen. Es ist die Kopiervorlage; die ausführbaren Dateien liegen zusätzlich direkt im Projekt bzw. im Release-Archiv.

**Zusätzlich zum Betrieb nötig:** die im Manifest und in der Website referenzierten Binärassets:

- `assets/images/gritti-tizian-640.webp`, `gritti-tizian-900.webp`, `gritti-tizian-640.jpg`, `gritti-tizian-900.jpg`
- `assets/fonts/cormorant-garamond.woff2`, `cormorant-garamond-italic.woff2`, `lora.woff2`, `lora-italic.woff2`, `source-sans-3.woff2` sowie `OFL-Cormorant-Garamond.txt`, `OFL-Lora.txt`, `OFL-Source-Sans-3.txt`
- `icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`; `icons/icon-square.svg` als vollflächige Exportvorlage
- `.nojekyll` (leere Datei), `docs/preview-*.webp`, `docs/PRUEFBERICHT.md`, `docs/QUELLTEXT.md`

**Wichtig für GitHub Pages:** Die Ordnerstruktur (`.github/workflows/`, `assets/`, `icons/`) muss erhalten bleiben. Für die Web-Oberfläche den Workflow ggf. separat unter `.github/workflows/deploy.yml` anlegen; alle Schritte stehen in der README.

---

## 1. `index.html`

*Die vollständige Website (Inhalt, Struktur, Dialoge, SVG-Sprite).*

`````html
<!doctype html>
<html lang="de" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Andrea Gritti (1455–1538) – Kaufmann, Diplomat, Doge von Venedig</title>
  <meta name="description" content="Quellenkritische Biografie über Andrea Gritti (1455–1538): Getreidekaufmann in Konstantinopel, Verteidiger Paduas und Doge von Venedig. Mit filterbarer Zeitleiste, Quellenapparat und PWA-Funktionen.">
  <meta name="theme-color" content="#7A1C1C" id="meta-theme-color">
  <meta name="color-scheme" content="light dark">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="Andrea Gritti">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="de_DE">
  <meta property="og:title" content="Andrea Gritti (1455–1538) – Kaufmann, Diplomat, Doge">
  <meta property="og:description" content="Wer war Andrea Gritti wirklich? Eine quellenkritische Biografie zwischen Konstantinopel, Padua und dem Dogenpalast.">
  <link rel="manifest" href="./manifest.json">
  <link rel="icon" href="./icon.svg" type="image/svg+xml">
  <link rel="icon" href="./icons/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" sizes="180x180">
  <link rel="preload" href="./assets/fonts/cormorant-garamond.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="./assets/fonts/lora.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="./styles.css">
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('gritti-theme');
        var dark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        document.documentElement.classList.add('js');
        var meta = document.getElementById('meta-theme-color');
        if (meta) meta.setAttribute('content', dark ? '#171311' : '#7A1C1C');
      } catch (error) {
        document.documentElement.dataset.theme = 'light';
      }
    })();
  </script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Andrea Gritti",
    "birthDate": "1455-04-17",
    "birthPlace": { "@type": "Place", "name": "Bardolino" },
    "deathDate": "1538-12-28",
    "deathPlace": { "@type": "Place", "name": "Venedig" },
    "jobTitle": "Doge von Venedig (1523–1538)",
    "description": "Venezianischer Getreidekaufmann in Konstantinopel, später provveditore generale, Prokurator von San Marco und Doge von Venedig. Die Biografie unterscheidet belegte Ämter von informellen Rollen und späterer Legendenbildung."
  }
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Zum Inhalt springen</a>

  <svg class="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"/></symbol>
    <symbol id="i-install" viewBox="0 0 24 24"><path d="M12 3v11M8 10.5l4 4 4-4M5 16.5v3.1h14v-3.1"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m4.5 12.5 5 5L19.5 6.8"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></symbol>
    <symbol id="i-arrow-up" viewBox="0 0 24 24"><path d="M12 20V5M6 11l6-6 6 6"/></symbol>
    <symbol id="i-external" viewBox="0 0 24 24"><path d="M13 4h7v7M20 4l-9 9M10 5H5.5A1.5 1.5 0 0 0 4 6.5v12A1.5 1.5 0 0 0 5.5 20h12a1.5 1.5 0 0 0 1.5-1.5V14"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5M5.5 9.5V21h13V9.5M9.5 21v-6h5v6"/></symbol>
    <symbol id="i-book" viewBox="0 0 24 24"><path d="M12 6.5C9.8 4.8 6.7 4.3 3.5 4.7v14c3.2-.4 6.3.1 8.5 1.8 2.2-1.7 5.3-2.2 8.5-1.8v-14c-3.2-.4-6.3.1-8.5 1.8ZM12 6.5v14"/></symbol>
    <symbol id="i-crown" viewBox="0 0 24 24"><path d="m3 8 4.5 3L12 5l4.5 6L21 8l-2 11H5L3 8Z"/><path d="M5 16h14"/></symbol>
    <symbol id="i-history" viewBox="0 0 24 24"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3 4v4h4M12 7.5V12l3 2"/></symbol>
    <symbol id="i-archive" viewBox="0 0 24 24"><path d="M4 7h16v14H4zM3 3h18v4H3zM9 11h6M9 15h6"/></symbol>
    <symbol id="i-share" viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v9h14v-9h-2"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10 5h4M11 18.5h2"/></symbol>
    <symbol id="i-desktop" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.7v.2"/></symbol>
  </svg>

  <header class="site-header" id="site-header">
    <div class="header-inner shell">
      <a class="brand" href="#start" aria-label="Andrea Gritti – zum Seitenanfang">
        <img class="brand__mark" src="./icon.svg" alt="" width="42" height="42">
        <span class="brand__text">
          <span class="brand__name">Andrea Gritti</span>
          <span class="brand__sub">Venedig · 1455–1538</span>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="Hauptnavigation">
        <a href="#leben">Leben</a>
        <a href="#konstantinopel">Konstantinopel</a>
        <a href="#dogat">Dogat</a>
        <a href="#kunst">Kunst</a>
        <a href="#stimmen">Stimmen</a>
        <a href="#chronologie">Chronik</a>
        <a href="#quellen">Quellen</a>
      </nav>

      <div class="header-tools">
        <button class="icon-button menu-toggle" id="menu-button" type="button" aria-haspopup="dialog" aria-controls="menu-dialog" aria-expanded="false">
          <svg class="icon" aria-hidden="true"><use href="#i-menu"/></svg>
          <span class="menu-toggle__label">Menü</span>
          <span class="sr-only">Navigation öffnen</span>
        </button>
        <button class="icon-button" id="theme-toggle" type="button" aria-label="Dunkles Design einschalten">
          <svg class="icon icon-sun" aria-hidden="true"><use href="#i-sun"/></svg>
          <svg class="icon icon-moon" aria-hidden="true"><use href="#i-moon"/></svg>
        </button>
        <button class="install-button js-install" id="install-header" type="button" aria-label="App installieren">
          <svg class="icon" aria-hidden="true"><use href="#i-install"/></svg>
          <span data-install-label>App installieren</span>
        </button>
      </div>
    </div>
    <div class="reading-progress" aria-hidden="true"><span id="reading-progress-bar"></span></div>
  </header>
  <div class="sr-only" id="theme-status" role="status" aria-live="polite"></div>

  <main id="main">
    <noscript>
      <div class="noscript-note shell">
        <strong>Hinweis:</strong> Die Biografie ist vollständig lesbar. Für die interaktive Zeitleiste, die Quellenfilter und die Installation als App wird JavaScript benötigt.
      </div>
    </noscript>

    <section class="hero" id="start" aria-labelledby="hero-title">
      <div class="hero__backdrop" aria-hidden="true"></div>
      <div class="shell hero__grid">
        <div class="hero__head">
          <p class="hero__eyebrow">Quellenkritische Biografie <span aria-hidden="true">·</span> Venedig 1455–1538</p>
          <h1 id="hero-title"><span class="hero__first">Andrea</span> <span class="hero__last">Gritti</span></h1>
          <p class="hero__roles"><span>Kaufmann in Konstantinopel.</span> <span>Verteidiger Paduas.</span> <span>Doge von Venedig.</span></p>
        </div>

        <div class="hero__copy">
          <p class="hero__lead">Er erlebte den Fall Konstantinopels nicht. Er wurde nicht als <em>Bailo</em> nach Konstantinopel entsandt. Und er schuf kein völlig neues Venedig. Gerade diese Unterscheidungen zeigen, wie Andrea Gritti aus kaufmännischem Zugang, diplomatischer Erfahrung und militärischer Beharrlichkeit zu einem der bestimmenden Dogen der Republik wurde.</p>
          <div class="hero__actions">
            <a class="button button--gold" href="#ueberblick">
              Die Biografie lesen
              <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>
            </a>
            <a class="button button--ghost-light" href="#chronologie">
              <svg class="icon" aria-hidden="true"><use href="#i-history"/></svg>
              Zur Zeitleiste
            </a>
          </div>
        </div>

        <figure class="hero__visual">
          <div class="hero__halo" aria-hidden="true"></div>
          <div class="hero__frame">
            <div class="hero__portrait">
              <picture>
                <source type="image/webp" srcset="./assets/images/gritti-tizian-640.webp 640w, ./assets/images/gritti-tizian-900.webp 900w" sizes="(min-width: 1180px) 410px, (min-width: 720px) 36vw, 86vw">
                <img src="./assets/images/gritti-tizian-900.jpg" srcset="./assets/images/gritti-tizian-640.jpg 640w, ./assets/images/gritti-tizian-900.jpg 900w" sizes="(min-width: 1180px) 410px, (min-width: 720px) 36vw, 86vw" width="900" height="1166" alt="Tizians Porträt des Dogen Andrea Gritti: ein älterer Mann mit weißem Bart, in gold-roter Dogenrobe und goldener Corno ducale." fetchpriority="high" decoding="async">
              </picture>
            </div>
          </div>
          <figcaption id="bildnis-caption">
            <span class="hero__caption-name">Tizian, <cite>Doge Andrea Gritti</cite>, um 1546/1550</span>
            <span class="hero__caption-meta">National Gallery of Art, Washington · Das Bildnis entstand nach Grittis Tod und ist kein Porträt nach dem Leben. <a href="https://www.nga.gov/artworks/46144-doge-andrea-gritti" target="_blank" rel="noopener noreferrer">Bildnachweis <svg class="icon icon--tiny" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></span>
          </figcaption>
        </figure>

        <dl class="hero__facts" aria-label="Stationen auf einen Blick">
          <div>
            <dt>17. April 1455</dt>
            <dd>Geburt in Bardolino</dd>
          </div>
          <div>
            <dt>20. Mai 1523</dt>
            <dd>Wahl zum Dogen</dd>
          </div>
          <div>
            <dt>28. Dezember 1538</dt>
            <dd>Tod in Venedig <span class="fact-note">27. Dezember abweichend</span></dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section section--paper overview" id="ueberblick" aria-labelledby="ueberblick-title">
      <div class="shell">
        <div class="overview__top">
          <div class="overview__intro">
            <p class="kicker"><span class="kicker__no">Auftakt</span> Quellenkritik statt Legende</p>
            <h2 id="ueberblick-title" class="display">Der Mann, der 1453 <em>nicht</em> in Konstantinopel war.</h2>
            <p class="lead">Andrea Gritti wurde am 17. April 1455 in Bardolino geboren – fast zwei Jahre nach dem Fall Konstantinopels. Die Erzählung, er habe die Stadt verteidigt, verwechselt ihn mit seinem Großonkel Battista Gritti.</p>
            <p>Die Verwechslung ist mehr als ein Datumsfehler. Sie zeigt, wie eng in Grittis Leben Kaufmannsalltag, diplomatische Information und militärische Verantwortung ineinandergriffen – und wie leicht daraus ein einziger großer Mythos wird. Diese Biografie folgt stattdessen den belegten Rollen, den unterschiedlichen Quellen und den offenen Fragen.</p>
            <div class="btn-row">
              <a class="text-link" href="#leben">Mit Kapitel 01 beginnen <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
              <span class="meta-note">Lesezeit ca. 20 Minuten · 6 Kapitel · 19 Zeitleisten-Einträge</span>
            </div>
          </div>

          <div class="corrections" aria-label="Drei Klarstellungen">
            <article class="correction">
              <span class="correction__year">1453</span>
              <div>
                <h3>Battista, nicht Andrea</h3>
                <p>Der Großonkel verteidigte Konstantinopel. Andrea wurde erst 1455 geboren.</p>
              </div>
              <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-2" aria-label="Nachweis 2">2</a></span>
            </article>
            <article class="correction">
              <span class="correction__year">1492</span>
              <div>
                <h3>Vertreter ohne Titel</h3>
                <p>Nach Marcellos Ausweisung übernahm Gritti Aufgaben des vakanten Bailats – eine Ernennung ist nicht belegt.</p>
              </div>
              <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-3" aria-label="Nachweis 3">3</a></span>
            </article>
            <article class="correction">
              <span class="correction__year">1503</span>
              <div>
                <h3>Orator mit Mandat</h3>
                <p>Erst die Friedensmission erhielt einen förmlichen Auftrag. Am 2. Dezember 1503 berichtete er vor dem Senat.</p>
              </div>
              <span class="refs"><a class="ref" href="#ref-25" aria-label="Nachweis 25">25</a><a class="ref" href="#ref-24" aria-label="Nachweis 24">24</a></span>
            </article>
          </div>
        </div>

        <div class="chapters" id="kapitel">
          <div class="section-head section-head--compact">
            <p class="kicker"><span class="kicker__no">Inhalt</span> Der Weg durch das Dossier</p>
            <h2 class="display display--small">Sechs Kapitel, viele Perspektiven.</h2>
          </div>
          <div class="chapter-grid">
            <a class="chapter-card" href="#leben">
              <span class="chapter-card__no">01</span>
              <span class="chapter-card__meta">1455–1476</span>
              <h3>Herkunft und 1453-Mythos</h3>
              <p>Bardolino, Venedig, Pera – und der richtige Gritti vor Konstantinopel.</p>
              <span class="chapter-card__go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
            </a>
            <a class="chapter-card" href="#konstantinopel">
              <span class="chapter-card__no">02</span>
              <span class="chapter-card__meta">1476–1503</span>
              <h3>Kaufmann, Vertreter, <em>orator</em></h3>
              <p>Was Gritti in Konstantinopel war – und welcher Titel ihm nicht zusteht.</p>
              <span class="chapter-card__go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
            </a>
            <a class="chapter-card" href="#terraferma">
              <span class="chapter-card__no">03</span>
              <span class="chapter-card__meta">1508–1513</span>
              <h3>Terraferma</h3>
              <p>Cambrai, Padua 1509, Brescia 1512 und die Verteidigung von 1513.</p>
              <span class="chapter-card__go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
            </a>
            <a class="chapter-card" href="#dogat">
              <span class="chapter-card__no">04</span>
              <span class="chapter-card__meta">1523–1538</span>
              <h3>Dogat und Reformen</h3>
              <p>Die Wahl 1523, vorsichtige Balance und die <em>Correzioni Gritti</em>.</p>
              <span class="chapter-card__go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
            </a>
            <a class="chapter-card" href="#kunst">
              <span class="chapter-card__no">05</span>
              <span class="chapter-card__meta">Kunst und Stadt</span>
              <h3><em>Renovatio urbis</em></h3>
              <p>Sansovino, San Marco und die Bühne der Republik.</p>
              <span class="chapter-card__go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
            </a>
            <a class="chapter-card" href="#stimmen">
              <span class="chapter-card__no">06</span>
              <span class="chapter-card__meta">Zeitgenossen</span>
              <h3>Stimmen und Familie</h3>
              <p>Lob, Tyrannenvorwurf, Bembo – und der eigene Sohn.</p>
              <span class="chapter-card__go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>
            </a>
          </div>
          <div class="overview__more">
            <a class="pill-link" href="#chronologie"><svg class="icon" aria-hidden="true"><use href="#i-history"/></svg> Filterbare Zeitleiste</a>
            <a class="pill-link" href="#quellen"><svg class="icon" aria-hidden="true"><use href="#i-archive"/></svg> 75 Nachweise mit Quellenfilter</a>
            <a class="pill-link" href="#app"><svg class="icon" aria-hidden="true"><use href="#i-install"/></svg> Als App offline lesen</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--paper" id="leben" aria-labelledby="leben-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker"><span class="kicker__no">01</span> Herkunft und Aufbruch</p>
          <h2 id="leben-title" class="display">Vom Patrizierhaus an den <em>Bosporus</em>.</h2>
          <p class="lead">Andrea Gritti entstammte einer venezianischen Patrizierfamilie. Sein Weg in die Politik begann nicht mit einem Amt, sondern mit einer Ausbildung, einer Heirat und einem Ortswechsel.</p>
        </header>

        <div class="prose-grid">
          <div class="prose prose--wide">
            <p class="dropcap">Geboren wurde Andrea Gritti am 17. April 1455 in Bardolino am Gardasee, als Sohn des Francesco di Triadano Gritti und der Vienna di Paolo Zane. Nach dem frühen Tod des Vaters wuchs er bei seinem Großvater väterlicherseits, Triadano Gritti, in Venedig auf. Ein Teil seiner Ausbildung führte ihn nach Padua; mit dem Großvater reiste er auf diplomatischen Missionen nach England, Frankreich und Spanien. Diese Reisen belegen frühe Vertrautheit mit Gesandtschaften – nicht aber ein eigenes diplomatisches Amt. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a></span></p>
            <p>1476 heiratete er Benedetta di Luca Vendramin. Sie starb im selben Jahr bei der Geburt des gemeinsamen Sohnes Francesco. Danach ging Gritti nach Konstantinopel und baute sich eine kaufmännische Existenz auf. Wie lange er dort blieb, wird unterschiedlich angegeben: Die biografischen Darstellungen sprechen meist von ungefähr zwei Jahrzehnten, familienhistorische Studien von etwa fünfundzwanzig Jahren. Sicherer als eine exakte Zahl ist die Abfolge der belegten Stationen. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-18" aria-label="Nachweis 18">18</a><a class="ref" href="#ref-19" aria-label="Nachweis 19">19</a></span></p>

            <aside class="pull-note">
              <span class="pull-note__mark" aria-hidden="true">„</span>
              <p>Nicht der Name in einer Liste entscheidet, sondern die Frage, welcher Gritti wann wo sein konnte.</p>
              <cite>Leitsatz dieses Kapitels</cite>
            </aside>
          </div>

          <aside class="side-facts" aria-labelledby="leben-facts-title">
            <p class="side-facts__title" id="leben-facts-title">Auf einen Blick</p>
            <dl>
              <div><dt>Geboren</dt><dd>17. April 1455, Bardolino</dd></div>
              <div><dt>Eltern</dt><dd>Francesco di Triadano Gritti · Vienna di Paolo Zane</dd></div>
              <div><dt>Aufgewachsen bei</dt><dd>Großvater Triadano Gritti, Venedig</dd></div>
              <div><dt>Ehe</dt><dd>1476: Benedetta di Luca Vendramin</dd></div>
              <div><dt>Sohn</dt><dd>Francesco, geboren 1476</dd></div>
            </dl>
            <p class="side-facts__source">Belege: <a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-2" aria-label="Nachweis 2">2</a><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a></p>
          </aside>
        </div>

        <article class="myth-panel surface-dark" id="mythos-1453" aria-labelledby="mythos-title">
          <div class="myth-panel__head">
            <div>
              <p class="kicker kicker--gold"><span class="kicker__no">Mythencheck</span> Konstantinopel, 29. Mai 1453</p>
              <h3 id="mythos-title" class="display display--medium">Der richtige Gritti – nur nicht <em>Andrea</em>.</h3>
            </div>
            <p class="stamp">Nicht Andrea</p>
          </div>
          <p class="myth-panel__lead">Am 29. Mai 1453 fiel Konstantinopel an die Osmanen. Andrea Gritti war zu diesem Zeitpunkt noch nicht geboren. Sein Großonkel Battista Gritti befand sich dagegen in der Stadt – und verteidigte sie mit.</p>

          <div class="myth-compare">
            <section class="myth-card myth-card--legend" aria-labelledby="legende-title">
              <p class="myth-card__label" id="legende-title">Was oft erzählt wird</p>
              <p>Andrea Gritti habe Konstantinopel 1453 verteidigt und sei dort in osmanische Gefangenschaft geraten.</p>
            </section>
            <section class="myth-card myth-card--record" aria-labelledby="befund-title">
              <p class="myth-card__label" id="befund-title">Was sich belegen lässt</p>
              <ul>
                <li><strong>Andrea</strong> wurde am 17. April 1455 geboren – nach dem Fall der Stadt.</li>
                <li><strong>Battista</strong>, Andreas Großonkel, befand sich im Frühjahr 1453 in Konstantinopel. Sein Schiff war von der osmanischen Blockade festgesetzt; er beteiligte sich an der Verteidigung.</li>
                <li>Nach Niccolò Barbaros zeitgenössischem Bericht – vermittelt über die Biografie – gehörte Battista dem Rat des amtierenden <em>Bailo</em> Girolamo Minotto an. Minotto wurde nach der Einnahme getötet; Battista geriet in Gefangenschaft und kam gegen Lösegeld frei.</li>
              </ul>
            </section>
          </div>

          <div class="myth-panel__foot">
            <div>
              <p class="myth-detail"><strong>Battista war 1453 nicht <em>Bailo</em>.</strong> Erst im April 1479 wählte ihn der Senat in dieses Amt; er trat es im Herbst an. Als erster förmlicher ständiger <em>Bailo</em> nach der Eroberung wird Bartolomeo Marcello genannt. Nach dem Fall nahm Battista venezianische Interessen wahr und wird in der Überlieferung auch als <em>vicebailo</em> bezeichnet.</p>
              <p class="myth-detail">Seine genaue Aufgabe 1453 ist weniger eindeutig als seine Anwesenheit: Die Überlieferung verbindet ihn mit der Verteidigung eines Tores beziehungsweise des Blachernenpalasts, andere Angaben mit dem Hafen. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-2" aria-label="Nachweis 2">2</a><a class="ref" href="#ref-9" aria-label="Nachweis 9">9</a><a class="ref" href="#ref-10" aria-label="Nachweis 10">10</a><a class="ref" href="#ref-11" aria-label="Nachweis 11">11</a><a class="ref" href="#ref-12" aria-label="Nachweis 12">12</a></span></p>
            </div>
            <details class="source-details">
              <summary>
                <span>Warum steht „Andreas Gritti“ dann in Verteidigerlisten?</span>
                <svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg>
              </summary>
              <div class="source-details__body">
                <p>Der Name <em>Andreas Gritti</em> erscheint in einer Überlieferung zu den Verteidigern Konstantinopels. Solche Listen sind jedoch nicht durchweg unabhängige Augenzeugenberichte. Für Überlieferungen wie das <cite>Chronicon Maius</cite> weist die Forschung auf spätere Bearbeitung und Abhängigkeit von älteren Berichten hin. Der Namenseintrag reicht deshalb nicht aus, um den 1455 geborenen Andrea mit einem Verteidiger zu identifizieren. Ob der abweichende Name auf einer Verwechslung, einer Bearbeitung oder einer anderen Identifizierung beruht, lässt sich daraus nicht entscheiden.</p>
                <p>Für Battista verbinden sich dagegen ein zeitgenössisches Zeugnis und eine biografisch nachvollziehbare Abfolge von Anwesenheit, Gefangenschaft und späteren Ämtern. <span class="refs"><a class="ref" href="#ref-13" aria-label="Nachweis 13">13</a><a class="ref" href="#ref-14" aria-label="Nachweis 14">14</a><a class="ref" href="#ref-15" aria-label="Nachweis 15">15</a></span></p>
              </div>
            </details>
          </div>
        </article>
      </div>
    </section>

    <section class="section section--sand" id="konstantinopel" aria-labelledby="konstantinopel-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker"><span class="kicker__no">02</span> Konstantinopel · 1476–1503</p>
          <h2 id="konstantinopel-title" class="display">Die Macht des <em>Zugangs</em>.</h2>
          <p class="lead">In Pera war Gritti kein Gesandter, sondern Getreidekaufmann. Gerade dieser Beruf verschaffte ihm Zugang zu Menschen, Informationen und Mitteln, die für Venedig politisch wertvoll wurden.</p>
        </header>

        <div class="prose-grid prose-grid--plain">
          <div class="prose prose--wide">
            <p>Der Getreidehandel war sein wichtigstes Geschäft; unter anderem arbeitete er mit dem Genuesen Pantaleo Coresi zusammen. Die Darstellungen verorten seinen Haushalt in Pera und seine führende Stellung unter den Venezianern im Umfeld Galatas. In Konstantinopel lebte er mit einer griechischen Frau zusammen, mit der er vier außerhalb der Ehe geborene Söhne hatte: Alvise, Giorgio, Lorenzo und Pietro. Enge Beziehungen unterhielt er zum Großwesir Hersekzade Ahmed Pascha; auch sein Ansehen bei Sultan Bayezid II. wird hervorgehoben. Diese Kontakte waren politisch nutzbar – aber sie waren kein Amt. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-20" aria-label="Nachweis 20">20</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a></span></p>
            <p>Nach der Ausweisung des amtierenden <em>Bailo</em> Girolamo Marcello im Jahr 1492 blieb dessen Stelle vakant. Gritti vertrat daraufhin venezianische Interessen am osmanischen Hof und wurde zum faktischen Sprecher der venezianischen Gemeinschaft. In den biografischen Darstellungen ist dafür keine förmliche Ernennung zum <em>Bailo</em> belegt. Für die spätere Friedensmission nennen sie ausdrücklich einen anderen Titel: <em>orator</em>. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-3" aria-label="Nachweis 3">3</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a></span></p>
          </div>
          <aside class="margin-note">
            <p class="margin-note__title">Titel, die auseinanderfallen</p>
            <p><em>Bailo</em> bezeichnet den förmlich bestellten venezianischen Vertreter am osmanischen Hof. <em>Orator</em> ist der Titel des Gesandten mit einem konkreten Auftrag. Gritti übte Aufgaben des einen aus, ohne dieses Amt bekleidet zu haben – und reiste später mit dem anderen.</p>
          </aside>
        </div>

        <div class="roles-block">
          <div class="section-head section-head--compact">
            <p class="kicker"><span class="kicker__no">Übersicht</span> Eine Person, vier Rollen</p>
            <h3 id="rollen-title" class="display display--medium">War Andrea Gritti jemals <em>Bailo</em>?</h3>
            <p class="lead lead--small">Die Bezeichnungen unterscheiden sich nach Tätigkeit und nach dem Nachweis eines Mandats. Die Tabelle trennt beides.</p>
          </div>

          <div class="table-wrap">
            <table class="role-table" aria-labelledby="rollen-title">
              <caption class="sr-only">Vergleich der Rollen Andrea Grittis in Konstantinopel: Tätigkeit und förmlicher Status</caption>
              <thead>
                <tr>
                  <th scope="col">Rolle</th>
                  <th scope="col">Was belegt ist</th>
                  <th scope="col">Förmlicher Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" data-label="Rolle"><span class="role-name">Getreidekaufmann</span><span class="role-range">nach 1476</span></th>
                  <td data-label="Was belegt ist">Getreidehandel in Pera, unter anderem mit Pantaleo Coresi; führende Stellung unter den Venezianern im Umfeld Galatas. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a></span></td>
                  <td data-label="Förmlicher Status"><span class="status-tag">Kein Amt</span><span class="status-text">Kein diplomatisches Amt.</span></td>
                </tr>
                <tr>
                  <th scope="row" data-label="Rolle"><span class="role-name">Informeller Vertreter</span><span class="role-range">nach 1492</span></th>
                  <td data-label="Was belegt ist">Nach der Ausweisung des <em>Bailo</em> Girolamo Marcello vertrat er venezianische Interessen und wurde faktischer Sprecher der venezianischen Gemeinde. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-3" aria-label="Nachweis 3">3</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a></span></td>
                  <td data-label="Förmlicher Status"><span class="status-tag">Informell</span><span class="status-text">Keine Ernennung zum <em>Bailo</em> belegt.</span></td>
                </tr>
                <tr>
                  <th scope="row" data-label="Rolle"><span class="role-name">Informant</span><span class="role-range">bis 1499</span></th>
                  <td data-label="Was belegt ist">Meldete dem Senat osmanische Truppenkonzentrationen und Flottenvorbereitungen. Die Berichte liefen über Ragusaner, darunter Nicolò Gondola, und waren als Handelskorrespondenz getarnt. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-21" aria-label="Nachweis 21">21</a></span></td>
                  <td data-label="Förmlicher Status"><span class="status-tag">Informell</span><span class="status-text">Kein Nachweis eines Bailats.</span></td>
                </tr>
                <tr class="role-table__highlight">
                  <th scope="row" data-label="Rolle"><span class="role-name">Sondergesandter</span><span class="role-range">1503</span></th>
                  <td data-label="Was belegt ist">Friedensmission zu Bayezid II., gemeinsam mit dem osmanischen Gesandten Ali Bey; Übergabe von Vertragsentwurf und Schreiben des Dogen Leonardo Loredan. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-23" aria-label="Nachweis 23">23</a><a class="ref" href="#ref-24" aria-label="Nachweis 24">24</a></span></td>
                  <td data-label="Förmlicher Status"><span class="status-tag status-tag--formal">Mandat</span><span class="status-text">Förmlicher Auftrag als <em>orator</em>; Bericht vor dem Senat am 2. Dezember 1503.</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <aside class="takeaway">
            <svg class="icon" aria-hidden="true"><use href="#i-info"/></svg>
            <p><strong>Die Unterscheidung in einem Satz:</strong> Gritti war diplomatisch tätig – aber in wechselnden Eigenschaften. „<em>Bailo</em> von Konstantinopel“ trifft seine Stellung nach 1492 nicht; „bloßer Privatmann“ wäre für die Mission von 1503 zu wenig.</p>
          </aside>
        </div>

        <div class="split-chapter">
          <div class="split-chapter__main">
            <p class="kicker kicker--simple">Informationswege</p>
            <h3 class="display display--medium">Die Sache mit den <em>„Teppichen“</em>.</h3>
            <p>Die bekannteste Episode aus Grittis Zeit als Informant besagt, er habe in einem als Handelsbrief getarnten Bericht die osmanische Flotte als „Teppiche“ bezeichnet. Das Wort ist über die biografische Literatur vermittelt; ein konkreter Briefwortlaut wird dafür nicht angeführt. Es taugt als anschauliches Einzeldetail, nicht als Rekonstruktion einer Szene bei der Entdeckung oder als Beweis für ein geheimes Amt.</p>
            <p>Breiter belegt ist der Zusammenhang: Gritti benutzte Handelskorrespondenz, um über militärische Vorbereitungen zu berichten. Die osmanischen Behörden fingen Korrespondenz ab und nahmen ihn im August 1499 fest. Die Episode macht verständlich, warum seine Stellung als Kaufmann politisch nützlich und persönlich gefährlich zugleich war. Sie belegt aber nicht, dass seine gesamte Handelstätigkeit im Dienst des Senats stand. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-47" aria-label="Nachweis 47">47</a></span></p>
          </div>
          <aside class="evidence-window" aria-labelledby="teppiche-label">
            <div class="evidence-window__top">
              <span class="badge badge--tradition" id="teppiche-label">Überliefertes Einzeldetail</span>
              <svg class="icon" aria-hidden="true"><use href="#i-info"/></svg>
            </div>
            <p class="evidence-window__quote">„Teppiche“</p>
            <dl>
              <div><dt>Was überliefert ist</dt><dd>Ein einzelnes Wort aus einem angeblich getarnten Handelsbrief.</dd></div>
              <div><dt>Was fehlt</dt><dd>Der konkrete Briefwortlaut und der genaue Hergang der Entdeckung.</dd></div>
              <div><dt>Was unabhängig trägt</dt><dd>Getarnte Berichterstattung, abgefangene Korrespondenz, Festnahme 1499.</dd></div>
            </dl>
          </aside>
        </div>

        <div class="arrest-block">
          <div class="section-head section-head--compact">
            <p class="kicker kicker--simple">Haft und Lösegeld</p>
            <h3 class="display display--medium">Zwei Zahlen, die nicht dasselbe meinen.</h3>
            <p>Nach der Entdeckung seiner Berichterstattung nahmen die osmanischen Behörden Gritti im August 1499 fest. Nach den biografischen Darstellungen verbrachte er 32 Monate in der Festung Yedikule, den „Sieben Türmen“. Dass er einer Hinrichtung entging, wird mit seinem Verhältnis zu Ahmed Pascha und dem Beistand einflussreicher Personen erklärt – plausibel, aber kein unmittelbarer Einblick in die Entscheidungsfindung am osmanischen Hof. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-22" aria-label="Nachweis 22">22</a></span></p>
          </div>
          <dl class="number-grid">
            <div>
              <dt>August 1499</dt>
              <dd><strong>Festnahme</strong><span>in Konstantinopel</span></dd>
            </div>
            <div>
              <dt>32 Monate</dt>
              <dd><strong>Yedikule</strong><span>nach biografischer Überlieferung</span></dd>
            </div>
            <div class="number-grid__key">
              <dt>2.400 Dukaten</dt>
              <dd><strong>Lösegeld</strong><span>Freilassung 1502</span></dd>
            </div>
            <div>
              <dt>≈ 24.000 Dukaten</dt>
              <dd><strong>Geschäftsverluste</strong><span>nicht das Lösegeld</span></dd>
            </div>
          </dl>
          <p class="fineprint">Die 32 Monate sind eine Angabe der biografischen Darstellungen. Die Verluste von rund 24.000 Dukaten bezeichnen die geschätzten geschäftlichen Einbußen, nicht die Lösegeldsumme. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a></span></p>
        </div>

        <div class="peace-block">
          <header class="section-head section-head--compact">
            <p class="kicker kicker--simple">Frieden 1502/1503</p>
            <h3 class="display display--medium">Ein Frieden in mehreren <em>Schritten</em>.</h3>
            <p class="lead lead--small">Die Freilassung beendete Grittis Tätigkeit in Konstantinopel nicht sofort. Gerade der Mann, dessen Berichte zur Verhaftung geführt hatten, wurde für den Friedensschluss gebraucht.</p>
          </header>
          <div class="peace-layout">
            <ol class="process-steps" aria-label="Stationen des Friedensschlusses 1502 bis 1503">
              <li>
                <span class="process-steps__date">Dezember 1502</span>
                <div><h4>Einigung über die Friedensbedingungen</h4><p>Die Darstellungen setzen den Abschluss der Bedingungen in den Dezember 1502.</p></div>
              </li>
              <li>
                <span class="process-steps__date">20. Mai 1503</span>
                <div><h4>Mit dem Abschluss verbunden</h4><p>Der Tag wird mit dem Abschluss des Abkommens verbunden – nicht ohne Weiteres mit der Ratifikation durch den Sultan.</p></div>
              </li>
              <li>
                <span class="process-steps__date">22. Mai 1503</span>
                <div><h4>Abreise als <em>orator</em></h4><p>Gritti reist mit dem osmanischen Gesandten Ali Bey, dem Vertragsentwurf und einem Schreiben Doge Leonardo Loredans an Bayezid II.</p></div>
              </li>
              <li>
                <span class="process-steps__date">anschließend</span>
                <div><h4>Bestätigung durch den Sultan</h4><p>Die Bestätigung erfolgt in der anschließenden Gesandtschaft. Bei den Klauseln ging es auch darum, Mehrdeutigkeiten zwischen italienischer und türkischer Fassung zu vermeiden.</p></div>
              </li>
              <li class="process-steps__accent">
                <span class="process-steps__date">2. Dezember 1503</span>
                <div><h4><em>Relazione</em> vor dem Senat</h4><p>Nach seiner Rückkehr legt Gritti als Gesandter Rechenschaft ab. Der Bericht gilt als eines der frühesten erhaltenen Beispiele der venezianischen <em>relazioni</em>.</p></div>
              </li>
            </ol>
            <aside class="source-window" aria-labelledby="relazione-label">
              <p class="source-window__label" id="relazione-label">Quellenfenster · <em>Relazione</em> 1503</p>
              <p>Der Bericht ist ein amtliches Zeugnis der eigenen Mission: Er zeigt, welchen Auftrag Gritti hatte und welche Informationen der Senat erhalten sollte. Er ist besonders aussagekräftig für die Gesandtschaft – und keine neutrale Gesamtrechnung des Osmanischen Reiches.</p>
              <p>Seine Schätzung der Einkünfte des Sultans auf rund fünf Millionen Dukaten war Information und Annahme der venezianischen Führung, kein osmanischer Rechnungsabschluss. Ähnlich vorsichtig sind Angaben zum moldauischen Tribut zu behandeln.</p>
              <p class="source-window__foot">Heute greifbar über spätere Editionen, darunter Eugenio Albèri (Serie III, Band III, S. 1–44) und Vincenzo Lazaris Ausgabe von 1854. „Eines der frühesten erhaltenen“ ist vorsichtiger als „das erste“ – und schließt frühere Gesandtschaftsberichte nicht aus. <span class="refs"><a class="ref" href="#ref-25" aria-label="Nachweis 25">25</a><a class="ref" href="#ref-24" aria-label="Nachweis 24">24</a><a class="ref" href="#ref-11" aria-label="Nachweis 11">11</a><a class="ref" href="#ref-48" aria-label="Nachweis 48">48</a><a class="ref" href="#ref-49" aria-label="Nachweis 49">49</a><a class="ref" href="#ref-50" aria-label="Nachweis 50">50</a><a class="ref" href="#ref-51" aria-label="Nachweis 51">51</a></span></p>
            </aside>
          </div>
        </div>
      </div>
    </section>
    <section class="section section--dark" id="terraferma" aria-labelledby="terraferma-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker kicker--gold"><span class="kicker__no">03</span> Terraferma · 1508–1513</p>
          <h2 id="terraferma-title" class="display">Vom Gesandten zum <em>Kriegsverwalter</em>.</h2>
          <p class="lead">Als 1508 der Krieg der Liga von Cambrai ausbrach, wurde aus dem Diplomaten ein <em>provveditore generale</em>. Eine militärische Ausbildung hatte Gritti nicht – wohl aber Erfahrung in Verwaltung, Finanzen und Verhandlung.</p>
        </header>

        <div class="prose-grid prose-grid--dark">
          <div class="prose prose--wide">
            <p>1508 ernannte Venedig Gritti bei Ausbruch des Krieges zum <em>provveditore generale</em>. Nach den biografischen Darstellungen besaß er keine frühere militärische Ausbildung oder Laufbahn. Seine Aufgabe umfasste die Aufsicht über Befestigungen, die Finanzierung des Heeres und die Disziplinierung der Söldnerführer. Sie ging damit weit über taktische Führung hinaus: Für die Republik musste jemand auf dem Festland Maßnahmen politisch durchsetzen und die Mittel dafür verwalten. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a></span></p>
            <p>Die venezianische Niederlage bei Agnadello im Mai 1509 stellte die Behauptung der <em>Terraferma</em>, des venezianischen Festlands, infrage. Im Juli desselben Jahres führte Gritti die Rückeroberung Paduas. Anschließend setzte er auf straffe Verwaltung und Disziplin; zur Wiedergewinnung des Umlands gehörten nach der biografischen Überlieferung auch Zugeständnisse an die Landbevölkerung. Padua steht damit für zwei verschiedene Leistungen: für die Rücknahme einer Stadt und für die Wiederherstellung von Herrschaft nach dem militärischen Erfolg. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-26" aria-label="Nachweis 26">26</a><a class="ref" href="#ref-27" aria-label="Nachweis 27">27</a></span></p>
          </div>
          <aside class="margin-note margin-note--dark">
            <p class="margin-note__title">Nicht nur Schlachten</p>
            <p>Die Rückeroberung Paduas im <strong>Juli 1509</strong> und die Verteidigung von <strong>1513</strong> sind zwei verschiedene Phasen der Kämpfe. Die knappe Angabe „1510“ für die Rückeroberung ist schwächer belegt als der Juli 1509.</p>
          </aside>
        </div>

        <ol class="phase-grid" aria-label="Vier Phasen auf dem Festland">
          <li class="phase-card">
            <div class="phase-card__top"><span class="phase-card__year">1508</span><span class="phase-card__tag">Mandat</span></div>
            <h3>Der <em>provveditore generale</em></h3>
            <p>Bei Ausbruch des Krieges der Liga von Cambrai ernannt. Befestigungen, Heeresfinanzierung und Disziplin der Söldnerführer gehören zu seinem Aufgabenbereich – nicht nur die Führung im Gefecht.</p>
            <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a></span>
          </li>
          <li class="phase-card phase-card--accent">
            <div class="phase-card__top"><span class="phase-card__year">1509</span><span class="phase-card__tag">Umschlag</span></div>
            <h3>Agnadello und Padua</h3>
            <p>Im Mai geht die venezianische Armee bei Agnadello unter; im Juli führt Gritti die Rückeroberung Paduas. Im selben Jahr wird er Prokurator von San Marco. <strong>Nicht 1510.</strong></p>
            <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-26" aria-label="Nachweis 26">26</a><a class="ref" href="#ref-4" aria-label="Nachweis 4">4</a></span>
          </li>
          <li class="phase-card">
            <div class="phase-card__top"><span class="phase-card__year">1512</span><span class="phase-card__tag">Gefangenschaft</span></div>
            <h3>Brescia und Frankreich</h3>
            <p>Beim Fall Brescias gerät Gritti in französische Gefangenschaft. Genannt werden Mailand und später Frankreich sowie eine respektvolle Behandlung. Danach wirkt er an der Annäherung Venedigs an Frankreich mit.</p>
            <span class="refs"><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a></span>
          </li>
          <li class="phase-card">
            <div class="phase-card__top"><span class="phase-card__year">1513</span><span class="phase-card__tag">Verteidigung</span></div>
            <h3>Padua halten</h3>
            <p>In einer späteren Phase der Kämpfe verteidigt Gritti Padua erfolgreich. Marino Sanudos berühmtes Lob wird auf diese Leistung bezogen – nicht auf die Rückeroberung von 1509.</p>
            <span class="refs"><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a></span>
          </li>
        </ol>

        <aside class="date-check" aria-label="Datumsprüfung Padua">
          <div class="date-check__item">
            <span class="date-check__date">Juli 1509</span>
            <strong>Rückeroberung Paduas</strong>
          </div>
          <span class="date-check__vs" aria-hidden="true">≠</span>
          <div class="date-check__item">
            <span class="date-check__date">1513</span>
            <strong>Verteidigung Paduas</strong>
          </div>
          <p>Die spätere Verteidigung ist kein alternatives Datum für die Rückeroberung. Das Lob Sanudos gehört in die Kriegslage von 1513.</p>
        </aside>

        <div class="closing-split">
          <p>Vor der Dogenwahl bekleidete Gritti weitere Ämter, darunter das eines <em>Savio</em> und das des <em>Capitano generale da Mar</em>. Padua blieb der sichtbarste Erfolg seines Aufstiegs, erklärt die Wahl von 1523 aber nicht allein: Bis dahin hatte er Erfahrung in den venezianischen Räten, in der Verwaltung und in Verhandlungen mit beiden Seiten früherer Kriege gesammelt. <span class="refs"><a class="ref" href="#ref-4" aria-label="Nachweis 4">4</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a></span></p>
          <a class="button button--gold" href="#dogat">Weiter zum Dogat <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
    </section>

    <section class="section section--paper" id="dogat" aria-labelledby="dogat-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker"><span class="kicker__no">04</span> Dogat · 1523–1538</p>
          <h2 id="dogat-title" class="display">Vorsicht als <em>Regierungsprogramm</em>.</h2>
          <p class="lead">Am 20. Mai 1523 wurde Gritti nach dem Tod Antonio Grimanis zum Dogen gewählt. Das hohe militärische Ansehen beseitigte den politischen Widerstand nicht – und die Politik, die er nun führte, war weder neutral noch einfach passiv.</p>
        </header>

        <div class="election-panel">
          <div class="election-date" aria-label="Wahldatum 20. Mai 1523">
            <span class="election-date__label">Wahl zum Dogen</span>
            <strong>20.<span>Mai</span></strong>
            <span class="election-date__year">1523</span>
            <span class="election-date__note">Besser belegt als die abweichende April-Angabe</span>
          </div>
          <div class="election-copy">
            <p class="kicker kicker--simple">Die Wahl und ihre Grenzen</p>
            <h3 class="display display--medium">Ein Doge mit <em>Gegenstimmen</em>.</h3>
            <p>Die ausführlicheren biografischen Darstellungen datieren die Wahl auf den 20. Mai 1523. Eine Darstellung zu venezianischen Inschriften setzt seinen Amtsantritt dagegen in den April. Für das Wahldatum ist der übereinstimmend und auf den Tag genau angegebene 20. Mai besser gestützt; der abweichende April lässt sich ohne zusätzliche Belege keinem anderen Schritt des Wahlverfahrens zuordnen. <span class="refs"><a class="ref" href="#ref-4" aria-label="Nachweis 4">4</a><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-29" aria-label="Nachweis 29">29</a><a class="ref" href="#ref-30" aria-label="Nachweis 30">30</a></span></p>
            <p>Der Venezianer Alvise Priuli bezeichnete Gritti im Umfeld der Wahl als <i lang="it">doxe tyran</i> – ein Wortlaut, der über moderne Forschung vermittelt ist. Andere Darstellungen berichten von Konflikten über den Umgang des Dogen mit Verfahrensregeln, etwa wenn er ausländische Gesandte allein empfing oder vorgesehene Beratungen umging. Der Vorwurf ist damit institutionell greifbar. Er ist aber weder eine neutrale Beschreibung seiner Amtsführung noch ein Beweis, dass Gritti die Zuständigkeiten der Räte aufgehoben hätte. <span class="refs"><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a><a class="ref" href="#ref-31" aria-label="Nachweis 31">31</a></span></p>
            <a class="text-link" href="#stimmen">Die Stimmen im Vergleich <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </div>
        </div>

        <div class="policy-block">
          <header class="section-head section-head--compact">
            <p class="kicker kicker--simple">Gleichgewichtspolitik</p>
            <h3 class="display display--medium">Drei Mächte, ein <em>schmaler Spielraum</em>.</h3>
            <p>Gritti suchte Venedigs Eigenständigkeit im Konflikt zwischen Franz I. von Frankreich und Kaiser Karl V. durch eine vorsichtige Gleichgewichtspolitik zu bewahren. Militärisch bevorzugte er es, Kräfte hinter Befestigungen zu erhalten, statt sie in offenen Feldschlachten einzusetzen. Die Forschung bezeichnet diese Haltung in Anlehnung an Fabius Maximus als „fabianisch“. Der Begriff beschreibt eine erkennbare Priorität seiner Politik – nicht den Verzicht auf Bündnisse und Kriege. <span class="refs"><a class="ref" href="#ref-4" aria-label="Nachweis 4">4</a><a class="ref" href="#ref-5" aria-label="Nachweis 5">5</a><a class="ref" href="#ref-32" aria-label="Nachweis 32">32</a><a class="ref" href="#ref-33" aria-label="Nachweis 33">33</a></span></p>
          </header>
          <div class="powers-grid">
            <article class="power-card">
              <span class="power-card__eyebrow">Frankreich</span>
              <h3>Franz I.</h3>
              <p>Venedig suchte Eigenständigkeit gegenüber Frankreich. Nach seiner Gefangenschaft von 1512 war Gritti an der diplomatischen Annäherung beteiligt – ohne dass die neue Bündnispolitik allein ihm zuzuschreiben wäre.</p>
              <span class="refs"><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a></span>
            </article>
            <article class="power-card">
              <span class="power-card__eyebrow">Habsburg</span>
              <h3>Karl V.</h3>
              <p>Der Kaiser war der Gegenpol, gegen den Venedig seine Unabhängigkeit behaupten wollte. Die Zurückhaltung schützte kurzfristig Kräfte, konnte die Plünderung Roms 1527 aber nicht verhindern und wird als möglicher Beitrag zur habsburgischen Vorherrschaft in Italien diskutiert.</p>
              <span class="refs"><a class="ref" href="#ref-5" aria-label="Nachweis 5">5</a><a class="ref" href="#ref-33" aria-label="Nachweis 33">33</a></span>
            </article>
            <article class="power-card">
              <span class="power-card__eyebrow">Osmanisches Reich</span>
              <h3>Frieden mit Vorbehalt</h3>
              <p>Venedig suchte den Frieden zu erhalten und hielt zugleich Kontakte und Bündnismöglichkeiten gegen die Habsburger offen. Nach dem osmanischen Angriff auf Korfu wurde es 1537 erneut in einen Krieg gezogen.</p>
              <span class="refs"><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-33" aria-label="Nachweis 33">33</a><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a></span>
            </article>
          </div>
          <div class="definition-band">
            <div>
              <span class="definition-band__term">„Fabianisch“</span>
              <p>heißt: Kräfte hinter Befestigungen erhalten, statt sie in offenen Feldschlachten aufzureiben.</p>
            </div>
            <div class="definition-band__no">
              <span>heißt nicht:</span>
              <p>strikte Neutralität, Verzicht auf Bündnisse oder Untätigkeit.</p>
            </div>
          </div>
          <p class="policy-evaluation">Die Bewertung hängt davon ab, was man als Erfolg misst. Eine Studie sieht in der Zurückhaltung einen kurzfristigen Schutz venezianischer Kräfte, zugleich aber einen möglichen Beitrag zur Schwächung der Bündnisse gegen die Habsburger und damit zum Aufstieg ihrer Vorherrschaft in Italien. Das ist ein Urteil über die Folgen und Grenzen einer Strategie – kein Nachweis, dass ein entschlosseneres venezianisches Eingreifen einen anderen Ausgang herbeigeführt hätte. <span class="refs"><a class="ref" href="#ref-5" aria-label="Nachweis 5">5</a></span> Dass sein Sohn Alvise am osmanischen Hof eine Rolle spielte, macht ihn nicht zum verlängerten Arm des Vaters. Mehr dazu im <a href="#alvise">Familienkapitel</a>.</p>
        </div>

        <div class="reforms-block">
          <header class="section-head section-head--compact">
            <p class="kicker kicker--simple">Innenpolitik und Recht</p>
            <h3 class="display display--medium">Reformen: konkret statt <em>total</em>.</h3>
            <p>Der Begriff <em>renovatio legis</em> ist für die Rechtspolitik gebräuchlich. Ausgangspunkt war das Nebeneinander älterer Statuten, neuerer Ratsbeschlüsse und einer Praxis, die den Magistraten beträchtlichen Ermessensspielraum ließ. Gritti wollte die Rechtsgrundlagen übersichtlicher und Entscheidungen berechenbarer machen. Konkret fassbar ist davon vor allem ein Ausschnitt – nicht die Neuerfindung des gesamten Rechts. <span class="refs"><a class="ref" href="#ref-34" aria-label="Nachweis 34">34</a><a class="ref" href="#ref-35" aria-label="Nachweis 35">35</a><a class="ref" href="#ref-36" aria-label="Nachweis 36">36</a><a class="ref" href="#ref-37" aria-label="Nachweis 37">37</a><a class="ref" href="#ref-38" aria-label="Nachweis 38">38</a></span></p>
          </header>
          <div class="reform-layout">
            <div class="reform-cards">
              <article class="reform-card">
                <span class="reform-card__no">01</span>
                <h4>Verwaltung und Versorgung</h4>
                <p>Klarere Vorschriften für Steuererhebung, Wasserverwaltung und Getreideversorgung (<em>annona</em>) werden seiner Regierungszeit zugeschrieben. Auch Maßnahmen gegen bestimmte Karnevalsbräuche gehören dazu – sie betreffen öffentliche Ordnung und gesellschaftliches Auftreten, nicht dasselbe Reformfeld wie Steuerrecht oder Justiz. <span class="refs"><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a></span></p>
              </article>
              <article class="reform-card reform-card--key">
                <span class="reform-card__no">02</span>
                <span class="badge badge--formal">Kernbeleg</span>
                <h4><em>Correzioni Gritti</em> (1537)</h4>
                <p>Die Beschlüsse des Großen Rates stellten die Zulassung der <em>avvocati</em> unter strengere Aufsicht: Bewerber mussten sich vor den <em>Conservatori alle Leggi</em> einer Prüfung unterziehen und wurden bei Erfolg in ein öffentliches Register eingetragen. Das geheime inquisitorische Verfahren des Rats der Zehn und verwandter Magistraturen blieb dagegen bestehen. Die Reform ordnete einen Teil der Rechtspflege – die Grundlagen der venezianischen Strafjustiz gestaltete sie nicht neu. <span class="refs"><a class="ref" href="#ref-7" aria-label="Nachweis 7">7</a><a class="ref" href="#ref-39" aria-label="Nachweis 39">39</a></span></p>
              </article>
              <article class="reform-card">
                <span class="reform-card__no">03</span>
                <h4><em>Statuta Veneta</em> (1537)</h4>
                <p>1537 erschien eine Ausgabe der <cite>Statuta Veneta</cite>. Einer Darstellung zufolge arbeitete dafür eine Kommission aus zwanzig Sachverständigen unter dem Vorsitz dreier Senatoren. Der Druck ist greifbarer als die weitergehende Vorstellung, damit sei das gesamte venezianische Recht neu kodifiziert worden. Im Patriziat regte sich Widerstand gegen eine systematische Kodifikation, weil es seinen gewohnten Handlungsspielraum gefährdet sah. <span class="refs"><a class="ref" href="#ref-35" aria-label="Nachweis 35">35</a><a class="ref" href="#ref-36" aria-label="Nachweis 36">36</a><a class="ref" href="#ref-37" aria-label="Nachweis 37">37</a><a class="ref" href="#ref-38" aria-label="Nachweis 38">38</a></span></p>
              </article>
            </div>
            <aside class="not-proven" aria-labelledby="not-proven-title">
              <p class="not-proven__label" id="not-proven-title">Was daraus nicht folgt</p>
              <ul>
                <li><strong>Keine vollständige Neukodifikation.</strong> Die <cite>Statuta Veneta</cite> und die <em>Correzioni Gritti</em> sind konkrete Maßnahmen – keine neue Gesetzessammlung, die alle älteren Statuten, Ratsbeschlüsse und die Praxis ersetzt hätte.</li>
                <li><strong>Keine umfassende Senatsreform.</strong> Grittis Mitarbeit im Rat der Zehn und seine Tätigkeit als <em>Savio</em> sind besser belegt als ein Entwurf zur grundlegenden Umgestaltung des Senats.</li>
                <li><strong>Keine persönliche Urheberschaft jeder Maßnahme.</strong> Register dogaler Schreiben der <cite>Cancelleria Inferiore</cite> bezeugen die laufende Verwaltung. Sie machen nicht jeden Vorgang zu einer Initiative des Dogen.</li>
              </ul>
              <p class="not-proven__foot">Wo ein Beschluss des Großen Rates konkret nachweisbar ist, lässt sich eher bestimmen, worin eine Reform bestand und wer ihr institutionelle Geltung verlieh. <span class="refs"><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-40" aria-label="Nachweis 40">40</a><a class="ref" href="#ref-41" aria-label="Nachweis 41">41</a></span></p>
            </aside>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--red" id="kunst" aria-labelledby="kunst-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker kicker--gold"><span class="kicker__no">05</span> <em>Renovatio urbis</em></p>
          <h2 id="kunst-title" class="display">Venedig als <em>Bühne</em> der Republik.</h2>
          <p class="lead">Die Erneuerung um San Marco war ein öffentliches Programm. Gritti förderte sie, entschied aber nicht allein – und die Künstler seines Umfelds standen ihm auf sehr unterschiedliche Weise nahe.</p>
        </header>

        <div class="prose-grid prose-grid--red">
          <div class="prose prose--wide">
            <p>Unter Gritti veränderten sich die zeremoniellen Räume um die Piazza San Marco und die Piazzetta. Eine zentrale Rolle spielte der von ihm geförderte Architekt Jacopo Sansovino. Auch die Erneuerung von San Francesco della Vigna unterstützte er; in dieser Kirche wurde er später bestattet. Die beiden Vorhaben hatten unterschiedliche Bezugspunkte: Am Markusplatz stand der öffentliche Auftritt der Republik im Vordergrund, bei San Francesco della Vigna überschnitten sich seine Baupolitik und sein eigenes Totengedenken. <span class="refs"><a class="ref" href="#ref-26" aria-label="Nachweis 26">26</a><a class="ref" href="#ref-5" aria-label="Nachweis 5">5</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-42" aria-label="Nachweis 42">42</a></span></p>
            <p>Die Förderung ging über Architektur hinaus. Mit Grittis Umfeld werden der Maler Tizian, der Schriftsteller Pietro Aretino und der Musiker Adriaan Willaert verbunden. Daraus sollte man nicht für jede dieser Personen dieselbe Form von Abhängigkeit oder Mitarbeit ableiten. Bei Sansovino sind städtebauliche Aufgaben greifbar; bei Aretino lässt sich das Verhältnis über Schutz, Fürsprache und öffentliche Darstellung verfolgen; bei Tizian bietet die Darstellung des Dogen für das <em>Collegio</em> ein konkretes Beispiel politischer Bildsprache. <span class="refs"><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-43" aria-label="Nachweis 43">43</a><a class="ref" href="#ref-26" aria-label="Nachweis 26">26</a><a class="ref" href="#ref-44" aria-label="Nachweis 44">44</a></span></p>
          </div>
          <aside class="margin-note margin-note--red">
            <p class="margin-note__title">Das Bild oben</p>
            <p>Das Porträt im Hero ist ein <strong>späteres Bildnis</strong> Tizians von um 1546/1550. Es entstand nach Grittis Tod und ist kein Zeugnis nach dem Leben. Die <em>Collegio</em>-Darstellung, die der Text nennt, ist davon zu unterscheiden.</p>
          </aside>
        </div>

        <div class="culture-grid">
          <article class="culture-card">
            <span class="culture-card__field">Architektur</span>
            <h3>Jacopo <em>Sansovino</em></h3>
            <p>Piazza San Marco und Piazzetta: zeremonielle Räume, in denen sich die Republik zeigte. Dazu San Francesco della Vigna, Grittis Begräbniskirche. Bei Sansovino sind städtebauliche Aufgaben greifbar – nicht jede Entscheidung über das Programm.</p>
            <span class="refs"><a class="ref" href="#ref-26" aria-label="Nachweis 26">26</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-42" aria-label="Nachweis 42">42</a></span>
          </article>
          <article class="culture-card">
            <span class="culture-card__field">Malerei und Bildpolitik</span>
            <h3><em>Tizian</em></h3>
            <p>Die Darstellung des Dogen für das <em>Collegio</em> ist ein Beispiel politischer Bildsprache. Das berühmte Porträt in diesem Dossier ist ein posthumes Bildnis von um 1546/1550. Beide Bilder sind Zeugnisse der Repräsentation – aber aus verschiedenen Zeiten und Kontexten.</p>
            <span class="refs"><a class="ref" href="#ref-26" aria-label="Nachweis 26">26</a><a class="ref" href="#ref-44" aria-label="Nachweis 44">44</a></span>
          </article>
          <article class="culture-card">
            <span class="culture-card__field">Literatur und Druck</span>
            <h3>Pietro <em>Aretino</em></h3>
            <p>Aretino suchte Schutz und Fürsprache; sein 1538 gedruckter Brief XX dankt dem Dogen und macht die Beziehung öffentlich. Das ist eine Form literarischer Loyalität und informeller Einflussnahme – keine amtliche Rolle und kein Beweis für Alleinwirkung.</p>
            <span class="refs"><a class="ref" href="#ref-45" aria-label="Nachweis 45">45</a><a class="ref" href="#ref-46" aria-label="Nachweis 46">46</a><a class="ref" href="#ref-63" aria-label="Nachweis 63">63</a></span>
          </article>
          <article class="culture-card">
            <span class="culture-card__field">Musik</span>
            <h3>Adriaan <em>Willaert</em></h3>
            <p>Der Musiker wird mit Grittis Umfeld verbunden. Die Verbindung ist damit benannt; sie ist kein Beleg für eine bestimmte Form von Abhängigkeit oder ein gemeinsames Programm.</p>
            <span class="refs"><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-43" aria-label="Nachweis 43">43</a></span>
          </article>
        </div>

        <aside class="interpretation-card">
          <div class="interpretation-card__head">
            <span class="badge badge--gold">Deutung, nicht Beweis</span>
            <svg class="icon" aria-hidden="true"><use href="#i-info"/></svg>
          </div>
          <div class="interpretation-card__body">
            <h3 class="display display--medium">„Imperiale Größe“ als <em>Programm</em>?</h3>
            <p>Die Vorstellung, Gritti habe Venedig eine an imperialer Größe orientierte Erscheinung geben wollen, ist eine Deutung des Programms. Sie kann erklären, warum öffentliches Zeremoniell, Architektur und bildliche Selbstdarstellung zusammen betrachtet werden. Sie erklärt aber weder jede einzelne Baumaßnahme noch setzt sie voraus, dass Gritti über die Arbeiten allein entschied. <span class="refs"><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-26" aria-label="Nachweis 26">26</a></span></p>
          </div>
        </aside>
      </div>
    </section>
    <section class="section section--paper" id="stimmen" aria-labelledby="stimmen-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker"><span class="kicker__no">06</span> Stimmen und Familie</p>
          <h2 id="stimmen-title" class="display">Derselbe Mann, viele <em>Maßstäbe</em>.</h2>
          <p class="lead">Die Quellen widersprechen sich nicht, weil nur eine Seite recht hätte. Sie antworten auf verschiedene Fragen – und haben jeweils einen eigenen Anlass.</p>
        </header>

        <div class="prose prose--wide voices-intro">
          <p>Die Berichte über Gritti sind nicht alle auf dieselbe Weise zeitgenössisch. Ein Gesandter kann den Verlauf seiner eigenen Mission bezeugen und zugleich über die Einnahmen eines fremden Herrschers nur eine Schätzung weitergeben. Ein Chronist kann eine Debatte selbst verfolgen, aus Konstantinopel dagegen lediglich Briefe und Mitteilungen erhalten. Und ein Brief, den ein Schriftsteller an seinen Beschützer richtet und später drucken lässt, ist ein unmittelbares Zeugnis der Beziehung, aber kein unbefangenes Charaktergutachten.</p>
        </div>

        <div class="voices-grid">
          <article class="voice-card voice-card--gold" aria-labelledby="voice-sanudo-title">
            <div class="voice-card__head">
              <span class="voice-card__initial" aria-hidden="true">S</span>
              <div>
                <p class="voice-card__who">Marino Sanudo <span>Chronist und Amtsträger</span></p>
                <p class="voice-card__when">Lob · 1513</p>
              </div>
              <span class="badge badge--tradition">Sekundär vermittelt</span>
            </div>
            <h3 id="voice-sanudo-title" class="voice-card__title">Der Lobredner – <em>auf Zeit</em>.</h3>
            <blockquote class="voice-quote">
              <p lang="it">„il primo homo della nostra patria e il più degno“</p>
              <footer>Sinngemäß: „der herausragendste und würdigste Mann unseres Vaterlandes“.</footer>
            </blockquote>
            <p>Eine neuere Studie bezieht dieses Lob auf Grittis Verdienste bei der Verteidigung Paduas 1513. Der Wortlaut ist hier ausdrücklich sekundär vermittelt: Er stammt nicht aus einem von uns eingesehenen Original der <cite>Diarii</cite>. Das Lob ist situationsgebunden. Es sagt mehr über die Bewertung dieser Kriegsleistung als über Sanudos Haltung zu jedem späteren Entschluss des Dogen.</p>
            <p>Sanudos <cite>Diarii</cite> umfassen in der Ausgabe 58 Bände und dokumentieren die Jahre 1496 bis 1533. Der venezianische Patrizier sammelte Ratsnachrichten, Abschriften von Briefen und Gesandtschaftsberichten, eigene Kommentare und auch Gerüchte. Er hatte Zugang zu Regierungsinformationen, war aber selbst nicht im östlichen Mittelmeerraum unterwegs. Für Grittis Zeit in Konstantinopel sind die <cite>Diarii</cite> daher vor allem ein Zeugnis dafür, welche Berichte nach Venedig gelangten und wie Sanudo sie auswählte und wiedergab.</p>
            <p>Die Forschung beschreibt das Verhältnis zwischen Sanudo und Gritti nicht als freundschaftlich und weist auf kritische Einträge über Grittis Aufstieg und Handeln hin. Wer eine Sterbebettanekdote aus dem Jahr 1538 erzählt, braucht zudem eine andere Überlieferung: Sanudos Chronik endet 1533. <span class="refs"><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a><a class="ref" href="#ref-23" aria-label="Nachweis 23">23</a><a class="ref" href="#ref-52" aria-label="Nachweis 52">52</a><a class="ref" href="#ref-53" aria-label="Nachweis 53">53</a><a class="ref" href="#ref-54" aria-label="Nachweis 54">54</a><a class="ref" href="#ref-55" aria-label="Nachweis 55">55</a><a class="ref" href="#ref-56" aria-label="Nachweis 56">56</a><a class="ref" href="#ref-57" aria-label="Nachweis 57">57</a><a class="ref" href="#ref-58" aria-label="Nachweis 58">58</a></span></p>
          </article>

          <article class="voice-card voice-card--red" aria-labelledby="voice-priuli-title">
            <div class="voice-card__head">
              <span class="voice-card__initial" aria-hidden="true">P</span>
              <div>
                <p class="voice-card__who">Alvise Priuli <span>Politischer Gegner</span></p>
                <p class="voice-card__when">Wahl · 1523</p>
              </div>
              <span class="badge badge--tradition">Sekundär vermittelt</span>
            </div>
            <h3 id="voice-priuli-title" class="voice-card__title">Der Gegenpol – <em>ein Machtanspruch</em>.</h3>
            <blockquote class="voice-quote voice-quote--short">
              <p lang="it">„doxe tyran“</p>
              <footer>„Tyrannendoge“ – ein politisches Urteil aus dem Umfeld der Wahl.</footer>
            </blockquote>
            <p>Im Umfeld der Dogenwahl von 1523 bezeichnete der Venezianer Alvise Priuli Gritti nach einer modernen Darstellung als <i lang="it">doxe tyran</i>. Auch dieser Wortlaut ist über die Forschung vermittelt und keine neutrale Beschreibung seiner Amtsführung.</p>
            <p>Andere Berichte schildern Konflikte über den Umgang des Dogen mit Verfahrensregeln – etwa wenn er ausländische Gesandte allein empfing oder vorgesehene Beratungen umging. Der Vorwurf gewinnt damit einen konkreten institutionellen Bezug. Er ist aber kein Beweis dafür, dass Gritti die Zuständigkeiten der venezianischen Räte aufgehoben hätte.</p>
            <p>Sanudos emphatisches Lob gehört in die Kriegssituation von 1513, Priulis Angriff in das Umfeld der Wahl von 1523. Als Antworten auf zwei verschiedene Fragen können beide nebeneinander stehen: Wer hatte Venedig in einer militärischen Notlage gedient – und wem wollte man später die Autorität des Dogen anvertrauen? <span class="refs"><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a><a class="ref" href="#ref-31" aria-label="Nachweis 31">31</a></span></p>
          </article>

          <article class="voice-card voice-card--ink" aria-labelledby="voice-bembo-title">
            <div class="voice-card__head">
              <span class="voice-card__initial" aria-hidden="true">B</span>
              <div>
                <p class="voice-card__who">Pietro Bembo <span>Offizieller Geschichtsschreiber</span></p>
                <p class="voice-card__when">Geschichtswerk · im Auftrag der Republik</p>
              </div>
              <span class="badge badge--source">Amtlicher Auftrag</span>
            </div>
            <h3 id="voice-bembo-title" class="voice-card__title">Die Perspektive der <em>Republik</em>.</h3>
            <p>Die von der Republik in Auftrag gegebene Geschichtsschreibung Pietro Bembos wird in einer modernen Gegenüberstellung als günstiger für Gritti und die damalige Führung beschrieben als Sanudos Aufzeichnungen. Der Auftrag macht Bembo nicht für jedes Detail unglaubwürdig. Er ist aber ein Grund, besonders auf die Auswahl der Ereignisse und auf die Begründung politischer Entscheidungen zu achten.</p>
            <p>Priulis Polemik, Sanudos laufende Aufzeichnungen und Bembos offizieller Geschichtsentwurf führen deshalb nicht zu einem Mehrheitsurteil über Gritti. Sie zeigen, welche seiner Eigenschaften in unterschiedlichen politischen Zusammenhängen als Vorzug oder als Gefahr erschienen. <span class="refs"><a class="ref" href="#ref-57" aria-label="Nachweis 57">57</a></span></p>
          </article>

          <article class="voice-card voice-card--rose" aria-labelledby="voice-aretino-title">
            <div class="voice-card__head">
              <span class="voice-card__initial" aria-hidden="true">A</span>
              <div>
                <p class="voice-card__who">Pietro Aretino <span>Schriftsteller und Schützling</span></p>
                <p class="voice-card__when">Brief XX · 1538</p>
              </div>
              <span class="badge badge--source">Unmittelbares Zeugnis</span>
            </div>
            <h3 id="voice-aretino-title" class="voice-card__title">Der Dank des <em>Schützlings</em>.</h3>
            <p>Pietro Aretino kam am 25. März 1527 nach Venedig, nachdem er in Rom einen Anschlag überlebt und sich zeitweise in Mantua aufgehalten hatte. Er suchte Schutz und gewann Grittis Förderung. Im <cite>Primo libro delle lettere</cite>, 1538 in Venedig bei Francesco Marcolini erschienen, steht das Schreiben an Andrea Gritti als Brief XX.</p>
            <p>Aretino dankt darin für den Schutz, schreibt dem Dogen eine entscheidende Rolle bei der Aussöhnung mit Papst Clemens VII. zu und erklärt seine Absicht, dauerhaft in Venedig zu bleiben. Schon die Veröffentlichung macht den Brief zu mehr als einer privaten Nachricht: Der Autor dankt seinem Beschützer vor einem Lesepublikum und beschreibt zugleich seine Wahlheimat. Der Brief ist daher ein unmittelbares Zeugnis der Beziehung – und eine öffentliche Loyalitätserklärung.</p>
            <p>Aretino war kein amtlicher Sprecher der Republik, und der Dank des Begünstigten beweist keine Alleinwirkung des Dogen: Eine andere Darstellung nennt für die Fürsprache von 1530 neben Gritti auch den Markgrafen von Mantua. Die Vorgeschichte um eine Vermittlung des Geistlichen Pietro Vergerio und eine öffentliche Erklärung Aretinos vor Gritti im April 1530 ist sekundär vermittelt. <span class="refs"><a class="ref" href="#ref-45" aria-label="Nachweis 45">45</a><a class="ref" href="#ref-46" aria-label="Nachweis 46">46</a><a class="ref" href="#ref-59" aria-label="Nachweis 59">59</a><a class="ref" href="#ref-60" aria-label="Nachweis 60">60</a><a class="ref" href="#ref-61" aria-label="Nachweis 61">61</a><a class="ref" href="#ref-62" aria-label="Nachweis 62">62</a><a class="ref" href="#ref-63" aria-label="Nachweis 63">63</a><a class="ref" href="#ref-64" aria-label="Nachweis 64">64</a></span></p>
          </article>
        </div>

        <div class="voices-summary">
          <svg class="icon" aria-hidden="true"><use href="#i-info"/></svg>
          <p>Die Berichte stützen das Bild eines energischen, auf Wirkung bedachten Politikers. Sie zeigen ebenso, dass seine Entschlossenheit bei Gegnern als Missachtung gemeinsamer Verfahren ankam. Ein einheitliches Charakterurteil tragen sie nicht. <span class="refs"><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a></span></p>
        </div>

        <article class="family-panel surface-dark" id="alvise" aria-labelledby="alvise-title">
          <div class="family-panel__head">
            <p class="kicker kicker--gold"><span class="kicker__no">Familie</span> Ein eigener Handlungsspielraum</p>
            <h3 id="alvise-title" class="display display--medium">Nicht der Vater: <em>Alvise Gritti</em>.</h3>
            <p class="family-panel__lead">Andrea Gritti hatte mit einer griechischen Frau vier außerehelich geborene Söhne: Alvise, Giorgio, Lorenzo und Pietro. Vor allem Alvise gewann später im Osmanischen Reich eine eigene politische Rolle. Seine Geschichte gehört zur Familie – nicht als verlängerter Arm des Dogen.</p>
          </div>
          <div class="family-grid">
            <div class="prose">
              <p>Alvise Gritti wurde in Konstantinopel geboren. Weil er außerehelich geboren war, konnte er keine venezianische Amtslaufbahn einschlagen. Als Kaufmann und Vertrauter des Großwesirs Ibrahim Pascha gewann er Einfluss; er vermittelte in der ungarischen Frage zwischen der osmanischen Führung und europäischen Mächten und übernahm Aufgaben für János Szapolyai. Die Bezeichnung <em>Beyoğlu</em> – „Sohn des Herrn“ – wird in der Forschung mit seiner Stellung als Sohn des Dogen und mit dem späteren Namen des Stadtviertels verbunden. Sie betrifft Alvise, nicht Andrea. <span class="refs"><a class="ref" href="#ref-18" aria-label="Nachweis 18">18</a><a class="ref" href="#ref-20" aria-label="Nachweis 20">20</a><a class="ref" href="#ref-68" aria-label="Nachweis 68">68</a><a class="ref" href="#ref-69" aria-label="Nachweis 69">69</a><a class="ref" href="#ref-70" aria-label="Nachweis 70">70</a></span></p>
              <p>Sein Tod am 29. September 1534 in Medgyes, dem heutigen Mediaș, ist durch die detaillierte Rekonstruktion von Belagerung und Hinrichtung besser gestützt als die abweichende Angabe 1535 in einem knappen biografischen Eintrag. Auch das Urteil über seinen Charakter bleibt umstritten: Ältere Deutungen sehen in ihm vor allem einen eigennützigen Abenteurer, neuere einen Vermittler, dessen Laufbahn ohne die politischen und kulturellen Verbindungen zwischen Venedig und dem Osmanischen Reich nicht zu verstehen ist. <span class="refs"><a class="ref" href="#ref-18" aria-label="Nachweis 18">18</a><a class="ref" href="#ref-73" aria-label="Nachweis 73">73</a><a class="ref" href="#ref-69" aria-label="Nachweis 69">69</a></span></p>
              <p>Seine Rolle wird unterschiedlich gedeutet: als Teil einer gegen Karl V. gerichteten osmanisch-venezianischen Verständigung, als widersprüchliches Doppelspiel oder als Vermittlung in einer vernetzten Welt. Diese Lesarten betreffen Alvises eigene Interessen und Verantwortlichkeiten. Sie dürfen nicht ohne Weiteres als Beleg dafür dienen, dass Andrea im Dogenpalast seine Politik durch den Sohn lenkte. Für Andrea selbst enthält das überlieferte Material kein konkret nachgewiesenes, unmittelbar zitierbares osmanisches Urteil über seinen persönlichen Charakter. <span class="refs"><a class="ref" href="#ref-18" aria-label="Nachweis 18">18</a><a class="ref" href="#ref-33" aria-label="Nachweis 33">33</a><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-23" aria-label="Nachweis 23">23</a></span></p>
            </div>
            <aside class="family-facts" aria-labelledby="alvise-facts-title">
              <p class="family-facts__title" id="alvise-facts-title">Alvise Gritti</p>
              <dl>
                <div><dt>Geboren</dt><dd>in Konstantinopel</dd></div>
                <div><dt>Eltern</dt><dd>Andrea Gritti und eine griechische Frau; außerehelich geboren</dd></div>
                <div><dt>Stellung</dt><dd>Kaufmann; Vertrauter des Großwesirs Ibrahim Pascha</dd></div>
                <div><dt>Wirkung</dt><dd>Vermittler in der ungarischen Frage; Aufgaben für János Szapolyai</dd></div>
                <div><dt>Beiname</dt><dd><em>Beyoğlu</em> – „Sohn des Herrn“</dd></div>
                <div class="family-facts__death"><dt>Tod</dt><dd>29. September 1534 in Medgyes (heute Mediaș) <span>abweichend: 1535</span></dd></div>
              </dl>
              <p class="family-facts__foot">Nicht der Doge. Nicht der Bailo. Ein eigener Akteur zwischen den Höfen.</p>
            </aside>
          </div>
        </article>

        <div class="death-block" id="tod" aria-labelledby="tod-title">
          <div class="death-main">
            <header class="section-head section-head--compact">
              <p class="kicker kicker--simple">Ende Dezember 1538</p>
              <h3 id="tod-title" class="display display--medium">Der Tod und die <em>Aale</em>.</h3>
              <p>Gritti starb Ende Dezember 1538 im Alter von 83 Jahren. Die meisten einschlägigen Darstellungen nennen den 28. Dezember; andere biografische Einträge geben den 27. Dezember an. Da die Darstellungen zur Tagesabweichung keine unmittelbar vergleichbaren zeitgenössischen Belege liefern, sollte der 27. Dezember nicht als zweifelsfrei widerlegt gelten.</p>
            </header>
            <p>Bestattet wurde Gritti in San Francesco della Vigna; sein Nachfolger war Pietro Lando. Die Bestattungsriten werden von der Forschung auch als Antwort auf ein institutionelles Problem gelesen: Die Republik musste ihren verstorbenen gewählten Fürsten ehren und zugleich während des Interregnums die Fortdauer staatlicher Autorität sichtbar machen. Das Begräbnis gehört damit sowohl zur persönlichen Erinnerung an den Förderer der Kirche als auch zur öffentlichen Geschichte des Dogenamts. <span class="refs"><a class="ref" href="#ref-4" aria-label="Nachweis 4">4</a><a class="ref" href="#ref-16" aria-label="Nachweis 16">16</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-74" aria-label="Nachweis 74">74</a><a class="ref" href="#ref-42" aria-label="Nachweis 42">42</a><a class="ref" href="#ref-75" aria-label="Nachweis 75">75</a></span></p>
            <dl class="death-facts">
              <div><dt>28. Dezember 1538</dt><dd>breiter belegt</dd></div>
              <div><dt>27. Dezember 1538</dt><dd>abweichende Angabe; nicht zweifelsfrei widerlegt</dd></div>
              <div><dt>San Francesco della Vigna</dt><dd>Ort der Bestattung</dd></div>
              <div><dt>Pietro Lando</dt><dd>Nachfolger als Doge</dd></div>
            </dl>
          </div>

          <aside class="legend-card" aria-labelledby="aale-title">
            <div class="legend-card__head">
              <span class="badge badge--warning">Nicht gesichert · spätere Überlieferung</span>
              <svg class="icon" aria-hidden="true"><use href="#i-info"/></svg>
            </div>
            <h3 id="aale-title" class="display display--medium">Die Aale an <em>Heiligabend</em>.</h3>
            <p class="legend-card__claim">Spätere Darstellungen erzählen, Gritti habe am Heiligabend eine besonders üppige Mahlzeit mit Aalen gegessen und sei nach Verdauungsbeschwerden gestorben.</p>
            <p>In dieser Form ist die Geschichte über spätere Darstellungen vermittelt; eine unmittelbare medizinische oder zeitgenössische Bestätigung liegt dafür nicht vor. Sie sollte deshalb weder als gesicherte Todesursache noch als Schlüssel zu Grittis Persönlichkeit erzählt werden.</p>
            <p>Ihre Plausibilität hängt auch damit zusammen, dass andere Berichte ihn als Mann außerordentlichen Appetits darstellen und ihm Beziehungen zu mehreren Geliebten nachsagen. Die Wiederholung eines Charakterzugs ist jedoch kein Ersatz für unabhängige Bestätigung der einzelnen Episode. Die Überlieferung beschreibt Gritti zudem im Alter als von Gicht geplagt und bringt seine Beschwerden zeitweise mit dem Gedanken an einen Amtsverzicht in Verbindung. Auch das bleibt eine berichtete Möglichkeit – ein förmlich eingeleiteter Amtsverzicht ist nicht belegt. <span class="refs"><a class="ref" href="#ref-17" aria-label="Nachweis 17">17</a><a class="ref" href="#ref-67" aria-label="Nachweis 67">67</a><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a><a class="ref" href="#ref-66" aria-label="Nachweis 66">66</a></span></p>
            <hr>
            <p class="legend-card__small"><strong>Was ebenfalls nur vermittelt ist:</strong> Nicolò Barbarigo, ein früher Biograf Grittis, berichtet in der Vermittlung einer modernen Studie, der bereits bettlägerige Doge habe Gefallen an seiner eigenen Lobrede gefunden und besonders das Lob Bernardo Navageros geschätzt. Navageros Lob ist nicht dasselbe wie Barbarigos Bericht über Grittis Reaktion. Die Szene ist ein Hinweis auf ein Interesse am Nachruhm – kein gesicherter Zugang zu Grittis Gedanken. <span class="refs"><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a></span></p>
          </aside>
        </div>
      </div>
    </section>

    <section class="section section--dark balance" id="bilanz" aria-labelledby="bilanz-title">
      <div class="shell">
        <p class="kicker kicker--gold"><span class="kicker__no">Bilanz</span> Handlungsspielraum und Grenzen</p>
        <h2 id="bilanz-title" class="display">Die Republik berief ihn nicht einfach in die Stelle, deren Aufgaben er <em>teilweise</em> übernommen hatte.</h2>
        <div class="balance-grid">
          <article>
            <span class="balance-grid__no">01</span>
            <h3>Zugang</h3>
            <p>Was Gritti zunächst auszeichnete, war kein Amt, sondern Zugang: zu Informationen, zu Herrschern, zu Handelswegen. Nach 1492 machte er daraus eine politische Rolle – ohne dafür den Titel <em>Bailo</em> zu benötigen.</p>
          </article>
          <article>
            <span class="balance-grid__no">02</span>
            <h3>Verantwortung</h3>
            <p>Auf dem Festland verband er militärische, administrative und politische Aufgaben. Als Doge setzte er auf Vorsicht, um Kräfte und Handlungsspielraum der Republik zu erhalten – nicht auf Neutralität.</p>
          </article>
          <article>
            <span class="balance-grid__no">03</span>
            <h3>Grenzen</h3>
            <p>Seine Politik konnte die habsburgische Machtverschiebung nicht aufhalten und den Krieg von 1537 nicht verhindern. Im Inneren blieben die Ergebnisse konkret und begrenzt: Anwaltszulassung, Verwaltung, Bauvorhaben.</p>
          </article>
        </div>
        <div class="balance-foot">
          <p>Gerade die Unterschiede machen Gritti historisch greifbarer als die einprägsamsten Geschichten über seinen Appetit oder sein Sterbebett. Sanudos Lob, Priulis Angriff und Aretinos Dank bezeugen, wie verschieden ein militärischer Erfolg, ein politischer Machtanspruch und persönlicher Schutz gewertet wurden. <span class="refs"><a class="ref" href="#ref-8" aria-label="Nachweis 8">8</a><a class="ref" href="#ref-6" aria-label="Nachweis 6">6</a><a class="ref" href="#ref-1" aria-label="Nachweis 1">1</a></span></p>
          <a class="button button--gold" href="#chronologie">Die Daten im Überblick <svg class="icon" aria-hidden="true"><use href="#i-history"/></svg></a>
        </div>
      </div>
    </section>
    <section class="section section--sand" id="chronologie" aria-labelledby="chronologie-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker"><span class="kicker__no">Chronologie</span> 1453–1538</p>
          <h2 id="chronologie-title" class="display">Daten, die auseinandergehalten werden <em>müssen</em>.</h2>
          <p class="lead">Neunzehn Ereignisse vom Fall Konstantinopels bis zu Grittis Tod. Filtere nach Thema oder suche nach Personen, Orten und Jahren. Die Einträge markieren, was Kontext ist, was nicht Andrea betrifft und wo Datumsangaben abweichen.</p>
        </header>

        <div class="explorer explorer--timeline" aria-labelledby="timeline-tools-label">
          <div class="explorer__top">
            <h3 class="sr-only" id="timeline-tools-label">Zeitleiste durchsuchen und filtern</h3>
            <div class="search-field" role="search">
              <label class="sr-only" for="timeline-search">Zeitleiste durchsuchen</label>
              <svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>
              <input id="timeline-search" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Person, Ort oder Jahr suchen – z. B. „Padua“ oder „1537“" aria-describedby="timeline-help">
              <button class="search-clear" id="timeline-search-clear" type="button" aria-label="Zeitleisten-Suche leeren" hidden>
                <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
              </button>
            </div>
            <p class="explorer__help" id="timeline-help">Suche und Filter werden sofort angewendet. Die Nummerierung der Belege verweist auf den <a href="#quellen">Quellenapparat</a>.</p>
          </div>

          <div class="filter-row" role="group" aria-label="Zeitleiste nach Thema filtern">
            <button class="filter-chip" type="button" data-timeline-filter="all" aria-pressed="true">Alle <span class="filter-count">19</span></button>
            <button class="filter-chip" type="button" data-timeline-filter="konstantinopel" aria-pressed="false">Konstantinopel <span class="filter-count">7</span></button>
            <button class="filter-chip" type="button" data-timeline-filter="terraferma" aria-pressed="false">Terraferma <span class="filter-count">4</span></button>
            <button class="filter-chip" type="button" data-timeline-filter="dogat" aria-pressed="false">Dogat <span class="filter-count">3</span></button>
            <button class="filter-chip" type="button" data-timeline-filter="recht-kunst" aria-pressed="false">Recht &amp; Kunst <span class="filter-count">2</span></button>
            <button class="filter-chip" type="button" data-timeline-filter="familie" aria-pressed="false">Familie <span class="filter-count">3</span></button>
          </div>

          <div class="result-line">
            <p id="timeline-status" role="status" aria-live="polite">19 von 19 Ereignissen</p>
            <button class="text-button" id="timeline-reset" type="button" hidden>Suche und Filter zurücksetzen</button>
          </div>

          <ol class="timeline" id="timeline-list" aria-label="Zeitleiste Andrea Gritti, 1453 bis 1538"></ol>

          <div class="empty-state" id="timeline-empty" hidden>
            <span class="empty-state__mark" aria-hidden="true">?</span>
            <h3>Keine Ereignisse gefunden.</h3>
            <p>Versuche einen anderen Suchbegriff oder wähle eine andere Kategorie.</p>
            <button class="button button--primary" id="timeline-empty-reset" type="button">Alle Ereignisse anzeigen</button>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--paper" id="quellen" aria-labelledby="quellen-title">
      <div class="shell">
        <header class="section-head">
          <p class="kicker"><span class="kicker__no">Apparat</span> Quellen, Befunde, offene Fragen</p>
          <h2 id="quellen-title" class="display">Was wir wissen – und <em>woran</em> wir es messen.</h2>
          <p class="lead">Diese Biografie ist eine quellenkritische Synthese. Sie unterscheidet zwischen dem, was eine Quelle bezeugt, was über Forschung vermittelt ist und was erst spätere Erzählung hinzufügt.</p>
        </header>

        <div class="method-grid" aria-label="Vier Regeln der Quellenkritik">
          <article class="method-card">
            <span class="method-card__no">01</span>
            <h3>Zeitnähe ist nicht Neutralität.</h3>
            <p>Sanudo schrieb als Beobachter und Sammler, Aretino als Schützling, Bembo im Auftrag der Republik. Jede Perspektive hat einen Anlass.</p>
          </article>
          <article class="method-card">
            <span class="method-card__no">02</span>
            <h3>Vermittlung kenntlich machen.</h3>
            <p>Sanudos Lob und Priulis Vorwurf sind über Forschung vermittelt. „Teppiche“ und Aale sind überlieferte Einzelheiten, keine frei erfundenen Szenen – aber auch keine gesicherten Fakten.</p>
          </article>
          <article class="method-card">
            <span class="method-card__no">03</span>
            <h3>Nicht aus einem Namen eine Identität machen.</h3>
            <p>Der Eintrag „Andreas Gritti“ in einer Verteidigerliste genügt nicht, um den 1455 geborenen Andrea mit einem Kämpfer von 1453 zu identifizieren.</p>
          </article>
          <article class="method-card">
            <span class="method-card__no">04</span>
            <h3>Titel und Zahlen prüfen.</h3>
            <p><em>Bailo</em> ist nicht <em>orator</em>. 2.400 Dukaten Lösegeld sind nicht 24.000 Dukaten Geschäftsverlust. Der 20. Mai 1503 ist kein einfacher Ratifikationstag.</p>
          </article>
        </div>

        <div class="lead-sources">
          <div class="section-head section-head--compact">
            <p class="kicker kicker--simple">Leitquellen</p>
            <h3 class="display display--medium">Sechs Zugänge, die den <em>Kern</em> tragen.</h3>
            <p>Eine Auswahl der wichtigsten Stützen – für die Biografie, die Rechtspolitik, die Außenpolitik, den Tod und die beiden direktesten Zeugnisse.</p>
          </div>
          <div class="lead-source-grid">
            <article class="lead-source">
              <span class="lead-source__type">Nachschlagewerk · Biografie</span>
              <h4><a href="https://www.treccani.it/enciclopedia/andrea-gritti_(Dizionario-Biografico)/" target="_blank" rel="noopener noreferrer">Treccani: Andrea Gritti <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></h4>
              <p>Der biografische Leitbeleg des Dossiers – von der Herkunft über Konstantinopel bis zu Wahl, Dogat und Tod.</p>
              <span class="lead-source__refs">Nachweise [1], [3], [21]</span>
            </article>
            <article class="lead-source">
              <span class="lead-source__type">Forschung · Tod und Nachruhm</span>
              <h4><a href="http://www.rmoa.unina.it/5000/1/Legacy_Kohl-Cooper_Death.pdf" target="_blank" rel="noopener noreferrer">Tracy E. Cooper: On the Death of Great Men <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></h4>
              <p>Die Studie zum Tod, zu den Begräbnisfeiern und zu den konkurrierenden Stimmen über Grittis Nachruhm.</p>
              <span class="lead-source__refs">Nachweis [8]</span>
            </article>
            <article class="lead-source">
              <span class="lead-source__type">Forschung · Dogat und Außenpolitik</span>
              <h4><a href="https://doi.org/10.2307/2901454" target="_blank" rel="noopener noreferrer">Robert Finlay: Fabius Maximus in Venice <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></h4>
              <p>Die Studie zur „fabianischen“ Strategie Grittis, zur Liga von Cambrai und zu den Grenzen seiner Gleichgewichtspolitik.</p>
              <span class="lead-source__refs">Nachweis [5]</span>
            </article>
            <article class="lead-source">
              <span class="lead-source__type">Forschung · Recht und Verwaltung</span>
              <h4><a href="https://www.research.unipd.it/handle/11577/3456727" target="_blank" rel="noopener noreferrer">Studie zu den <em>Correzioni Gritti</em> <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></h4>
              <p>Der konkrete Kern der Rechtspolitik: Prüfung und Register für die Zulassung der <em>avvocati</em> im Jahr 1537.</p>
              <span class="lead-source__refs">Nachweis [7]</span>
            </article>
            <article class="lead-source">
              <span class="lead-source__type">Edition · <em>Relazione</em> 1503</span>
              <h4><a href="https://archive.org/stream/relazionideglia12albgoog/relazionideglia12albgoog_djvu.txt" target="_blank" rel="noopener noreferrer">Eugenio Albèri (Hrsg.): <cite>Relazioni degli ambasciatori veneti</cite> <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></h4>
              <p>Die gedruckte Überlieferung von Grittis Bericht vor dem Senat, Serie III, Band III, S. 1–44.</p>
              <span class="lead-source__refs">Nachweise [25], [24], [49]</span>
            </article>
            <article class="lead-source">
              <span class="lead-source__type">Edition · Brief</span>
              <h4><a href="https://it.wikisource.org/wiki/Pagina:Aretino,_Pietro_%E2%80%93_Il_primo_libro_delle_lettere,_1913_%E2%80%93_BEIC_1733141.djvu/36" target="_blank" rel="noopener noreferrer">Pietro Aretino: Brief XX an Andrea Gritti <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></h4>
              <p>Dank, Schutzversprechen und öffentliche Loyalität – 1538 im <cite>Primo libro delle lettere</cite> gedruckt.</p>
              <span class="lead-source__refs">Nachweise [46], [61], [63]</span>
            </article>
          </div>
        </div>

        <div class="all-sources" id="alle-nachweise">
          <div class="section-head section-head--compact">
            <p class="kicker kicker--simple">Vollständiger Apparat</p>
            <h3 class="display display--medium">Alle <em>75 Nachweise</em> – durchsuchbar.</h3>
            <p>Die Nummerierung folgt dem übergebenen Dossier. Mehrfachnummern führen teils auf dieselbe Studie in verschiedenen Zugängen – etwa [1], [3] und [21] zu Andrea Gritti oder [45] und [63] zu Martina Damiani. Das sind keine zusätzlichen unabhängigen Belege.</p>
          </div>

          <div class="explorer explorer--sources" aria-labelledby="source-tools-label">
            <div class="explorer__top">
              <h4 class="sr-only" id="source-tools-label">Quellen durchsuchen und filtern</h4>
              <div class="search-field" role="search">
                <label class="sr-only" for="sources-search">Quellen und Literatur durchsuchen</label>
                <svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>
                <input id="sources-search" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Titel, Person, Ort oder Stichwort suchen …" aria-describedby="sources-help">
                <button class="search-clear" id="sources-search-clear" type="button" aria-label="Quellen-Suche leeren" hidden>
                  <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
                </button>
              </div>
              <p class="explorer__help" id="sources-help">Die Kategorien beschreiben die Funktion im Apparat. Populäre und enzyklopädische Angebote dienen nur als Überblick; sie tragen keine strittigen Aussagen allein. Externe Links öffnen in einem neuen Tab.</p>
            </div>

            <div class="filter-row" role="group" aria-label="Quellen nach Art filtern">
              <button class="filter-chip" type="button" data-source-filter="all" aria-pressed="true">Alle <span class="filter-count" data-source-count="all">75</span></button>
              <button class="filter-chip" type="button" data-source-filter="forschung" aria-pressed="false">Forschung <span class="filter-count" data-source-count="forschung">36</span></button>
              <button class="filter-chip" type="button" data-source-filter="edition" aria-pressed="false">Quellen &amp; Editionen <span class="filter-count" data-source-count="edition">9</span></button>
              <button class="filter-chip" type="button" data-source-filter="lexikon" aria-pressed="false">Nachschlagewerke <span class="filter-count" data-source-count="lexikon">16</span></button>
              <button class="filter-chip" type="button" data-source-filter="ueberblick" aria-pressed="false">Überblick &amp; Populäres <span class="filter-count" data-source-count="ueberblick">14</span></button>
            </div>

            <div class="result-line">
              <p id="sources-status" role="status" aria-live="polite">75 Nachweise</p>
              <button class="text-button" id="sources-reset" type="button" hidden>Suche und Filter zurücksetzen</button>
            </div>

            <ul class="source-list" id="source-list" aria-label="Vollständige Nachweise und Literatur"></ul>

            <div class="empty-state" id="sources-empty" hidden>
              <span class="empty-state__mark" aria-hidden="true">?</span>
              <h4>Keine Nachweise gefunden.</h4>
              <p>Prüfe die Schreibweise oder wähle eine andere Kategorie.</p>
              <button class="button button--primary" id="sources-empty-reset" type="button">Alle Nachweise anzeigen</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--install" id="app" aria-labelledby="app-title">
      <div class="shell">
        <div class="install-layout">
          <div class="install-copy">
            <p class="kicker kicker--gold"><span class="kicker__no">PWA</span> Offline mitnehmen</p>
            <h2 id="app-title" class="display">Das Dossier in der <em>Hosentasche</em>.</h2>
            <p class="lead lead--light">Installiere diese Website als App. Sie startet ohne Browserleiste, speichert Texte, Porträt und Schriften im Offline-Cache und braucht keinen App-Store.</p>
            <ul class="install-features">
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Offline lesbar:</strong> alle Kapitel, die Zeitleiste, die Quellenliste und die Gestaltung – auch ohne Netz.</span></li>
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Kein Konto, kein Tracking:</strong> keine externen Skripte, keine Werbung, keine Datensammlung.</span></li>
              <li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span><strong>Eigener Start:</strong> Icon auf dem Home-Bildschirm, Standalone-Fenster und ein Update-Hinweis bei neuen Versionen.</span></li>
            </ul>
            <div class="install-actions">
              <button class="button button--gold js-install" id="install-section" type="button" aria-label="App installieren">
                <svg class="icon" aria-hidden="true"><use href="#i-install"/></svg>
                <span data-install-label>App installieren</span>
              </button>
              <span class="install-note">Kostenlos · kein Konto · keine Tracker</span>
            </div>
            <p class="install-hint" id="install-hint" role="status" aria-live="polite">Auf Android und Desktop öffnet der Button den Installationsdialog des Browsers, sobald die App installierbar ist. Auf dem iPhone erscheint die Anleitung.</p>
          </div>

          <aside class="ios-guide" aria-labelledby="ios-title">
            <div class="ios-guide__head">
              <span class="ios-guide__icon" aria-hidden="true"><svg class="icon"><use href="#i-phone"/></svg></span>
              <div>
                <p class="eyebrow">iPhone &amp; iPad</p>
                <h3 id="ios-title">In vier Schritten zum Home-Bildschirm</h3>
              </div>
            </div>
            <ol class="ios-steps">
              <li>
                <span class="ios-steps__no">1</span>
                <div><strong>In Safari öffnen</strong><p>Die Seite in Safari laden – nicht im In-App-Browser von Instagram, Facebook oder anderen Apps.</p></div>
              </li>
              <li>
                <span class="ios-steps__no">2</span>
                <div><strong>Teilen antippen</strong><p>Auf das Teilen-Symbol tippen: ein Quadrat mit einem Pfeil nach oben.</p></div>
              </li>
              <li>
                <span class="ios-steps__no">3</span>
                <div><strong>„Zum Home-Bildschirm“ wählen</strong><p>Im Menü nach unten scrollen und den Eintrag auswählen.</p></div>
              </li>
              <li>
                <span class="ios-steps__no">4</span>
                <div><strong>„Hinzufügen“ bestätigen</strong><p>Die App erscheint mit eigenem Icon auf dem Home-Bildschirm und startet im Standalone-Modus.</p></div>
              </li>
            </ol>
            <p class="ios-guide__note"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg><span>Auf Android und Desktop heißt der Menüpunkt je nach Browser „App installieren“, „Zum Startbildschirm hinzufügen“ oder „Diese Seite als App installieren“.</span></p>
          </aside>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer" id="footer">
    <div class="shell footer__grid">
      <div class="footer__brand">
        <img src="./icon.svg" alt="" width="54" height="54">
        <div>
          <p class="footer__name">Andrea Gritti</p>
          <p class="footer__tagline">Kaufmann. Diplomat. Doge. <span>Venedig 1455–1538.</span></p>
        </div>
      </div>
      <nav class="footer__nav" aria-label="Fußzeilennavigation">
        <div>
          <p class="footer__nav-title">Lesen</p>
          <a href="#leben">Herkunft</a>
          <a href="#konstantinopel">Konstantinopel</a>
          <a href="#terraferma">Terraferma</a>
          <a href="#dogat">Dogat &amp; Reformen</a>
          <a href="#kunst">Renovatio urbis</a>
        </div>
        <div>
          <p class="footer__nav-title">Vertiefen</p>
          <a href="#stimmen">Stimmen &amp; Familie</a>
          <a href="#bilanz">Bilanz</a>
          <a href="#chronologie">Chronologie</a>
          <a href="#quellen">Quellen</a>
          <a href="#app">App installieren</a>
        </div>
      </nav>
    </div>
    <div class="shell footer__bottom">
      <div class="footer__colophon">
        <p><strong>Redaktionsstand:</strong> Dezember 2026 · Version 1.0.0 · unabhängiges, nicht-kommerzielles Bildungsprojekt.</p>
        <p><strong>Porträt:</strong> Tizian, <cite>Doge Andrea Gritti</cite>, um 1546/1550. National Gallery of Art, Washington, Samuel H. Kress Collection, 1961.9.45. Public Domain. <a href="https://www.nga.gov/artworks/46144-doge-andrea-gritti" target="_blank" rel="noopener noreferrer">Bildnachweis <svg class="icon icon--tiny" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a></p>
        <p><strong>Schriften:</strong> Cormorant Garamond, Lora, Source Sans 3 – lokal eingebunden unter SIL Open Font License 1.1 (<a href="./assets/fonts/OFL-Cormorant-Garamond.txt" target="_blank" rel="noopener">Cormorant</a> · <a href="./assets/fonts/OFL-Lora.txt" target="_blank" rel="noopener">Lora</a> · <a href="./assets/fonts/OFL-Source-Sans-3.txt" target="_blank" rel="noopener">Source Sans 3</a>).</p>
        <p class="footer__disclaimer">Externe Quellenlinks führen zu den jeweiligen Anbietern; für deren Inhalte und Verfügbarkeit sind diese verantwortlich. Die Website setzt keine Cookies, keine Tracker und keine externen Skripte ein. Historische Zitate sind, wo nötig, als vermittelt gekennzeichnet.</p>
      </div>
      <a class="footer__top" href="#start"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up"/></svg> Nach oben</a>
    </div>
  </footer>

  <nav class="bottom-nav" aria-label="Schnellnavigation">
    <a href="#start" aria-current="location">
      <svg class="icon" aria-hidden="true"><use href="#i-home"/></svg>
      <span>Start</span>
    </a>
    <a href="#leben">
      <svg class="icon" aria-hidden="true"><use href="#i-book"/></svg>
      <span>Leben</span>
    </a>
    <a href="#dogat">
      <svg class="icon" aria-hidden="true"><use href="#i-crown"/></svg>
      <span>Dogat</span>
    </a>
    <a href="#chronologie">
      <svg class="icon" aria-hidden="true"><use href="#i-history"/></svg>
      <span>Chronik</span>
    </a>
    <a href="#quellen">
      <svg class="icon" aria-hidden="true"><use href="#i-archive"/></svg>
      <span>Quellen</span>
    </a>
  </nav>

  <dialog class="dialog menu-dialog" id="menu-dialog" aria-labelledby="menu-title">
    <div class="dialog__panel menu-panel">
      <div class="dialog__head">
        <div>
          <p class="eyebrow">Navigation</p>
          <h2 id="menu-title">Wohin möchtest du?</h2>
        </div>
        <button class="icon-button dialog__close" type="button" data-dialog-close aria-label="Menü schließen">
          <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
        </button>
      </div>

      <div class="menu-groups">
        <div class="menu-group">
          <p class="menu-group__title">Einstieg</p>
          <a class="menu-link" href="#start"><span class="menu-link__no">00</span><span><strong>Start</strong><small>Die Biografie und das Porträt</small></span></a>
          <a class="menu-link" href="#ueberblick"><span class="menu-link__no">Auftakt</span><span><strong>Drei Klarstellungen</strong><small>1453, 1492 und 1503</small></span></a>
          <a class="menu-link" href="#bilanz"><span class="menu-link__no">Fazit</span><span><strong>Bilanz</strong><small>Handlungsspielraum und Grenzen</small></span></a>
        </div>
        <div class="menu-group menu-group--chapters">
          <p class="menu-group__title">Die sechs Kapitel</p>
          <a class="menu-link" href="#leben"><span class="menu-link__no">01</span><span><strong>Herkunft und 1453-Mythos</strong><small>Vom Patrizierhaus an den Bosporus</small></span></a>
          <a class="menu-link" href="#konstantinopel"><span class="menu-link__no">02</span><span><strong>Kaufmann, Vertreter, <em>orator</em></strong><small>Rollen in Konstantinopel</small></span></a>
          <a class="menu-link" href="#terraferma"><span class="menu-link__no">03</span><span><strong>Terraferma</strong><small>Krieg, Gefangenschaft, Padua</small></span></a>
          <a class="menu-link" href="#dogat"><span class="menu-link__no">04</span><span><strong>Dogat und Reformen</strong><small>Vorsicht, Recht, Verwaltung</small></span></a>
          <a class="menu-link" href="#kunst"><span class="menu-link__no">05</span><span><strong><em>Renovatio urbis</em></strong><small>Kunst und Öffentlichkeit</small></span></a>
          <a class="menu-link" href="#stimmen"><span class="menu-link__no">06</span><span><strong>Stimmen und Familie</strong><small>Sanudo, Priuli, Bembo, Aretino, Alvise</small></span></a>
        </div>
        <div class="menu-group">
          <p class="menu-group__title">Anhang</p>
          <a class="menu-link" href="#chronologie"><span class="menu-link__no">Zeit</span><span><strong>Chronologie</strong><small>1453–1538, filterbar</small></span></a>
          <a class="menu-link" href="#quellen"><span class="menu-link__no">Apparat</span><span><strong>Quellen &amp; Literatur</strong><small>75 Nachweise, durchsuchbar</small></span></a>
          <a class="menu-link" href="#app"><span class="menu-link__no">PWA</span><span><strong>App installieren</strong><small>Offline lesen auf iOS und Android</small></span></a>
        </div>
      </div>
      <p class="menu-foot">Tipp: Die <a href="#app">installierte App</a> funktioniert auch ohne Internetverbindung.</p>
    </div>
  </dialog>

  <dialog class="dialog install-dialog" id="install-dialog" aria-labelledby="install-dialog-title" aria-describedby="install-dialog-intro">
    <div class="dialog__panel install-dialog__panel">
      <div class="dialog__head">
        <div>
          <p class="eyebrow">Home-Bildschirm</p>
          <h2 id="install-dialog-title">App installieren</h2>
        </div>
        <button class="icon-button dialog__close" type="button" data-dialog-close aria-label="Installationsanleitung schließen">
          <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
        </button>
      </div>
      <p class="install-dialog__intro" id="install-dialog-intro">Dein Browser hat gerade keinen Installationsdialog angeboten. Kein Problem – mit diesen Schritten bekommst du die Biografie trotzdem auf den Home-Bildschirm.</p>
      <div class="install-dialog__grid">
        <section class="platform-guide platform-guide--ios" data-platform-guide="ios" tabindex="-1" aria-labelledby="guide-ios-title">
          <h3 id="guide-ios-title"><span class="platform-guide__icon" aria-hidden="true"><svg class="icon"><use href="#i-phone"/></svg></span> iPhone &amp; iPad</h3>
          <ol>
            <li><strong>In Safari öffnen.</strong> Nicht im In-App-Browser von Instagram, Facebook oder anderen Apps.</li>
            <li><strong>Auf „Teilen“ tippen</strong> – das Quadrat mit dem Pfeil nach oben.</li>
            <li><strong>„Zum Home-Bildschirm“ wählen</strong> und im Menü gegebenenfalls nach unten scrollen.</li>
            <li><strong>„Hinzufügen“ bestätigen.</strong> Fertig: Das Icon erscheint auf dem Home-Bildschirm.</li>
          </ol>
          <p class="platform-guide__note">Kurzweg: <strong>Teilen → Zum Home-Bildschirm → Hinzufügen</strong>.</p>
        </section>
        <section class="platform-guide platform-guide--other" data-platform-guide="other" tabindex="-1" aria-labelledby="guide-other-title">
          <h3 id="guide-other-title"><span class="platform-guide__icon" aria-hidden="true"><svg class="icon"><use href="#i-desktop"/></svg></span> Android &amp; Desktop</h3>
          <ol>
            <li><strong>Browsermenü öffnen:</strong> bei Chrome und Edge das Dreipunkt- oder Drei-Punkte-Menü oben rechts.</li>
            <li><strong>Installieren wählen:</strong> „App installieren“, „Diese Seite als App installieren“ oder „Zum Startbildschirm hinzufügen“.</li>
            <li><strong>Bestätigen:</strong> Die Website erscheint als eigenständige App mit Icon – ohne App-Store.</li>
          </ol>
          <p class="platform-guide__note">Je nach Browser und Gerät können die Bezeichnungen abweichen. Der native Installationsdialog erscheint, sobald die Seite installierbar ist.</p>
        </section>
      </div>
      <p class="install-dialog__privacy"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg><span>Die Installation ist auf GitHub Pages über HTTPS möglich. Die App speichert die Seiten lokal im Browser; ein Konto oder eine Anmeldung ist nicht nötig.</span></p>
      <div class="dialog__actions">
        <button class="button button--primary" type="button" data-dialog-close>Verstanden</button>
      </div>
    </div>
  </dialog>

  <aside class="update-banner" id="update-banner" role="status" aria-live="polite" hidden>
    <div class="update-banner__text">
      <strong>Neue Version verfügbar.</strong>
      <span>Die aktualisierte Biografie kann jetzt geladen werden.</span>
    </div>
    <button class="button button--primary update-banner__action" id="update-now" type="button">Jetzt aktualisieren</button>
    <button class="icon-button update-banner__close" id="update-dismiss" type="button" aria-label="Update-Hinweis schließen">
      <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
    </button>
  </aside>

  <script src="./app.js" defer></script>
</body>
</html>
`````

## 2. `styles.css`

*Das komplette Designsystem inklusive Dark/Light-Mode, Responsive und Druckansicht.*

`````css
/* ==========================================================================
   Andrea Gritti – quellenkritische Biografie
   Designsystem: venezianisches Rot, Gold, Pergament und Dunkelgrau.
   Reines CSS, keine Build-Tools, alle Pfade relativ.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Lokale Schriften (SIL Open Font License 1.1, Lizenzen in assets/fonts)
   -------------------------------------------------------------------------- */
@font-face {
  font-family: "Cormorant Garamond";
  src: url("./assets/fonts/cormorant-garamond.woff2") format("woff2");
  font-style: normal;
  font-weight: 500 700;
  font-display: swap;
}
@font-face {
  font-family: "Cormorant Garamond";
  src: url("./assets/fonts/cormorant-garamond-italic.woff2") format("woff2");
  font-style: italic;
  font-weight: 500 600;
  font-display: swap;
}
@font-face {
  font-family: "Lora";
  src: url("./assets/fonts/lora.woff2") format("woff2");
  font-style: normal;
  font-weight: 400 600;
  font-display: swap;
}
@font-face {
  font-family: "Lora";
  src: url("./assets/fonts/lora-italic.woff2") format("woff2");
  font-style: italic;
  font-weight: 400 500;
  font-display: swap;
}
@font-face {
  font-family: "Source Sans 3";
  src: url("./assets/fonts/source-sans-3.woff2") format("woff2");
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
}

/* --------------------------------------------------------------------------
   2. Tokens – Licht und Dunkel
   -------------------------------------------------------------------------- */
:root {
  color-scheme: light;
  --brand: #7A1C1C;
  --brand-deep: #5A1215;
  --brand-bright: #9B2D27;
  --gold: #C5A059;
  --gold-bright: #E4C88C;
  --gold-deep: #A27D42;

  --paper: #F3EBDD;
  --paper-soft: #FBF7EE;
  --sand: #EADFCB;
  --card: #FAF5EA;
  --surface: #EFE5D2;
  --ink: #2B221D;
  --ink-soft: #44382F;
  --muted: #6B5B4B;
  --line: rgba(72, 46, 27, 0.16);
  --line-strong: rgba(72, 46, 27, 0.3);
  --accent: #7A1C1C;
  --heading-accent: #8D2A25;
  --focus: #8D2A25;
  --header-bg: rgba(249, 243, 231, 0.9);
  --nav-bg: rgba(250, 245, 234, 0.95);
  --nav-active-bg: rgba(122, 28, 28, 0.075);
  --field-bg: #FBF7EE;
  --target-bg: #F2E3C9;
  --ref-bg: rgba(122, 28, 28, 0.065);
  --ref-ink: #6E1A1C;
  --selection-bg: #7A1C1C;
  --selection-ink: #FFF7E8;
  --panel-dark: #2A211C;
  --shadow: 0 14px 46px rgba(50, 30, 17, 0.09);
  --shadow-soft: 0 5px 22px rgba(50, 30, 17, 0.055);
  --hero-text: #F8EFDF;
  --hero-muted: #D9C7AB;
  --hero-line: rgba(236, 213, 166, 0.25);
  --hero-line-strong: rgba(236, 213, 166, 0.44);
  --hero-gold: #E8CB90;
  --hero-ink-soft: #EFE0C8;

  --font-display: "Cormorant Garamond", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  --font-body: "Lora", "Iowan Old Style", Georgia, "Times New Roman", serif;
  --font-ui: "Source Sans 3", "Segoe UI", system-ui, -apple-system, sans-serif;

  --shell-max: 1240px;
  --gutter: clamp(1.15rem, 4.2vw, 3rem);
  --section-space: clamp(4.2rem, 8.5vw, 8.5rem);
  --radius: 16px;
  --radius-small: 10px;
}

[data-theme="dark"] {
  color-scheme: dark;
  --paper: #171310;
  --paper-soft: #1D1814;
  --sand: #14110F;
  --card: #221C17;
  --surface: #251F1A;
  --ink: #F0E6D5;
  --ink-soft: #E0D2BC;
  --muted: #B9AA96;
  --line: rgba(223, 196, 145, 0.17);
  --line-strong: rgba(223, 196, 145, 0.36);
  --accent: #DEBC7E;
  --heading-accent: #E4C589;
  --focus: #E7C98F;
  --header-bg: rgba(23, 19, 16, 0.9);
  --nav-bg: rgba(24, 20, 17, 0.96);
  --nav-active-bg: rgba(222, 188, 126, 0.11);
  --field-bg: #1D1814;
  --target-bg: #2A2119;
  --ref-bg: rgba(222, 188, 126, 0.11);
  --ref-ink: #EBCF99;
  --selection-bg: #D8B578;
  --selection-ink: #1D1611;
  --panel-dark: #1C1612;
  --shadow: 0 18px 56px rgba(0, 0, 0, 0.42);
  --shadow-soft: 0 8px 26px rgba(0, 0, 0, 0.3);
}

/* --------------------------------------------------------------------------
   3. Reset und Grundlagen
   -------------------------------------------------------------------------- */
*,
*::before,
*::after { box-sizing: border-box; }

[hidden] { display: none !important; }

html {
  scroll-behavior: smooth;
  scroll-padding-top: 72px;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: clamp(1rem, 0.965rem + 0.16vw, 1.075rem);
  line-height: 1.73;
  font-kerning: normal;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
  transition: background-color 0.25s ease, color 0.25s ease;
}

body::selection { background: var(--selection-bg); color: var(--selection-ink); }
::selection { background: var(--selection-bg); color: var(--selection-ink); }

h1, h2, h3, h4, h5, h6, p, figure, blockquote, dl, dd, ol, ul { margin: 0; }
ol, ul { padding: 0; list-style: none; }
img, picture, svg, video { max-width: 100%; }
img { display: block; height: auto; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
button, a { -webkit-tap-highlight-color: transparent; }
a { color: var(--accent); text-decoration-color: color-mix(in srgb, var(--accent) 55%, transparent); text-underline-offset: 0.18em; text-decoration-thickness: 1px; }
a:hover { color: var(--ink); }
cite, em, i { font-style: italic; }
strong { font-weight: 600; }
hr { border: 0; border-top: 1px solid var(--line); margin: 1.4rem 0; }
[lang="it"] { quotes: "„" "“" "‚" "‘"; }

:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 4px;
  border-radius: 3px;
}

.sr-only {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border: 0 !important;
}

.svg-sprite { position: absolute; width: 0; height: 0; overflow: hidden; }

.icon {
  width: 1.25em;
  height: 1.25em;
  flex: 0 0 auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.icon--tiny { width: 0.9em; height: 0.9em; stroke-width: 2; display: inline-block; vertical-align: -0.08em; }

.skip-link {
  position: fixed;
  top: 0.65rem;
  left: 0.75rem;
  z-index: 300;
  padding: 0.7rem 1rem;
  background: var(--brand);
  color: #FFF8EC;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 0.9rem;
  border-radius: 6px;
  text-decoration: none;
  transform: translateY(-180%);
  transition: transform 0.2s ease;
}
.skip-link:focus { transform: translateY(0); color: #FFF8EC; }

.shell {
  width: 100%;
  max-width: calc(var(--shell-max) + 2 * var(--gutter));
  margin-inline: auto;
  padding-inline: var(--gutter);
}

/* --------------------------------------------------------------------------
   4. Typografie und Textbausteine
   -------------------------------------------------------------------------- */
.display {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2.75rem, 5.5vw, 5rem);
  line-height: 0.99;
  letter-spacing: -0.024em;
  color: var(--ink);
  text-wrap: balance;
  hyphens: none;
}
.display em {
  font-style: italic;
  font-weight: 500;
  color: var(--heading-accent);
  letter-spacing: -0.012em;
}
.display--medium { font-size: clamp(2.15rem, 3.9vw, 3.45rem); line-height: 1.03; }
.display--small { font-size: clamp(2rem, 3.3vw, 2.95rem); }

.eyebrow,
.kicker {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 0.73rem;
  line-height: 1.5;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
}
.kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1.25rem;
}
.kicker__no {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 1.75rem;
  padding: 0.16rem 0.65rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--card);
  color: var(--ink-soft);
  font-size: 0.64rem;
  letter-spacing: 0.1em;
  white-space: nowrap;
}
.kicker--gold { color: var(--gold-bright); }
.kicker--gold .kicker__no { background: rgba(255, 255, 255, 0.06); color: #F4E4C6; border-color: rgba(228, 200, 140, 0.36); }
.kicker--simple .kicker__no { display: none; }
.kicker--simple { margin-bottom: 0.9rem; }

.lead {
  margin-top: 1.5rem;
  font-family: var(--font-body);
  font-size: clamp(1.13rem, 1.45vw, 1.34rem);
  line-height: 1.64;
  color: var(--ink-soft);
  max-width: 64ch;
  text-wrap: pretty;
}
.lead--small { font-size: clamp(1.03rem, 1.2vw, 1.13rem); color: var(--muted); }
.lead--light { color: #F3E5CE; }

.section {
  position: relative;
  padding-block: var(--section-space);
  background: var(--paper);
  color: var(--ink);
  overflow: clip;
}
.section--paper {
  background-color: var(--paper);
  background-image:
    radial-gradient(ellipse at 9% 0%, rgba(255, 255, 255, 0.45), transparent 33%),
    radial-gradient(ellipse at 94% 82%, rgba(122, 28, 28, 0.045), transparent 31%);
}
.section--sand {
  background-color: var(--sand);
  background-image:
    radial-gradient(ellipse at 92% 4%, rgba(255, 255, 255, 0.34), transparent 32%),
    radial-gradient(ellipse at 5% 92%, rgba(122, 28, 28, 0.04), transparent 34%);
}
[data-theme="dark"] .section--paper,
[data-theme="dark"] .section--sand {
  background-image:
    radial-gradient(ellipse at 10% 0%, rgba(227, 198, 140, 0.055), transparent 34%),
    radial-gradient(ellipse at 92% 86%, rgba(122, 28, 28, 0.15), transparent 38%);
}
.section--dark {
  background-color: var(--panel-dark);
  color: #F4EBDD;
  --ink: #F4EBDD;
  --ink-soft: #E9DDCB;
  --muted: #C9BAA4;
  --line: rgba(233, 207, 154, 0.2);
  --line-strong: rgba(233, 207, 154, 0.4);
  --card: rgba(255, 255, 255, 0.052);
  --surface: rgba(255, 255, 255, 0.07);
  --accent: #E1C080;
  --heading-accent: #E6C788;
  --focus: #F5DEAD;
  --ref-bg: rgba(229, 197, 135, 0.13);
  --ref-ink: #F0D29A;
  --selection-bg: #E4C482;
  --selection-ink: #1A1410;
  background-image:
    radial-gradient(ellipse at 86% 8%, rgba(197, 160, 89, 0.14), transparent 38%),
    radial-gradient(ellipse at 6% 95%, rgba(122, 28, 28, 0.22), transparent 42%);
}
.section--dark::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.4;
  background-image: repeating-linear-gradient(90deg, transparent 0 128px, rgba(233, 207, 154, 0.045) 128px 129px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 70%);
  mask-image: linear-gradient(to bottom, #000, transparent 70%);
}
.section--red {
  background-color: #711A1C;
  background-image:
    radial-gradient(ellipse at 82% 12%, rgba(232, 196, 126, 0.21), transparent 40%),
    radial-gradient(ellipse at 4% 94%, rgba(32, 7, 8, 0.35), transparent 46%),
    linear-gradient(140deg, #551114 0%, #711A1C 45%, #7A1C1C 100%);
  color: #F8EFDF;
  --ink: #F8EFDF;
  --ink-soft: #F0E2CC;
  --muted: #D9C8AD;
  --line: rgba(237, 212, 163, 0.24);
  --line-strong: rgba(237, 212, 163, 0.44);
  --card: rgba(35, 8, 9, 0.32);
  --surface: rgba(255, 255, 255, 0.075);
  --accent: #EDD098;
  --heading-accent: #F0D59E;
  --focus: #F8E5B9;
  --ref-bg: rgba(237, 208, 152, 0.14);
  --ref-ink: #F5DDAE;
  --selection-bg: #EBD096;
  --selection-ink: #26150F;
  background-size: cover;
}
.section--red::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: repeating-linear-gradient(90deg, transparent 0 128px, rgba(241, 216, 168, 0.04) 128px 129px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 65%);
  mask-image: linear-gradient(to bottom, #000, transparent 65%);
}
.section > .shell { position: relative; z-index: 1; }

.section-head { max-width: 860px; margin-bottom: clamp(2.4rem, 4.8vw, 4.2rem); }
.section-head--compact { margin-bottom: clamp(1.6rem, 2.8vw, 2.4rem); }
.section-head .lead + .prose,
.section-head .lead + p { margin-top: 1.2rem; }

.prose { max-width: 72ch; }
.prose--wide { max-width: 76ch; }
.prose p { margin-bottom: 1.25em; text-wrap: pretty; }
.prose p:last-child { margin-bottom: 0; }
.prose > p:first-child:not(.dropcap) { margin-top: 0; }
.prose-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(230px, 0.65fr);
  gap: clamp(2rem, 5vw, 5.2rem);
  align-items: start;
  margin-bottom: clamp(2.6rem, 5vw, 4.5rem);
}
.prose-grid--dark { margin-bottom: clamp(2.4rem, 4vw, 3.5rem); }
.prose-grid--red { margin-bottom: clamp(2.6rem, 5vw, 4.2rem); }

.dropcap::first-letter {
  float: left;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 4.45em;
  line-height: 0.73;
  padding-right: 0.09em;
  padding-top: 0.07em;
  color: var(--heading-accent);
}

.margin-note,
.side-facts {
  position: sticky;
  top: 108px;
  padding: 1.35rem 1.35rem 1.3rem;
  border: 1px solid var(--line);
  border-top: 2px solid var(--accent);
  border-radius: 2px 14px 2px 14px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
  font-size: 0.92rem;
  line-height: 1.68;
  color: var(--muted);
}
.margin-note__title,
.side-facts__title {
  margin-bottom: 0.65rem;
  font-family: var(--font-ui);
  font-size: 0.71rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.margin-note p + p { margin-top: 0.75rem; }
.margin-note strong { color: var(--ink); }
.margin-note--dark { background: var(--card); border-color: var(--line); border-top-color: var(--accent); color: var(--muted); }
.margin-note--red { background: var(--card); border-color: var(--line); border-top-color: var(--accent); color: var(--muted); }
.margin-note--red strong { color: var(--ink); }

.side-facts dl { display: grid; gap: 0.8rem; }
.side-facts dl > div { padding-top: 0.75rem; border-top: 1px solid var(--line); }
.side-facts dl > div:first-child { border-top: 0; padding-top: 0; }
.side-facts dt {
  font-family: var(--font-ui);
  font-size: 0.67rem;
  font-weight: 600;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.16rem;
}
.side-facts dd { color: var(--ink-soft); }
.side-facts__source { margin-top: 1rem; font-family: var(--font-ui); font-size: 0.72rem; color: var(--muted); }

.pull-note {
  position: relative;
  margin: 2.3rem 0;
  padding: 1.6rem 1.8rem 1.5rem 2rem;
  border-left: 3px solid var(--gold);
  background: linear-gradient(90deg, rgba(197, 160, 89, 0.115), transparent 86%);
  border-radius: 0 12px 12px 0;
}
.pull-note__mark {
  position: absolute;
  left: 0.55rem;
  top: 0.3rem;
  font-family: var(--font-display);
  font-size: 2.8rem;
  line-height: 1;
  color: var(--gold-deep);
  opacity: 0.72;
}
.pull-note p {
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 2.2vw, 1.85rem);
  line-height: 1.24;
  font-weight: 500;
  color: var(--ink);
  margin: 0 0 0.65rem;
}
.pull-note cite { font-family: var(--font-ui); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); font-style: normal; }

/* Quellenverweise im Fließtext */
.refs {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.15rem;
  vertical-align: baseline;
  margin-left: 0.3rem;
  line-height: 1.4;
}
.refs__label {
  margin-right: 0.16rem;
  font-family: var(--font-ui);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--muted);
}
.ref {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.45em;
  height: 1.45em;
  padding: 0 0.28em;
  border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
  border-radius: 999px;
  background: var(--ref-bg);
  color: var(--ref-ink);
  font-family: var(--font-ui);
  font-size: 0.64rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-decoration: none;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}
.ref:hover, .ref:focus-visible { background: var(--accent); color: #211710; border-color: var(--accent); }
.section--paper .ref:hover, .section--paper .ref:focus-visible,
.section--sand .ref:hover, .section--sand .ref:focus-visible { color: #FFF7E8; }

/* Badges */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  width: fit-content;
  padding: 0.3rem 0.62rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font-family: var(--font-ui);
  font-size: 0.64rem;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-soft);
  background: var(--card);
  white-space: nowrap;
}
.badge--tradition { color: #75410F; border-color: rgba(153, 98, 34, 0.35); background: rgba(197, 160, 89, 0.14); }
[data-theme="dark"] .badge--tradition { color: #F0CB89; border-color: rgba(232, 196, 126, 0.36); background: rgba(197, 160, 89, 0.1); }
.badge--source { color: var(--accent); border-color: color-mix(in srgb, var(--accent) 34%, transparent); background: var(--ref-bg); }
.badge--formal { color: #2E5B3C; border-color: rgba(47, 101, 65, 0.32); background: rgba(79, 139, 91, 0.1); }
[data-theme="dark"] .badge--formal { color: #B1DDBA; border-color: rgba(127, 192, 143, 0.32); background: rgba(79, 139, 91, 0.12); }
.badge--gold { color: #F1D9A4; border-color: rgba(236, 207, 149, 0.42); background: rgba(255, 255, 255, 0.06); }
.badge--warning { color: #7A1C1C; border-color: rgba(153, 45, 39, 0.35); background: rgba(185, 67, 55, 0.11); }
[data-theme="dark"] .badge--warning { color: #F1B8A8; border-color: rgba(239, 170, 148, 0.36); background: rgba(164, 61, 47, 0.16); }

/* Schaltflächen und Links */
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0.8rem 1.3rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-family: var(--font-ui);
  font-size: 0.91rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0.015em;
  text-decoration: none;
  text-align: center;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}
.button .icon { width: 1.1em; height: 1.1em; stroke-width: 1.9; transition: transform 0.2s ease; }
.button:hover { transform: translateY(-2px); }
.button:hover .icon { transform: translateX(2px); }
.button--gold {
  background: linear-gradient(135deg, #EDD198 0%, #D2AC68 58%, #C39A55 100%);
  color: #24170F;
  border-color: rgba(255, 246, 219, 0.32);
  box-shadow: 0 8px 24px rgba(38, 17, 7, 0.2);
}
.button--gold:hover { color: #1D120B; background: linear-gradient(135deg, #F4DBA9 0%, #DCB875 58%, #CCA462 100%); box-shadow: 0 12px 28px rgba(38, 17, 7, 0.25); }
.button--ghost-light { background: transparent; color: #F4E7D1; border-color: rgba(241, 219, 178, 0.48); }
.button--ghost-light:hover { color: #FFF9EB; background: rgba(255, 255, 255, 0.09); border-color: #E8C98B; }
.button--primary { background: var(--brand); color: #FFF7E8; border-color: var(--brand); box-shadow: 0 8px 22px rgba(80, 20, 14, 0.18); }
.button--primary:hover { background: var(--brand-deep); border-color: var(--brand-deep); color: #FFF7E8; }

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-ui);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  border-bottom: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
  padding-bottom: 0.15rem;
  transition: color 0.2s ease, border-color 0.2s ease, gap 0.2s ease;
}
.text-link .icon { width: 1.05em; height: 1.05em; stroke-width: 1.9; }
.text-link:hover { color: var(--ink); border-color: var(--ink); gap: 0.62rem; }
.text-button {
  border: 0;
  background: transparent;
  padding: 0.25rem 0;
  font-family: var(--font-ui);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.text-button:hover { color: var(--ink); }
.btn-row { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; margin-top: 1.8rem; }
.meta-note { font-family: var(--font-ui); font-size: 0.74rem; color: var(--muted); letter-spacing: 0.015em; }
.pill-link {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  min-height: 40px;
  padding: 0.5rem 0.95rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--ink-soft);
  font-family: var(--font-ui);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.015em;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.pill-link .icon { width: 1.08em; height: 1.08em; color: var(--accent); }
.pill-link:hover { background: var(--card); border-color: var(--accent); color: var(--ink); }

/* --------------------------------------------------------------------------
   5. Kopfzeile und Navigation
   -------------------------------------------------------------------------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 80;
  background: var(--header-bg);
  -webkit-backdrop-filter: saturate(1.15) blur(16px);
  backdrop-filter: saturate(1.15) blur(16px);
  border-bottom: 1px solid var(--line);
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 68px;
}
.brand { display: inline-flex; align-items: center; gap: 0.7rem; flex-shrink: 0; text-decoration: none; color: var(--ink); }
.brand:hover { color: var(--ink); }
.brand__mark { width: 40px; height: 40px; border-radius: 9px; box-shadow: 0 4px 13px rgba(48, 22, 10, 0.22); transition: transform 0.25s ease; }
.brand:hover .brand__mark { transform: rotate(-3deg) scale(1.03); }
.brand__text { display: flex; flex-direction: column; line-height: 1; }
.brand__name { font-family: var(--font-display); font-size: 1.55rem; font-weight: 600; letter-spacing: -0.012em; }
.brand__sub { margin-top: 0.28rem; font-family: var(--font-ui); font-size: 0.58rem; font-weight: 600; letter-spacing: 0.135em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }

.desktop-nav { display: flex; align-items: center; gap: clamp(0.7rem, 1.4vw, 1.35rem); margin-left: auto; }
.desktop-nav a {
  position: relative;
  padding: 0.45rem 0;
  font-family: var(--font-ui);
  font-size: 0.73rem;
  font-weight: 600;
  letter-spacing: 0.075em;
  text-transform: uppercase;
  color: var(--ink-soft);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.18s ease;
}
.desktop-nav a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.1rem;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.22s ease;
}
.desktop-nav a:hover,
.desktop-nav a[aria-current="location"] { color: var(--accent); }
.desktop-nav a:hover::after,
.desktop-nav a[aria-current="location"]::after { transform: scaleX(1); }

.header-tools { display: flex; align-items: center; gap: 0.3rem; flex-shrink: 0; }
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  font: inherit;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}
.icon-button:hover { background: var(--surface); border-color: var(--line); color: var(--ink); }
.menu-toggle { display: none; width: auto; gap: 0.4rem; padding: 0 0.8rem; border-radius: 999px; }
.menu-toggle__label { font-family: var(--font-ui); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.03em; }
.icon-moon { display: none; }
[data-theme="dark"] .icon-sun { display: none; }
[data-theme="dark"] .icon-moon { display: block; }
.install-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 40px;
  margin-left: 0.25rem;
  padding: 0.42rem 0.95rem;
  border: 1px solid var(--brand);
  border-radius: 999px;
  background: var(--brand);
  color: #FFF7E8;
  font-family: var(--font-ui);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
}
.install-button .icon { width: 1.08em; height: 1.08em; stroke-width: 1.9; }
.install-button:hover { background: var(--brand-deep); border-color: var(--brand-deep); color: #FFF7E8; transform: translateY(-1px); }
.install-button:disabled { opacity: 0.78; cursor: default; transform: none; }
[data-theme="dark"] .install-button { border-color: #9A3030; background: #812222; }
[data-theme="dark"] .install-button:hover { background: #972C2C; border-color: #B24A43; }

.reading-progress { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; pointer-events: none; }
#reading-progress-bar { display: block; width: 0%; height: 100%; background: linear-gradient(90deg, var(--brand-bright), var(--gold)); transition: width 0.08s linear; }
[data-theme="dark"] #reading-progress-bar { background: linear-gradient(90deg, #B3473F, #E4C383); }

/* --------------------------------------------------------------------------
   6. Hero
   -------------------------------------------------------------------------- */
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: clamp(2.8rem, 5.8vw, 5.6rem) clamp(2rem, 4vw, 3.3rem);
  color: var(--hero-text);
  background:
    radial-gradient(ellipse at 78% 36%, rgba(220, 180, 110, 0.22), transparent 45%),
    radial-gradient(ellipse at 8% 8%, rgba(23, 5, 6, 0.42), transparent 50%),
    linear-gradient(128deg, #490F12 0%, #641619 44%, #7A1C1C 100%);
  --ink: #F8EFDF;
  --ink-soft: #EFE0C8;
  --muted: #D8C7AD;
  --line: rgba(236, 213, 166, 0.25);
  --line-strong: rgba(236, 213, 166, 0.44);
  --accent: #E6C786;
  --heading-accent: #EDD198;
  --focus: #F6DFAC;
  --ref-bg: rgba(230, 199, 134, 0.14);
  --ref-ink: #F1D59E;
  --selection-bg: #E4C482;
  --selection-ink: #1B1410;
}
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.7;
  background-image: repeating-linear-gradient(90deg, transparent 0 106px, rgba(236, 213, 166, 0.06) 106px 107px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 86%);
  mask-image: linear-gradient(to bottom, #000, transparent 86%);
}
.hero::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 2%, rgba(229, 197, 135, 0.68), transparent 98%);
}
.hero__backdrop {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 82% 50%, rgba(197, 160, 89, 0.22) 0, rgba(197, 160, 89, 0.07) 26%, transparent 49%);
}
.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(300px, 0.78fr);
  grid-template-areas:
    "head visual"
    "copy visual"
    "facts facts";
  column-gap: clamp(2rem, 6vw, 6.2rem);
  row-gap: clamp(1.3rem, 2.5vw, 2rem);
  align-items: center;
}
.hero__head { grid-area: head; align-self: end; min-width: 0; }
.hero__copy { grid-area: copy; align-self: start; min-width: 0; }
.hero__visual { grid-area: visual; align-self: center; justify-self: end; width: min(100%, 416px); margin: 0; position: relative; }
.hero__facts { grid-area: facts; }

.hero__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.55rem;
  font-family: var(--font-ui);
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: var(--hero-gold);
}
.hero__eyebrow span { opacity: 0.65; }
.hero h1 {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 0.65rem 0 1.35rem;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(4.5rem, 9.5vw, 8.35rem);
  line-height: 0.79;
  letter-spacing: -0.05em;
  color: #FCF5E8;
  text-wrap: nowrap;
}
.hero__first { display: block; padding-left: 0.035em; }
.hero__last { display: block; margin-left: 0.32em; margin-top: 0.04em; font-style: italic; font-weight: 500; color: #ECCF93; letter-spacing: -0.04em; }
.hero__roles {
  max-width: 48ch;
  margin: 0.2rem 0 1.8rem;
  font-family: var(--font-ui);
  font-size: clamp(0.74rem, 0.85vw, 0.82rem);
  font-weight: 500;
  line-height: 1.85;
  letter-spacing: 0.115em;
  text-transform: uppercase;
  color: #F1E1C8;
}
.hero__roles span { display: inline-block; white-space: nowrap; }
.hero__lead {
  max-width: 58ch;
  margin: 0 0 1.65rem;
  font-size: clamp(1.03rem, 1.15vw, 1.16rem);
  line-height: 1.72;
  color: #F0E3CE;
  text-wrap: pretty;
}
.hero__lead em { color: #F0D39A; font-style: italic; }
.hero__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }

.hero__visual::before {
  content: "";
  position: absolute;
  inset: -15% -17% -8%;
  z-index: -1;
  border-radius: 50%;
  background: repeating-conic-gradient(from 6deg, rgba(230, 199, 134, 0.2) 0deg 0.55deg, transparent 0.55deg 9deg);
  -webkit-mask-image: radial-gradient(circle, transparent 0 46%, #000 47% 67%, transparent 68%);
  mask-image: radial-gradient(circle, transparent 0 46%, #000 47% 67%, transparent 68%);
  pointer-events: none;
}
.hero__halo {
  position: absolute;
  left: 50%;
  top: 42%;
  width: 112%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  z-index: -2;
  border-radius: 50%;
  border: 1px solid rgba(231, 202, 143, 0.16);
  box-shadow: 0 0 0 34px rgba(197, 160, 89, 0.035), 0 0 0 70px rgba(197, 160, 89, 0.02);
}
.hero__frame {
  position: relative;
  padding: 9px;
  border: 1px solid rgba(244, 223, 180, 0.55);
  border-radius: 48% 48% 12px 12px / 27% 27% 12px 12px;
  background: linear-gradient(145deg, #F0D7A0 0%, #C7A05D 37%, #9A743A 68%, #E6C98E 100%);
  box-shadow: 0 32px 70px rgba(18, 5, 4, 0.5), 0 8px 20px rgba(18, 5, 4, 0.3), inset 0 0 0 1px rgba(255, 242, 208, 0.35);
}
.hero__portrait {
  overflow: hidden;
  border-radius: 48% 48% 7px 7px / 27% 27% 7px 7px;
  background: #1B1410;
}
.hero__portrait img { width: 100%; height: auto; aspect-ratio: 900 / 1166; object-fit: cover; }
.hero__visual figcaption {
  margin-top: 1rem;
  font-family: var(--font-ui);
  font-size: 0.695rem;
  line-height: 1.58;
  color: #D5C3A8;
  padding-inline: 0.35rem;
  text-wrap: pretty;
}
.hero__caption-name { display: block; color: #F1E2C9; font-size: 0.76rem; letter-spacing: 0.015em; }
.hero__caption-name cite { font-family: var(--font-body); font-style: italic; color: #F6E7CE; }
.hero__caption-meta { display: block; margin-top: 0.2rem; }
.hero__caption-meta a { color: #ECCE94; }
.hero__caption-meta a:hover { color: #FFF6E4; }

.hero__facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 0.4rem;
  padding: 1.4rem 0 0.25rem;
  border-top: 1px solid var(--hero-line);
}
.hero__facts > div { padding: 0 1.5rem; border-left: 1px solid var(--hero-line); }
.hero__facts > div:first-child { padding-left: 0; border-left: 0; }
.hero__facts dt { font-family: var(--font-display); font-size: clamp(1.45rem, 2vw, 1.85rem); font-weight: 600; line-height: 1.05; color: #F7E4C0; }
.hero__facts dd {
  margin-top: 0.3rem;
  font-family: var(--font-ui);
  font-size: 0.67rem;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.115em;
  text-transform: uppercase;
  color: #D7C4A8;
}
.fact-note { display: block; margin-top: 0.14rem; font-size: 0.64rem; letter-spacing: 0.03em; text-transform: none; color: #CDB997; opacity: 0.92; }

/* --------------------------------------------------------------------------
   7. Auftakt, Korrekturen, Kapitel
   -------------------------------------------------------------------------- */
.overview { padding-bottom: clamp(3rem, 6vw, 5.5rem); }
.overview__top {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(300px, 0.72fr);
  gap: clamp(2.4rem, 6vw, 6.5rem);
  align-items: start;
}
.overview__intro .display { margin-bottom: 1.4rem; }
.overview__intro > p:not(.lead):not(.kicker) { max-width: 64ch; color: var(--ink-soft); margin-top: 1.15rem; }
.corrections { display: flex; flex-direction: column; gap: 0.8rem; margin-top: 0.4rem; }
.correction {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: start;
  padding: 1.05rem 1.05rem 1.05rem 1.15rem;
  background: var(--card);
  border: 1px solid var(--line);
  border-left: 3px solid var(--brand);
  border-radius: 2px 14px 14px 2px;
  box-shadow: var(--shadow-soft);
}
.correction__year { font-family: var(--font-display); font-size: 2.05rem; font-weight: 600; line-height: 1; color: var(--heading-accent); min-width: 3.2em; letter-spacing: -0.03em; }
.correction h3 { font-family: var(--font-display); font-size: 1.42rem; line-height: 1.08; font-weight: 600; margin-bottom: 0.28rem; color: var(--ink); }
.correction p { font-size: 0.9rem; line-height: 1.58; color: var(--muted); }
.correction .refs { margin-left: 0; margin-top: 0.1rem; }
[data-theme="dark"] .correction { border-left-color: var(--gold); }

.chapters { margin-top: clamp(3.8rem, 7vw, 6.4rem); padding-top: clamp(2.4rem, 4.5vw, 3.7rem); border-top: 1px solid var(--line); }
.chapters .section-head { margin-bottom: 2.2rem; }
.chapter-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.chapter-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 248px;
  padding: 1.4rem 1.35rem 1.25rem;
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 2px 17px 2px 17px;
  color: var(--ink);
  text-decoration: none;
  box-shadow: var(--shadow-soft);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
}
.chapter-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(140deg, rgba(197, 160, 89, 0.1), transparent 44%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}
.chapter-card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--accent) 52%, transparent); box-shadow: var(--shadow); color: var(--ink); }
.chapter-card:hover::before { opacity: 1; }
.chapter-card__no {
  position: absolute;
  top: 1.05rem;
  right: 1.2rem;
  font-family: var(--font-display);
  font-size: 2.2rem;
  line-height: 1;
  font-weight: 500;
  color: var(--line-strong);
  transition: color 0.25s ease;
}
.chapter-card:hover .chapter-card__no { color: var(--accent); }
.chapter-card__meta {
  position: relative;
  display: block;
  margin-bottom: 1.35rem;
  padding-right: 3.2rem;
  font-family: var(--font-ui);
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--accent);
}
.chapter-card h3 { position: relative; font-family: var(--font-display); font-size: clamp(1.65rem, 2.1vw, 1.95rem); line-height: 1.03; font-weight: 600; margin-bottom: 0.55rem; letter-spacing: -0.012em; text-wrap: balance; }
.chapter-card h3 em { color: var(--heading-accent); }
.chapter-card p { position: relative; font-size: 0.9rem; line-height: 1.6; color: var(--muted); margin-bottom: 1.3rem; text-wrap: pretty; }
.chapter-card__go {
  position: relative;
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  margin-top: auto;
  align-self: flex-end;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  color: var(--accent);
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.chapter-card__go .icon { width: 1.1em; height: 1.1em; stroke-width: 1.9; transition: transform 0.25s ease; }
.chapter-card:hover .chapter-card__go { background: var(--brand); color: #FFF7E8; border-color: var(--brand); }
.chapter-card:hover .chapter-card__go .icon { transform: translateX(2px); }
.overview__more { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1.8rem; }

/* --------------------------------------------------------------------------
   8. Dunkle Einschübe, Mythencheck, Rollentabelle
   -------------------------------------------------------------------------- */
.surface-dark {
  --ink: #F5EBD9;
  --ink-soft: #EADDC8;
  --muted: #CDBEA7;
  --line: rgba(232, 205, 151, 0.22);
  --line-strong: rgba(232, 205, 151, 0.4);
  --card: rgba(255, 255, 255, 0.05);
  --surface: rgba(255, 255, 255, 0.075);
  --accent: #E3C282;
  --heading-accent: #E8CB8E;
  --focus: #F5DEAD;
  --ref-bg: rgba(229, 197, 135, 0.13);
  --ref-ink: #F0D29A;
  --selection-bg: #E4C482;
  --selection-ink: #1A1410;
  background-color: var(--panel-dark);
  background-image:
    radial-gradient(ellipse at 88% 4%, rgba(197, 160, 89, 0.16), transparent 38%),
    radial-gradient(ellipse at 3% 96%, rgba(122, 28, 28, 0.22), transparent 42%);
  color: var(--ink);
}

.myth-panel {
  position: relative;
  margin-top: clamp(3rem, 6vw, 5.5rem);
  padding: clamp(1.6rem, 4.4vw, 3.5rem);
  border: 1px solid var(--line-strong);
  border-radius: 4px 26px 4px 26px;
  box-shadow: var(--shadow);
  overflow: hidden;
}
.myth-panel::before {
  content: "1453";
  position: absolute;
  right: 0.02em;
  bottom: -0.25em;
  font-family: var(--font-display);
  font-size: clamp(11rem, 25vw, 22rem);
  font-weight: 500;
  line-height: 1;
  color: rgba(236, 207, 148, 0.055);
  pointer-events: none;
  user-select: none;
}
.myth-panel > * { position: relative; z-index: 1; }
.myth-panel__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 1.5rem; margin-bottom: 1.2rem; }
.myth-panel__head .display { max-width: 18ch; }
.stamp {
  flex: 0 0 auto;
  margin-top: 0.25rem;
  padding: 0.48rem 0.75rem;
  border: 2px solid rgba(230, 198, 134, 0.65);
  border-radius: 3px;
  color: #F0D39A;
  font-family: var(--font-ui);
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1.25;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(-4deg);
}
.myth-panel__lead {
  max-width: 64ch;
  margin-bottom: 1.8rem;
  font-size: clamp(1.06rem, 1.35vw, 1.2rem);
  line-height: 1.68;
  color: var(--ink-soft);
}
.myth-compare { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.35fr); gap: 1rem; margin-bottom: 1.8rem; }
.myth-card {
  padding: 1.35rem 1.45rem;
  border: 1px solid var(--line);
  border-radius: 2px 14px 2px 14px;
  background: rgba(255, 255, 255, 0.04);
}
.myth-card--legend { border-color: rgba(232, 205, 151, 0.15); background: rgba(0, 0, 0, 0.15); color: var(--muted); }
.myth-card--legend > p:last-child {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.3vw, 1.72rem);
  font-weight: 500;
  line-height: 1.24;
  font-style: italic;
  color: #E7D6BC;
}
.myth-card--record { border-color: rgba(232, 205, 151, 0.36); background: rgba(255, 255, 255, 0.06); }
.myth-card__label {
  margin-bottom: 0.7rem;
  font-family: var(--font-ui);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  line-height: 1.45;
  text-transform: uppercase;
  color: var(--accent);
}
.myth-card ul { display: grid; gap: 0.72rem; }
.myth-card li { position: relative; padding-left: 1.1rem; font-size: 0.91rem; line-height: 1.63; color: var(--ink-soft); }
.myth-card li::before {
  content: "";
  position: absolute;
  left: 0.05rem;
  top: 0.66em;
  width: 5px;
  height: 5px;
  background: var(--gold);
  transform: rotate(45deg);
}
.myth-card li strong { color: var(--ink); }
.myth-panel__foot { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(240px, 0.82fr); gap: clamp(1.5rem, 4vw, 3.4rem); align-items: start; }
.myth-detail { font-size: 0.9rem; line-height: 1.68; color: var(--muted); }
.myth-detail + .myth-detail { margin-top: 0.85rem; }
.myth-detail strong { color: var(--ink); }

.source-details { border: 1px solid var(--line); border-radius: 2px 12px 2px 12px; background: rgba(0, 0, 0, 0.13); }
.source-details summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.05rem;
  cursor: pointer;
  list-style: none;
  font-family: var(--font-ui);
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.45;
  color: #E6C88B;
}
.source-details summary::-webkit-details-marker { display: none; }
.source-details summary .icon { width: 1.05em; height: 1.05em; transition: transform 0.2s ease; }
.source-details[open] summary .icon { transform: rotate(180deg); }
.source-details summary:hover { color: #FFF2D7; }
.source-details__body { padding: 0 1.05rem 1.1rem; font-size: 0.86rem; line-height: 1.68; color: var(--muted); }
.source-details__body p + p { margin-top: 0.75rem; }

/* Rollen in Konstantinopel */
.roles-block { margin-top: clamp(2.6rem, 5vw, 4rem); }
.roles-block > .section-head { max-width: 800px; }
.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 4px 18px 4px 18px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
}
.role-table { width: 100%; border-collapse: collapse; font-size: 0.91rem; line-height: 1.62; }
.role-table thead { background: var(--surface); }
.role-table thead th {
  padding: 0.95rem 1.1rem;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--font-ui);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-align: left;
  text-transform: uppercase;
  color: var(--accent);
}
.role-table tbody th,
.role-table tbody td { padding: 1.15rem 1.1rem; border-bottom: 1px solid var(--line); vertical-align: top; text-align: left; }
.role-table tbody th { width: 24%; font-weight: 400; }
.role-table tbody td:nth-child(2) { width: 43%; color: var(--ink-soft); }
.role-table tbody td:nth-child(3) { width: 33%; }
.role-table tbody tr:last-child > * { border-bottom: 0; }
.role-table__highlight { background: rgba(197, 160, 89, 0.1); }
.role-name { display: block; font-family: var(--font-display); font-size: 1.47rem; font-weight: 600; line-height: 1.07; margin-bottom: 0.25rem; color: var(--ink); }
.role-range { display: block; font-family: var(--font-ui); font-size: 0.64rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.status-tag {
  display: inline-flex;
  align-items: center;
  margin-bottom: 0.48rem;
  padding: 0.2rem 0.55rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--muted);
  font-family: var(--font-ui);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  line-height: 1.4;
  text-transform: uppercase;
}
.status-tag--formal { border-color: var(--brand); background: var(--brand); color: #FFF7E8; }
.status-text { display: block; font-size: 0.87rem; line-height: 1.58; color: var(--ink-soft); }
.takeaway {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  margin-top: 1.3rem;
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--line);
  border-left: 3px solid var(--gold);
  border-radius: 2px 12px 12px 2px;
  background: var(--card);
  font-size: 0.93rem;
  line-height: 1.64;
  color: var(--ink-soft);
}
.takeaway .icon { margin-top: 0.26rem; color: var(--accent); }

.split-chapter {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
  margin-top: clamp(3rem, 6vw, 5rem);
}
.split-chapter__main .display { margin-bottom: 1.3rem; }
.split-chapter__main p { color: var(--ink-soft); }
.split-chapter__main p + p { margin-top: 1.05rem; }
.evidence-window {
  position: sticky;
  top: 108px;
  padding: 1.55rem 1.45rem 1.45rem;
  border: 1px solid rgba(232, 205, 151, 0.32);
  border-radius: 2px 18px 2px 18px;
  background-color: var(--panel-dark);
  background-image: radial-gradient(ellipse at 90% 0%, rgba(197, 160, 89, 0.18), transparent 48%);
  color: #EDE0CB;
  box-shadow: var(--shadow);
  --ink: #F6ECDB;
  --ink-soft: #EADDC8;
  --muted: #CCBCA5;
  --line: rgba(232, 205, 151, 0.22);
  --line-strong: rgba(232, 205, 151, 0.4);
  --accent: #E3C282;
  --heading-accent: #E8CB8E;
  --ref-bg: rgba(229, 197, 135, 0.13);
  --ref-ink: #F0D29A;
}
.evidence-window__top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem; }
.evidence-window__top .icon { color: var(--accent); }
.evidence-window__quote {
  margin-bottom: 1.15rem;
  font-family: var(--font-display);
  font-size: clamp(2.7rem, 4vw, 3.5rem);
  font-style: italic;
  font-weight: 500;
  line-height: 1;
  color: #EDD097;
}
.evidence-window dl { display: grid; gap: 0.8rem; }
.evidence-window dl > div { padding-top: 0.72rem; border-top: 1px solid var(--line); }
.evidence-window dt {
  margin-bottom: 0.16rem;
  font-family: var(--font-ui);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: #DDBE80;
}
.evidence-window dd { font-size: 0.89rem; line-height: 1.6; color: #E8DBC6; }

/* Haft, Zahlen und Frieden */
.arrest-block { margin-top: clamp(3rem, 6vw, 5rem); }
.number-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 2rem 0 1rem;
  border-top: 1px solid var(--line-strong);
  border-bottom: 1px solid var(--line-strong);
}
.number-grid > div { padding: 1.35rem 1.2rem; border-left: 1px solid var(--line); }
.number-grid > div:first-child { padding-left: 0; border-left: 0; }
.number-grid__key { background: linear-gradient(180deg, rgba(197, 160, 89, 0.12), transparent); }
.number-grid dt {
  margin-bottom: 0.55rem;
  font-family: var(--font-display);
  font-size: clamp(1.65rem, 2.5vw, 2.25rem);
  font-weight: 600;
  line-height: 1.02;
  color: var(--heading-accent);
  white-space: nowrap;
}
.number-grid dd strong { display: block; font-family: var(--font-ui); font-size: 0.73rem; font-weight: 600; letter-spacing: 0.09em; text-transform: uppercase; color: var(--ink); }
.number-grid dd span { display: block; margin-top: 0.24rem; font-family: var(--font-ui); font-size: 0.71rem; line-height: 1.47; color: var(--muted); }
.fineprint { max-width: 90ch; font-family: var(--font-ui); font-size: 0.74rem; line-height: 1.62; color: var(--muted); }

.peace-block { margin-top: clamp(3rem, 6vw, 5rem); }
.peace-block > .section-head { max-width: 880px; }
.peace-layout { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(300px, 0.8fr); gap: clamp(2rem, 5vw, 4.5rem); align-items: start; }
.process-steps { display: grid; gap: 0; }
.process-steps li { display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 1.1rem; padding: 1.05rem 0; border-top: 1px solid var(--line); }
.process-steps li:first-child { padding-top: 0; border-top: 0; }
.process-steps__date { padding-top: 0.26rem; font-family: var(--font-ui); font-size: 0.68rem; font-weight: 600; letter-spacing: 0.07em; line-height: 1.5; text-transform: uppercase; color: var(--accent); }
.process-steps h4 { margin-bottom: 0.28rem; font-family: var(--font-display); font-size: 1.5rem; font-weight: 600; line-height: 1.08; color: var(--ink); }
.process-steps p { font-size: 0.9rem; line-height: 1.63; color: var(--muted); }
.process-steps__accent { margin-inline: -1rem; padding-inline: 1rem; border-radius: 2px 12px 12px 2px; background: linear-gradient(90deg, rgba(197, 160, 89, 0.14), transparent 90%); border-top-color: color-mix(in srgb, var(--gold) 55%, transparent); }
.source-window {
  position: sticky;
  top: 108px;
  padding: 1.5rem 1.45rem;
  border: 1px solid var(--line);
  border-top: 2px solid var(--accent);
  border-radius: 2px 16px 2px 16px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
  font-size: 0.91rem;
  line-height: 1.68;
  color: var(--muted);
}
.source-window p + p { margin-top: 0.82rem; }
.source-window__label { font-family: var(--font-ui); font-size: 0.67rem; font-weight: 600; letter-spacing: 0.11em; line-height: 1.6; text-transform: uppercase; color: var(--accent); }
.source-window__foot { padding-top: 0.85rem; border-top: 1px solid var(--line); font-size: 0.82rem; }

/* --------------------------------------------------------------------------
   9. Terraferma
   -------------------------------------------------------------------------- */
.phase-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; margin: 2.6rem 0 2.2rem; }
.phase-card {
  display: flex;
  flex-direction: column;
  min-height: 306px;
  padding: 1.35rem 1.25rem 1.25rem;
  border: 1px solid var(--line);
  border-radius: 2px 17px 2px 17px;
  background: var(--card);
}
.phase-card--accent { border-color: color-mix(in srgb, var(--gold) 55%, transparent); background: linear-gradient(160deg, rgba(197, 160, 89, 0.16), rgba(255, 255, 255, 0.035)); }
.phase-card__top { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 1.25rem; padding-bottom: 0.8rem; border-bottom: 1px solid var(--line); }
.phase-card__year { font-family: var(--font-display); font-size: 2.45rem; font-weight: 600; line-height: 1; color: var(--heading-accent); }
.phase-card__tag { font-family: var(--font-ui); font-size: 0.6rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); text-align: right; }
.phase-card h3 { margin-bottom: 0.6rem; font-family: var(--font-display); font-size: 1.58rem; font-weight: 600; line-height: 1.08; color: var(--ink); }
.phase-card p { margin-bottom: 1rem; font-size: 0.88rem; line-height: 1.64; color: var(--muted); }
.phase-card p strong { color: var(--ink); }
.phase-card .refs { margin: auto 0 0; }
.date-check {
  display: grid;
  grid-template-columns: auto auto auto minmax(0, 1fr);
  gap: 1rem;
  align-items: center;
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--line);
  border-radius: 2px 14px 2px 14px;
  background: var(--card);
}
.date-check__item { display: flex; flex-direction: column; gap: 0.15rem; }
.date-check__date { font-family: var(--font-ui); font-size: 0.65rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); }
.date-check__item strong { font-family: var(--font-display); font-size: 1.38rem; font-weight: 600; line-height: 1.1; color: var(--ink); }
.date-check__vs { font-family: var(--font-display); font-size: 2rem; line-height: 1; color: var(--gold); }
.date-check p { padding-left: 1.2rem; border-left: 1px solid var(--line); font-size: 0.84rem; line-height: 1.6; color: var(--muted); }
.closing-split {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem 2.5rem;
  margin-top: 2.6rem;
  padding-top: 2rem;
  border-top: 1px solid var(--line);
}
.closing-split p { flex: 1 1 520px; max-width: 78ch; font-size: 0.96rem; color: var(--muted); }

/* --------------------------------------------------------------------------
   10. Dogat und Reformen
   -------------------------------------------------------------------------- */
.election-panel {
  display: grid;
  grid-template-columns: minmax(190px, 0.42fr) minmax(0, 1.2fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;
  margin-bottom: clamp(3rem, 6vw, 5rem);
  padding: clamp(1.35rem, 4vw, 2.5rem);
  border: 1px solid var(--line);
  border-radius: 3px 22px 3px 22px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
}
.election-date {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.35rem 1.25rem 1.2rem;
  border: 1px solid var(--line-strong);
  border-top: 3px solid var(--brand);
  border-radius: 2px 15px 2px 15px;
  background: linear-gradient(155deg, rgba(197, 160, 89, 0.15), transparent 78%);
}
.election-date__label { margin-bottom: 0.9rem; font-family: var(--font-ui); font-size: 0.63rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); }
.election-date strong { font-family: var(--font-display); font-size: clamp(4.1rem, 6.5vw, 6rem); font-weight: 600; line-height: 0.76; letter-spacing: -0.035em; color: var(--heading-accent); }
.election-date strong span { display: block; margin-left: 0.12em; margin-top: 0.05em; font-size: 0.57em; font-style: italic; font-weight: 500; }
.election-date__year { margin-top: 0.55rem; font-family: var(--font-display); font-size: 2rem; font-weight: 500; line-height: 1; color: var(--ink); }
.election-date__note { margin-top: 0.9rem; padding-top: 0.75rem; border-top: 1px solid var(--line); font-family: var(--font-ui); font-size: 0.69rem; line-height: 1.5; color: var(--muted); }
.election-copy .display { margin-bottom: 1rem; }
.election-copy p + p { margin-top: 1rem; }
.election-copy p { color: var(--ink-soft); font-size: 0.95rem; }
.election-copy .text-link { margin-top: 1.25rem; }

.policy-block, .reforms-block { margin-top: clamp(2.8rem, 6vw, 4.6rem); }
.policy-block > .section-head { max-width: 900px; }
.powers-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.power-card {
  display: flex;
  flex-direction: column;
  padding: 1.35rem 1.3rem 1.25rem;
  border: 1px solid var(--line);
  border-radius: 2px 16px 2px 16px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
}
.power-card__eyebrow { margin-bottom: 0.35rem; font-family: var(--font-ui); font-size: 0.61rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); }
.power-card h3 { margin-bottom: 0.62rem; font-family: var(--font-display); font-size: 1.9rem; font-weight: 600; line-height: 1.06; color: var(--ink); }
.power-card p { font-size: 0.89rem; line-height: 1.65; color: var(--muted); }
.power-card .refs { margin: 0.9rem 0 0; }
.definition-band {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 1rem;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 2px 14px 2px 14px;
  background: var(--surface);
}
.definition-band > div { padding: 1.15rem 1.3rem; }
.definition-band > div + div { border-left: 1px solid var(--line); background: rgba(122, 28, 28, 0.055); }
.definition-band__term { display: block; margin-bottom: 0.25rem; font-family: var(--font-display); font-size: 1.55rem; font-style: italic; font-weight: 600; line-height: 1.1; color: var(--heading-accent); }
.definition-band p { font-size: 0.88rem; line-height: 1.58; color: var(--ink-soft); }
.definition-band__no span { display: block; margin-bottom: 0.3rem; font-family: var(--font-ui); font-size: 0.62rem; font-weight: 600; letter-spacing: 0.11em; text-transform: uppercase; color: var(--accent); }
.policy-evaluation { max-width: 86ch; margin-top: 1.6rem; font-size: 0.95rem; line-height: 1.7; color: var(--ink-soft); }
.policy-evaluation a { color: var(--accent); }

.reform-layout { display: grid; grid-template-columns: minmax(0, 1.38fr) minmax(270px, 0.62fr); gap: clamp(1.5rem, 4vw, 3.5rem); align-items: start; }
.reform-cards { display: grid; gap: 0.9rem; }
.reform-card {
  position: relative;
  padding: 1.35rem 1.4rem 1.3rem;
  border: 1px solid var(--line);
  border-radius: 2px 16px 2px 16px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
}
.reform-card--key { border-color: color-mix(in srgb, var(--gold) 58%, transparent); background: linear-gradient(145deg, rgba(197, 160, 89, 0.14), var(--card) 72%); }
.reform-card__no { display: block; margin-bottom: 0.4rem; font-family: var(--font-ui); font-size: 0.63rem; font-weight: 600; letter-spacing: 0.1em; color: var(--accent); }
.reform-card .badge { margin-bottom: 0.45rem; }
.reform-card h4 { margin-bottom: 0.5rem; font-family: var(--font-display); font-size: 1.65rem; font-weight: 600; line-height: 1.08; color: var(--ink); }
.reform-card p { font-size: 0.91rem; line-height: 1.66; color: var(--muted); }
.not-proven {
  position: sticky;
  top: 108px;
  padding: 1.5rem 1.45rem 1.35rem;
  border: 1px solid rgba(232, 205, 151, 0.25);
  border-radius: 2px 18px 2px 18px;
  background-color: var(--panel-dark);
  background-image: radial-gradient(ellipse at 90% 0%, rgba(197, 160, 89, 0.16), transparent 48%);
  color: #EDE0CB;
  box-shadow: var(--shadow);
  --ink: #F5EBD9;
  --ink-soft: #EADDC8;
  --muted: #CCBCA5;
  --line: rgba(232, 205, 151, 0.2);
  --accent: #E1C080;
  --ref-bg: rgba(229, 197, 135, 0.13);
  --ref-ink: #F0D29A;
}
.not-proven__label { margin-bottom: 1rem; font-family: var(--font-ui); font-size: 0.68rem; font-weight: 600; letter-spacing: 0.13em; text-transform: uppercase; color: var(--accent); }
.not-proven ul { display: grid; gap: 1rem; }
.not-proven li { position: relative; padding-left: 1.05rem; font-size: 0.86rem; line-height: 1.64; color: var(--muted); }
.not-proven li::before { content: ""; position: absolute; left: 0; top: 0.65em; width: 5px; height: 5px; background: var(--accent); transform: rotate(45deg); }
.not-proven strong { display: block; margin-bottom: 0.16rem; color: var(--ink); font-family: var(--font-ui); font-size: 0.76rem; font-weight: 600; letter-spacing: 0.02em; }
.not-proven__foot { margin-top: 1.1rem; padding-top: 0.9rem; border-top: 1px solid var(--line); font-size: 0.8rem; line-height: 1.62; color: var(--muted); }

/* --------------------------------------------------------------------------
   11. Renovatio urbis
   -------------------------------------------------------------------------- */
.culture-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin-bottom: 1.2rem; }
.culture-card {
  display: flex;
  flex-direction: column;
  padding: clamp(1.3rem, 2.6vw, 2rem);
  border: 1px solid var(--line);
  border-radius: 2px 18px 2px 18px;
  background: var(--card);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}
.culture-card__field { margin-bottom: 0.65rem; font-family: var(--font-ui); font-size: 0.64rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); }
.culture-card h3 { margin-bottom: 0.75rem; font-family: var(--font-display); font-size: clamp(2rem, 3vw, 2.65rem); font-weight: 600; line-height: 1; color: var(--ink); }
.culture-card p { margin-bottom: 1rem; font-size: 0.94rem; line-height: 1.68; color: var(--ink-soft); }
.culture-card .refs { margin: auto 0 0; }
.interpretation-card {
  display: grid;
  grid-template-columns: minmax(220px, 0.68fr) minmax(0, 1.32fr);
  gap: clamp(1.4rem, 4vw, 3.5rem);
  align-items: center;
  padding: clamp(1.4rem, 3vw, 2.2rem);
  border: 1px solid var(--line-strong);
  border-radius: 2px 18px 2px 18px;
  background: rgba(21, 5, 6, 0.2);
}
.interpretation-card__head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.interpretation-card__head .icon { width: 2rem; height: 2rem; color: var(--gold-bright); opacity: 0.82; }
.interpretation-card__body .display { margin-bottom: 0.8rem; }
.interpretation-card__body p { font-size: 0.95rem; line-height: 1.68; color: var(--ink-soft); }

/* --------------------------------------------------------------------------
   12. Stimmen, Familie, Tod, Bilanz
   -------------------------------------------------------------------------- */
.voices-intro { margin-bottom: 2.1rem; }
.voices-intro p { color: var(--ink-soft); }
.voices-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; align-items: start; }
.voice-card {
  position: relative;
  padding: clamp(1.35rem, 2.7vw, 2rem);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 2px 20px 2px 20px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
}
.voice-card::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--voice-accent, var(--gold)); opacity: 0.9; }
.voice-card--gold { --voice-accent: #C5A059; }
.voice-card--red { --voice-accent: #9B2D27; }
.voice-card--ink { --voice-accent: #665B50; }
.voice-card--rose { --voice-accent: #B36A62; }
[data-theme="dark"] .voice-card--gold { --voice-accent: #DBB97A; }
[data-theme="dark"] .voice-card--red { --voice-accent: #D36B5D; }
[data-theme="dark"] .voice-card--ink { --voice-accent: #B5A796; }
[data-theme="dark"] .voice-card--rose { --voice-accent: #D88D85; }
.voice-card__head { display: flex; flex-wrap: wrap; align-items: center; gap: 0.7rem 0.85rem; margin-bottom: 1.15rem; }
.voice-card__initial {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 43px;
  height: 43px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: var(--surface);
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-weight: 600;
  line-height: 1;
}
.voice-card__who { font-family: var(--font-ui); font-size: 0.71rem; font-weight: 600; letter-spacing: 0.075em; line-height: 1.45; text-transform: uppercase; color: var(--ink); }
.voice-card__who span { display: block; margin-top: 0.12rem; font-size: 0.65rem; font-weight: 500; color: var(--muted); }
.voice-card__when { margin-top: 0.22rem; font-family: var(--font-ui); font-size: 0.67rem; letter-spacing: 0.04em; color: var(--accent); line-height: 1.45; }
.voice-card__head .badge { margin-left: auto; white-space: normal; text-align: center; }
.voice-card__title { margin-bottom: 1rem; font-family: var(--font-display); font-size: clamp(1.85rem, 2.7vw, 2.35rem); font-weight: 600; line-height: 1.03; color: var(--ink); }
.voice-card__title em { color: var(--heading-accent); }
.voice-card > p { font-size: 0.92rem; line-height: 1.69; color: var(--ink-soft); }
.voice-card > p + p { margin-top: 0.9rem; }
.voice-card .refs { margin-left: 0.15rem; }
.voice-quote { margin: 0 0 1.1rem; padding: 0.95rem 1.1rem; border-left: 2px solid var(--gold); border-radius: 0 10px 10px 0; background: var(--surface); }
.voice-card .voice-quote p { margin: 0 0 0.35rem; font-family: var(--font-display); font-size: clamp(1.42rem, 2.05vw, 1.7rem); font-style: italic; font-weight: 500; line-height: 1.22; color: var(--ink); }
.voice-quote footer { font-family: var(--font-ui); font-size: 0.71rem; line-height: 1.5; letter-spacing: 0.015em; color: var(--muted); }
.voice-card .voice-quote--short p { font-size: 2rem; color: var(--heading-accent); }
.voices-summary {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  margin-top: 1.2rem;
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 2px 12px 12px 2px;
  background: var(--card);
}
.voices-summary .icon { margin-top: 0.26rem; color: var(--accent); }
.voices-summary p { font-size: 0.92rem; line-height: 1.66; color: var(--ink-soft); }

.family-panel {
  position: relative;
  margin-top: clamp(3rem, 6vw, 5rem);
  padding: clamp(1.6rem, 4.3vw, 3.3rem);
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: 4px 26px 4px 26px;
  box-shadow: var(--shadow);
}
.family-panel__head { max-width: 880px; margin-bottom: 1.8rem; }
.family-panel__head .display { margin-bottom: 1rem; }
.family-panel__lead { max-width: 68ch; font-size: 1.03rem; line-height: 1.68; color: var(--ink-soft); }
.family-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(265px, 0.7fr); gap: clamp(2rem, 5vw, 4.5rem); align-items: start; }
.family-grid .prose p { color: var(--ink-soft); font-size: 0.94rem; }
.family-facts { padding: 1.35rem 1.35rem 1.2rem; border: 1px solid var(--line); border-radius: 2px 16px 2px 16px; background: rgba(255, 255, 255, 0.045); }
.family-facts__title { margin-bottom: 1rem; font-family: var(--font-display); font-size: 2rem; font-weight: 600; line-height: 1; color: #F6E4C1; }
.family-facts dl { display: grid; gap: 0.78rem; }
.family-facts dl > div { padding-top: 0.75rem; border-top: 1px solid var(--line); }
.family-facts dl > div:first-child { padding-top: 0; border-top: 0; }
.family-facts dt { margin-bottom: 0.14rem; font-family: var(--font-ui); font-size: 0.62rem; font-weight: 600; letter-spacing: 0.11em; text-transform: uppercase; color: var(--accent); }
.family-facts dd { font-size: 0.89rem; line-height: 1.55; color: var(--ink-soft); }
.family-facts dd span { display: block; margin-top: 0.15rem; font-size: 0.8rem; color: var(--muted); }
.family-facts__death dd { color: #F7D49B; }
.family-facts__foot { margin-top: 1rem; padding-top: 0.9rem; border-top: 1px solid var(--line); font-family: var(--font-ui); font-size: 0.72rem; line-height: 1.55; letter-spacing: 0.035em; color: var(--muted); }

.death-block {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(300px, 0.8fr);
  gap: clamp(2rem, 5vw, 4.8rem);
  align-items: start;
  margin-top: clamp(3.2rem, 6vw, 5.5rem);
  padding-top: clamp(2.5rem, 4.5vw, 3.7rem);
  border-top: 1px solid var(--line);
}
.death-main .section-head { margin-bottom: 1.2rem; }
.death-main > p { max-width: 66ch; font-size: 0.96rem; line-height: 1.7; color: var(--muted); }
.death-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 1.6rem; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.death-facts > div { padding: 1rem 1rem 1rem 0; border-bottom: 1px solid var(--line); }
.death-facts > div:nth-last-child(-n + 2) { border-bottom: 0; }
.death-facts > div:nth-child(even) { padding-left: 1rem; border-left: 1px solid var(--line); }
.death-facts dt { font-family: var(--font-display); font-size: 1.32rem; font-weight: 600; line-height: 1.12; color: var(--heading-accent); }
.death-facts dd { margin-top: 0.24rem; font-family: var(--font-ui); font-size: 0.69rem; line-height: 1.5; letter-spacing: 0.035em; color: var(--muted); }
.legend-card {
  padding: 1.45rem 1.4rem;
  border: 1px solid rgba(153, 45, 39, 0.28);
  border-top: 3px solid var(--brand);
  border-radius: 2px 18px 2px 18px;
  background: linear-gradient(160deg, rgba(185, 67, 55, 0.075), var(--card));
  box-shadow: var(--shadow-soft);
}
[data-theme="dark"] .legend-card { background: linear-gradient(160deg, rgba(185, 67, 55, 0.1), var(--card)); border-top-color: #C9574C; }
.legend-card__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.7rem; margin-bottom: 1rem; }
.legend-card__head .icon { width: 1.5rem; height: 1.5rem; color: var(--brand-bright); }
[data-theme="dark"] .legend-card__head .icon { color: #E18C7D; }
.legend-card .display { margin-bottom: 0.85rem; font-size: clamp(1.9rem, 3vw, 2.45rem); }
.legend-card__claim { margin-bottom: 0.85rem; font-family: var(--font-display); font-size: 1.42rem; font-style: italic; font-weight: 500; line-height: 1.25; color: var(--ink); }
.legend-card p { font-size: 0.89rem; line-height: 1.68; color: var(--muted); }
.legend-card p + p { margin-top: 0.8rem; }
.legend-card .legend-card__small { font-size: 0.82rem; line-height: 1.64; color: var(--muted); }
.legend-card__small strong { color: var(--ink-soft); }

.balance { padding-block: clamp(4.5rem, 8.5vw, 8rem); }
.balance > .shell > .display { max-width: 24ch; margin-bottom: clamp(2rem, 4vw, 3rem); font-size: clamp(2.4rem, 4.7vw, 4.3rem); }
.balance-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid var(--line-strong); border-bottom: 1px solid var(--line-strong); }
.balance-grid article { padding: 1.6rem 1.6rem 1.5rem; border-left: 1px solid var(--line); }
.balance-grid article:first-child { padding-left: 0; border-left: 0; }
.balance-grid__no { display: block; margin-bottom: 1.2rem; font-family: var(--font-ui); font-size: 0.63rem; font-weight: 600; letter-spacing: 0.1em; color: var(--accent); }
.balance-grid h3 { margin-bottom: 0.65rem; font-family: var(--font-display); font-size: 2rem; font-weight: 600; line-height: 1; color: var(--heading-accent); }
.balance-grid p { font-size: 0.9rem; line-height: 1.67; color: var(--muted); }
.balance-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem 2.5rem; margin-top: 1.8rem; }
.balance-foot p { flex: 1 1 560px; max-width: 78ch; font-size: 0.96rem; line-height: 1.72; color: var(--ink-soft); }

/* --------------------------------------------------------------------------
   13. Zeitleiste und Quellen-Explorer
   -------------------------------------------------------------------------- */
.search-field { position: relative; display: flex; align-items: center; width: 100%; max-width: 760px; }
.search-field > .icon {
  position: absolute;
  left: 1rem;
  z-index: 1;
  width: 1.2rem;
  height: 1.2rem;
  color: var(--accent);
  pointer-events: none;
}
.search-field input {
  width: 100%;
  height: 54px;
  padding: 0.82rem 3.1rem 0.82rem 2.85rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--field-bg);
  color: var(--ink);
  font-family: var(--font-ui);
  font-size: 0.94rem;
  line-height: 1.4;
  box-shadow: var(--shadow-soft);
  -webkit-appearance: none;
  appearance: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}
.search-field input::placeholder { color: var(--muted); opacity: 0.95; }
.search-field input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 24%, transparent), var(--shadow-soft);
}
.search-field input::-webkit-search-decoration,
.search-field input::-webkit-search-cancel-button,
.search-field input::-webkit-search-results-button { display: none; -webkit-appearance: none; }
.search-field:focus-within > .icon { color: var(--ink); }
.search-clear {
  position: absolute;
  right: 0.52rem;
  top: 50%;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  padding: 0;
  transform: translateY(-50%);
  border: 0;
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink-soft);
  transition: background-color 0.18s ease, color 0.18s ease;
}
.search-clear:hover { background: var(--accent); color: #211710; }
.search-clear .icon { width: 1.05em; height: 1.05em; stroke-width: 2; }

.explorer__top { display: grid; gap: 0.7rem; }
.explorer__help { max-width: 82ch; font-family: var(--font-ui); font-size: 0.74rem; line-height: 1.62; color: var(--muted); }
.explorer__help a { color: var(--accent); }
.filter-row { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 1.05rem; }
.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0.43rem 0.85rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--ink-soft);
  font-family: var(--font-ui);
  font-size: 0.77rem;
  font-weight: 600;
  line-height: 1.2;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}
.filter-chip:hover { background: var(--card); border-color: var(--accent); color: var(--ink); }
.filter-chip[aria-pressed="true"] { background: var(--brand); border-color: var(--brand); color: #FFF7E8; }
[data-theme="dark"] .filter-chip[aria-pressed="true"] { background: #DFBE80; border-color: #DFBE80; color: #1F1711; }
.filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.65em;
  height: 1.65em;
  padding: 0 0.32em;
  border-radius: 999px;
  background: color-mix(in srgb, currentColor 12%, transparent);
  font-size: 0.65rem;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.result-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin-top: 1.05rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--line);
}
#timeline-status,
#sources-status { font-family: var(--font-ui); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.015em; color: var(--ink-soft); }

.timeline { display: grid; margin-top: 1.55rem; }
.timeline-item { display: grid; grid-template-columns: 84px 32px minmax(0, 1fr); column-gap: 0.9rem; --timeline-dot: #9B2D27; --timeline-accent: #9B2D27; }
.timeline-item[data-category="konstantinopel"] { --timeline-dot: #9B2D27; --timeline-accent: #9B2D27; }
.timeline-item[data-category="terraferma"] { --timeline-dot: #A27D42; --timeline-accent: #A27D42; }
.timeline-item[data-category="dogat"] { --timeline-dot: #7A1C1C; --timeline-accent: #7A1C1C; }
.timeline-item[data-category="recht-kunst"] { --timeline-dot: #77618A; --timeline-accent: #77618A; }
.timeline-item[data-category="familie"] { --timeline-dot: #5B7167; --timeline-accent: #5B7167; }
[data-theme="dark"] .timeline-item[data-category="konstantinopel"] { --timeline-dot: #DA766A; --timeline-accent: #D4786D; }
[data-theme="dark"] .timeline-item[data-category="terraferma"] { --timeline-dot: #DDB878; --timeline-accent: #D8B374; }
[data-theme="dark"] .timeline-item[data-category="dogat"] { --timeline-dot: #DC8176; --timeline-accent: #D4786D; }
[data-theme="dark"] .timeline-item[data-category="recht-kunst"] { --timeline-dot: #C0A4D2; --timeline-accent: #B59AC7; }
[data-theme="dark"] .timeline-item[data-category="familie"] { --timeline-dot: #9EBBAE; --timeline-accent: #98B5A8; }
.timeline-date { padding-top: 0.52rem; text-align: right; }
.timeline-date__day { display: block; font-family: var(--font-ui); font-size: 0.63rem; font-weight: 600; letter-spacing: 0.065em; line-height: 1.45; text-transform: uppercase; color: var(--muted); }
.timeline-date__year { display: block; margin-top: 0.12rem; font-family: var(--font-display); font-size: 2.05rem; font-weight: 600; line-height: 1; letter-spacing: -0.02em; color: var(--heading-accent); }
.timeline-spine { position: relative; display: flex; justify-content: center; }
.timeline-spine::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  transform: translateX(-50%);
  background: linear-gradient(to bottom, transparent, var(--line-strong) 7%, var(--line-strong) 93%, transparent);
}
.timeline-item:first-child .timeline-spine::before { top: 1.28rem; }
.timeline-item:last-child .timeline-spine::before { bottom: auto; height: 1.45rem; }
.timeline-dot {
  position: relative;
  z-index: 1;
  display: block;
  width: 13px;
  height: 13px;
  margin-top: 1.05rem;
  border: 3px solid var(--sand);
  border-radius: 50%;
  background: var(--timeline-dot);
  box-shadow: 0 0 0 1px var(--line-strong);
}
.timeline-card {
  margin-bottom: 1.05rem;
  padding: 1.2rem 1.35rem 1.1rem;
  border: 1px solid var(--line);
  border-left: 3px solid var(--timeline-accent);
  border-radius: 2px 15px 15px 2px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.timeline-card:hover { border-color: var(--line-strong); box-shadow: var(--shadow); }
.timeline-item:last-child .timeline-card { margin-bottom: 0; }
.timeline-card__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin-bottom: 0.62rem; }
.event-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.56rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--muted);
  font-family: var(--font-ui);
  font-size: 0.6rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
.event-badge--category { color: var(--ink-soft); }
.event-badge--flag { border-color: color-mix(in srgb, var(--accent) 38%, transparent); background: var(--ref-bg); color: var(--accent); }
.timeline-card__title {
  margin-bottom: 0.42rem;
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 2.3vw, 1.95rem);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.01em;
  color: var(--ink);
  text-wrap: balance;
}
.timeline-card__text { max-width: 76ch; margin-bottom: 0.6rem; font-size: 0.92rem; line-height: 1.67; color: var(--ink-soft); text-wrap: pretty; }
.timeline-card__refs { font-family: var(--font-ui); font-size: 0.68rem; color: var(--muted); }
.timeline-card__refs .refs { margin-left: 0; }

.empty-state {
  max-width: 580px;
  margin: 1.8rem auto 0;
  padding: 2.4rem 1.5rem 2.2rem;
  border: 1px dashed var(--line-strong);
  border-radius: 4px 18px 4px 18px;
  background: var(--card);
  text-align: center;
}
.empty-state__mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: var(--surface);
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 600;
}
.empty-state h3,
.empty-state h4 { margin-bottom: 0.35rem; font-family: var(--font-display); font-size: 2rem; font-weight: 600; line-height: 1.05; color: var(--ink); }
.empty-state p { max-width: 44ch; margin: 0 auto 1.2rem; color: var(--muted); font-size: 0.9rem; line-height: 1.65; }

/* Quellenapparat */
.method-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-bottom: clamp(3rem, 6vw, 5rem);
  border-top: 1px solid var(--line-strong);
  border-bottom: 1px solid var(--line-strong);
}
.method-card { padding: 1.5rem 1.35rem 1.45rem; border-left: 1px solid var(--line); }
.method-card:first-child { padding-left: 0; border-left: 0; }
.method-card__no { display: block; margin-bottom: 0.9rem; font-family: var(--font-ui); font-size: 0.63rem; font-weight: 600; letter-spacing: 0.11em; color: var(--accent); }
.method-card h3 { margin-bottom: 0.55rem; font-family: var(--font-display); font-size: 1.5rem; font-weight: 600; line-height: 1.08; color: var(--ink); text-wrap: balance; }
.method-card p { font-size: 0.86rem; line-height: 1.65; color: var(--muted); }
.lead-sources { margin-bottom: clamp(3rem, 6vw, 5rem); }
.lead-source-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.lead-source {
  display: flex;
  flex-direction: column;
  padding: 1.3rem 1.3rem 1.15rem;
  border: 1px solid var(--line);
  border-radius: 2px 17px 2px 17px;
  background: var(--card);
  box-shadow: var(--shadow-soft);
}
.lead-source__type { margin-bottom: 0.55rem; font-family: var(--font-ui); font-size: 0.6rem; font-weight: 600; letter-spacing: 0.105em; line-height: 1.55; text-transform: uppercase; color: var(--accent); }
.lead-source h4 { margin-bottom: 0.55rem; font-family: var(--font-display); font-size: 1.48rem; font-weight: 600; line-height: 1.1; color: var(--ink); text-wrap: balance; }
.lead-source h4 a { color: var(--ink); text-decoration: none; }
.lead-source h4 a:hover { color: var(--accent); text-decoration: underline; text-underline-offset: 0.18em; }
.lead-source h4 .icon { width: 0.7em; height: 0.7em; margin-left: 0.12em; color: var(--accent); stroke-width: 2; vertical-align: 0.02em; }
.lead-source p { margin-bottom: 1rem; font-size: 0.86rem; line-height: 1.64; color: var(--muted); }
.lead-source__refs { margin-top: auto; font-family: var(--font-ui); font-size: 0.67rem; letter-spacing: 0.02em; color: var(--muted); }
.all-sources .section-head { max-width: 900px; }
.explorer--sources { margin-top: 1.4rem; }
.source-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; align-items: start; margin-top: 1.35rem; }
.source-item {
  display: grid;
  grid-template-columns: 2.15rem minmax(0, 1fr);
  gap: 0.55rem;
  padding: 0.95rem 1rem;
  border: 1px solid var(--line);
  border-radius: 2px 12px 2px 12px;
  background: var(--card);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}
.source-item:target {
  border-color: var(--focus);
  background: var(--target-bg);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--focus) 42%, transparent);
}
.source-item__no { padding-top: 0.19rem; font-family: var(--font-ui); font-size: 0.68rem; font-weight: 600; color: var(--accent); font-variant-numeric: tabular-nums; }
.source-item__title { margin-bottom: 0.38rem; font-family: var(--font-body); font-size: 0.94rem; font-weight: 600; line-height: 1.46; color: var(--ink); overflow-wrap: anywhere; }
.source-item__title a { color: var(--ink); text-decoration: none; }
.source-item__title a:hover { color: var(--accent); text-decoration: underline; text-underline-offset: 0.18em; }
.source-item__title .icon { width: 0.78em; height: 0.78em; margin-left: 0.16em; color: var(--accent); stroke-width: 2; display: inline-block; vertical-align: 0; }
.source-item__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem 0.55rem; font-family: var(--font-ui); font-size: 0.65rem; line-height: 1.55; color: var(--muted); }
.source-type {
  display: inline-flex;
  align-items: center;
  padding: 0.13rem 0.45rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font-family: var(--font-ui);
  font-size: 0.58rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.055em;
  text-transform: uppercase;
  color: var(--ink-soft);
  background: var(--surface);
}
.source-item__note { margin-top: 0.4rem; font-size: 0.79rem; line-height: 1.55; color: var(--muted); }

/* --------------------------------------------------------------------------
   14. App-Installation und iOS-Anleitung
   -------------------------------------------------------------------------- */
.section--install {
  overflow: hidden;
  padding-block: clamp(4rem, 8vw, 7.4rem);
  background-color: #4A1013;
  background-image:
    radial-gradient(ellipse at 85% 10%, rgba(232, 196, 126, 0.22), transparent 42%),
    radial-gradient(ellipse at 0% 100%, rgba(24, 4, 5, 0.44), transparent 50%),
    linear-gradient(138deg, #3B0B0E 0%, #5D1518 47%, #7A1C1C 100%);
  color: #F8EFDF;
  --ink: #F8EFDF;
  --ink-soft: #F0E2CC;
  --muted: #D9C8AD;
  --line: rgba(237, 212, 163, 0.25);
  --line-strong: rgba(237, 212, 163, 0.44);
  --accent: #EDD098;
  --heading-accent: #F1D79F;
  --focus: #F8E5B9;
  --ref-bg: rgba(237, 208, 152, 0.14);
  --ref-ink: #F5DDAE;
  --selection-bg: #EBD096;
  --selection-ink: #26150F;
}
.section--install::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: repeating-linear-gradient(90deg, transparent 0 122px, rgba(241, 216, 168, 0.045) 122px 123px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 74%);
  mask-image: linear-gradient(to bottom, #000, transparent 74%);
}
.install-layout { display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(300px, 0.82fr); gap: clamp(2.2rem, 6vw, 6rem); align-items: center; }
.install-copy .display { margin-bottom: 1rem; }
.install-features { display: grid; gap: 0.7rem; margin: 1.5rem 0 1.7rem; }
.install-features li { display: flex; align-items: flex-start; gap: 0.7rem; font-size: 0.93rem; line-height: 1.62; color: #EEDFC9; }
.install-features .icon { width: 1.1rem; height: 1.1rem; margin-top: 0.26rem; color: #E7C98B; stroke-width: 2.2; }
.install-features strong { color: #FFF4DF; }
.install-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1rem; }
.install-note { font-family: var(--font-ui); font-size: 0.71rem; letter-spacing: 0.04em; color: #D6C3A7; }
.install-hint { max-width: 62ch; margin-top: 1rem; font-family: var(--font-ui); font-size: 0.76rem; line-height: 1.62; color: #D5C3A8; }
.ios-guide {
  padding: clamp(1.3rem, 2.8vw, 2rem);
  border: 1px solid rgba(237, 212, 163, 0.62);
  border-radius: 4px 24px 4px 24px;
  background: #FBF6EB;
  color: #2B221D;
  box-shadow: 0 26px 60px rgba(16, 4, 4, 0.36);
  --ink: #2B221D;
  --ink-soft: #44382F;
  --muted: #6B5B4B;
  --line: rgba(72, 46, 27, 0.16);
  --accent: #7A1C1C;
  --focus: #7A1C1C;
}
.ios-guide__head { display: flex; align-items: center; gap: 0.9rem; margin-bottom: 1.15rem; }
.ios-guide__icon { display: grid; place-items: center; flex: 0 0 auto; width: 46px; height: 46px; border-radius: 50%; background: #7A1C1C; color: #F4DBA6; }
.ios-guide__icon .icon { width: 1.35rem; height: 1.35rem; }
.ios-guide .eyebrow { margin-bottom: 0.15rem; color: #7A1C1C; }
.ios-guide h3 { font-family: var(--font-display); font-size: clamp(1.7rem, 2.6vw, 2.2rem); font-weight: 600; line-height: 1.03; color: #2B221D; text-wrap: balance; }
.ios-steps { display: grid; gap: 0.78rem; margin-bottom: 1rem; }
.ios-steps li { display: flex; align-items: flex-start; gap: 0.8rem; padding-top: 0.78rem; border-top: 1px solid var(--line); }
.ios-steps li:first-child { padding-top: 0; border-top: 0; }
.ios-steps__no { display: grid; place-items: center; flex: 0 0 auto; width: 27px; height: 27px; margin-top: 0.08rem; border-radius: 50%; background: #7A1C1C; color: #FFF7E8; font-family: var(--font-ui); font-size: 0.74rem; font-weight: 600; line-height: 1; }
.ios-steps li div strong { display: block; margin-bottom: 0.12rem; font-family: var(--font-ui); font-size: 0.8rem; font-weight: 600; letter-spacing: 0.02em; color: #2B221D; }
.ios-steps li div p { font-family: var(--font-ui); font-size: 0.78rem; line-height: 1.56; color: #605142; }
.ios-guide__note { display: flex; align-items: flex-start; gap: 0.5rem; padding-top: 0.85rem; border-top: 1px solid var(--line); font-family: var(--font-ui); font-size: 0.72rem; line-height: 1.56; color: #6A5B4C; }
.ios-guide__note .icon { margin-top: 0.2rem; color: #7A1C1C; }

/* --------------------------------------------------------------------------
   15. Footer, Bottom-Navigation, Dialoge, Update-Hinweis
   -------------------------------------------------------------------------- */
.site-footer {
  padding-block: clamp(2.8rem, 5vw, 4.2rem) 1.6rem;
  border-top: 3px solid var(--gold);
  background: #1E1714;
  color: #EADFCC;
  --ink: #F4EAD9;
  --ink-soft: #EADDC8;
  --muted: #BFAF99;
  --accent: #DFBF82;
  --line: rgba(228, 203, 156, 0.17);
  --line-strong: rgba(228, 203, 156, 0.34);
}
.footer__grid { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2.2rem 4rem; padding-bottom: 2rem; border-bottom: 1px solid var(--line); }
.footer__brand { display: flex; align-items: center; gap: 0.9rem; }
.footer__brand img { width: 54px; height: 54px; border-radius: 11px; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.32); }
.footer__name { font-family: var(--font-display); font-size: 2rem; font-weight: 600; line-height: 1; color: #F7EAD2; }
.footer__tagline { margin-top: 0.3rem; font-family: var(--font-ui); font-size: 0.76rem; letter-spacing: 0.04em; color: #D0BFA5; }
.footer__tagline span { color: #E6C98F; }
.footer__nav { display: flex; flex-wrap: wrap; gap: 2.2rem 4.5rem; }
.footer__nav > div { display: flex; flex-direction: column; gap: 0.35rem; }
.footer__nav-title { margin-bottom: 0.35rem; font-family: var(--font-ui); font-size: 0.63rem; font-weight: 600; letter-spacing: 0.13em; text-transform: uppercase; color: #DBBB80; }
.footer__nav a { width: fit-content; padding: 0.1rem 0; color: #E7DAC5; font-family: var(--font-ui); font-size: 0.82rem; line-height: 1.65; text-decoration: none; }
.footer__nav a:hover { color: #FFF6E4; text-decoration: underline; text-decoration-color: #DBBB80; text-underline-offset: 0.22em; }
.footer__bottom { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 1.5rem; padding-top: 1.6rem; }
.footer__colophon { display: grid; gap: 0.55rem; max-width: 900px; font-family: var(--font-ui); font-size: 0.71rem; line-height: 1.66; color: #BFAF99; }
.footer__colophon strong { color: #E6D7C0; font-weight: 600; }
.footer__colophon a { color: #DFBF82; }
.footer__disclaimer { margin-top: 0.2rem; color: #A89986; }
.footer__top { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.45rem 0; color: #E6C787; font-family: var(--font-ui); font-size: 0.75rem; font-weight: 600; text-decoration: none; white-space: nowrap; }
.footer__top:hover { color: #FFF5E0; }
.footer__top .icon { width: 1em; height: 1em; }

.bottom-nav {
  position: fixed;
  z-index: 96;
  right: 0;
  bottom: 0;
  left: 0;
  display: none;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  padding: 0.32rem 0.35rem calc(0.32rem + env(safe-area-inset-bottom));
  border-top: 1px solid var(--line-strong);
  background: var(--nav-bg);
  box-shadow: 0 -10px 30px rgba(25, 14, 9, 0.12);
  -webkit-backdrop-filter: blur(18px) saturate(1.2);
  backdrop-filter: blur(18px) saturate(1.2);
}
.bottom-nav a {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.18rem;
  min-height: 54px;
  padding: 0.3rem 0.15rem;
  border-radius: 11px;
  color: var(--muted);
  font-family: var(--font-ui);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.065em;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  transition: color 0.18s ease, background-color 0.18s ease;
}
.bottom-nav .icon { width: 21px; height: 21px; stroke-width: 1.65; }
.bottom-nav a:hover { color: var(--ink); }
.bottom-nav a[aria-current="location"] { color: var(--accent); background: var(--nav-active-bg); }

html.dialog-open { overflow: hidden; }
dialog.dialog {
  max-width: none;
  max-height: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
  overflow: visible;
}
dialog.dialog::backdrop {
  background: rgba(16, 9, 7, 0.76);
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
}
.dialog[open] { animation: dialog-in 0.25s ease both; }
@keyframes dialog-in {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: none; }
}
.dialog__panel {
  width: min(720px, calc(100vw - 2rem));
  max-height: min(88dvh, 900px);
  padding: clamp(1.25rem, 3.2vw, 2.3rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--line-strong) transparent;
  border: 1px solid var(--line-strong);
  border-radius: 4px 24px 4px 24px;
  background: var(--paper-soft);
  color: var(--ink);
  box-shadow: 0 30px 80px rgba(3, 2, 1, 0.5);
}
.menu-panel { width: min(800px, calc(100vw - 2rem)); }
.install-dialog .dialog__panel { width: min(880px, calc(100vw - 2rem)); }
.dialog__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 1.2rem; margin-bottom: 1.2rem; }
.dialog__head .eyebrow { margin-bottom: 0.25rem; }
.dialog__head h2 { font-family: var(--font-display); font-size: clamp(2.1rem, 4vw, 3rem); font-weight: 600; line-height: 1; letter-spacing: -0.018em; }
.dialog__close { flex: 0 0 auto; border: 1px solid var(--line); background: var(--card); }
.menu-groups { display: grid; grid-template-columns: 1fr 1.15fr; gap: 1.2rem 2rem; align-items: start; }
.menu-group { display: flex; flex-direction: column; }
.menu-group--chapters { grid-column: 2; grid-row: 1 / span 2; }
.menu-group__title { margin-bottom: 0.45rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--line); font-family: var(--font-ui); font-size: 0.63rem; font-weight: 600; letter-spacing: 0.13em; text-transform: uppercase; color: var(--accent); }
.menu-link { display: flex; align-items: flex-start; gap: 0.7rem; padding: 0.55rem 0.45rem; border-bottom: 1px solid var(--line); border-radius: 6px 6px 0 0; color: var(--ink); text-decoration: none; transition: background-color 0.15s ease, color 0.15s ease; }
.menu-link:hover { background: var(--surface); color: var(--ink); }
.menu-link__no { flex: 0 0 auto; min-width: 1.9rem; padding-top: 0.25rem; font-family: var(--font-ui); font-size: 0.62rem; font-weight: 600; letter-spacing: 0.05em; line-height: 1.4; text-transform: uppercase; color: var(--accent); }
.menu-link > span:last-child { display: flex; flex-direction: column; min-width: 0; }
.menu-link strong { font-family: var(--font-display); font-size: 1.38rem; font-weight: 600; line-height: 1.08; letter-spacing: -0.006em; }
.menu-link strong em { color: var(--heading-accent); }
.menu-link small { margin-top: 0.07rem; font-family: var(--font-ui); font-size: 0.68rem; line-height: 1.42; color: var(--muted); }
.menu-foot { margin-top: 1rem; padding-top: 0.85rem; border-top: 1px solid var(--line); font-family: var(--font-ui); font-size: 0.72rem; color: var(--muted); }
.menu-foot a { color: var(--accent); }
.install-dialog__intro { max-width: 72ch; margin-bottom: 1.2rem; font-size: 0.93rem; line-height: 1.66; color: var(--ink-soft); }
.install-dialog__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.platform-guide { padding: 1.25rem 1.25rem 1.15rem; border: 1px solid var(--line); border-radius: 2px 15px 2px 15px; background: var(--card); }
.platform-guide:focus { outline: 3px solid var(--focus); outline-offset: 3px; }
.platform-guide--ios { border-top: 2px solid var(--brand); }
.platform-guide h3 { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.8rem; font-family: var(--font-display); font-size: 1.6rem; font-weight: 600; line-height: 1.05; color: var(--ink); }
.platform-guide__icon { display: grid; place-items: center; flex: 0 0 auto; width: 32px; height: 32px; border-radius: 50%; background: var(--surface); color: var(--accent); }
.platform-guide__icon .icon { width: 1.12rem; height: 1.12rem; }
.platform-guide ol { display: grid; gap: 0.55rem; padding-left: 1.2rem; list-style: decimal; font-family: var(--font-ui); font-size: 0.82rem; line-height: 1.58; color: var(--ink-soft); }
.platform-guide ol li { padding-left: 0.15rem; }
.platform-guide ol li::marker { color: var(--accent); font-weight: 600; }
.platform-guide__note { margin-top: 0.85rem; padding-top: 0.75rem; border-top: 1px solid var(--line); font-family: var(--font-ui); font-size: 0.72rem; line-height: 1.55; color: var(--muted); }
.install-dialog__privacy { display: flex; align-items: flex-start; gap: 0.55rem; margin-top: 1rem; font-family: var(--font-ui); font-size: 0.72rem; line-height: 1.58; color: var(--muted); }
.install-dialog__privacy .icon { margin-top: 0.18rem; color: var(--accent); }
.dialog__actions { display: flex; justify-content: flex-end; margin-top: 1.2rem; }
.dialog__actions .button { min-width: 140px; }

.update-banner {
  position: fixed;
  z-index: 120;
  right: 1rem;
  bottom: 1rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem 1rem;
  max-width: min(560px, calc(100vw - 2rem));
  padding: 0.85rem 0.9rem 0.85rem 1.05rem;
  border: 1px solid var(--line-strong);
  border-left: 3px solid var(--gold);
  border-radius: 2px 14px 2px 14px;
  background: var(--card);
  color: var(--ink);
  box-shadow: var(--shadow);
  font-family: var(--font-ui);
  font-size: 0.78rem;
  line-height: 1.45;
}
.update-banner__text { display: flex; flex: 1 1 200px; flex-direction: column; gap: 0.1rem; }
.update-banner__text strong { font-weight: 600; }
.update-banner__text span { font-size: 0.72rem; color: var(--muted); }
.update-banner__action { flex: 0 0 auto; min-height: 38px; padding: 0.45rem 0.8rem; font-size: 0.78rem; box-shadow: none; }
.update-banner__close { flex: 0 0 auto; width: 34px; height: 34px; }

/* --------------------------------------------------------------------------
   16. Responsive Feinabstimmung
   -------------------------------------------------------------------------- */
@media (max-width: 1180px) {
  .desktop-nav { display: none; }
  .menu-toggle { display: inline-flex; }
  .header-tools { margin-left: auto; }
}

@media (max-width: 1080px) {
  .phase-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .phase-card { min-height: 0; }
  .chapter-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lead-source-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 980px) {
  .hero__grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "head" "copy" "visual" "facts";
    row-gap: 1.45rem;
  }
  .hero__visual { justify-self: center; width: min(76vw, 356px); margin-top: 0.25rem; }
  .hero h1 { font-size: clamp(4.4rem, 17vw, 7.2rem); }
  .hero__copy { max-width: 68ch; }
  .hero__facts { margin-top: 0.9rem; }
  .overview__top { grid-template-columns: minmax(0, 1fr); gap: 2.2rem; }
  .corrections { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .correction { grid-template-columns: 1fr; gap: 0.5rem; }
  .correction__year { min-width: 0; }
  .correction .refs { margin-top: 0.15rem; }
  .prose-grid { grid-template-columns: minmax(0, 1fr); gap: 1.8rem; }
  .margin-note, .side-facts, .evidence-window, .source-window, .not-proven { position: static; }
  .split-chapter { grid-template-columns: minmax(0, 1fr); gap: 1.8rem; }
  .peace-layout { grid-template-columns: minmax(0, 1fr); gap: 1.8rem; }
  .reform-layout { grid-template-columns: minmax(0, 1fr); gap: 1.5rem; }
  .death-block { grid-template-columns: minmax(0, 1fr); gap: 2rem; }
  .family-grid { grid-template-columns: minmax(0, 1fr); gap: 1.8rem; }
  .family-facts { max-width: 520px; }
  .install-layout { grid-template-columns: minmax(0, 1fr); gap: 2rem; }
  .ios-guide { max-width: 620px; }
  .method-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .method-card { border-top: 1px solid var(--line); }
  .method-card:nth-child(-n + 2) { border-top: 0; }
  .method-card:nth-child(odd) { padding-left: 0; border-left: 0; }
  .method-card:nth-child(even) { padding-right: 0; }
  .powers-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .power-card:last-child { grid-column: 1 / -1; }
  .balance-grid { grid-template-columns: minmax(0, 1fr); }
  .balance-grid article { padding: 1.35rem 0; border-left: 0; border-top: 1px solid var(--line); }
  .balance-grid article:first-child { border-top: 0; padding-top: 0; }
  .balance-grid article:last-child { padding-bottom: 0; }
  .source-list { grid-template-columns: minmax(0, 1fr); }
  .myth-panel__foot { grid-template-columns: minmax(0, 1fr); gap: 1.5rem; }
  .election-panel { grid-template-columns: minmax(0, 1fr); gap: 1.6rem; }
  .election-date { max-width: 300px; }
}

@media (max-width: 900px) {
  html { scroll-padding-top: 72px; }
  .bottom-nav { display: grid; }
  body { padding-bottom: calc(4.05rem + env(safe-area-inset-bottom)); }
  .install-button { width: 40px; height: 40px; padding: 0; border-radius: 50%; }
  .install-button [data-install-label] { display: none; }
  .voices-grid { grid-template-columns: minmax(0, 1fr); }
  .number-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .number-grid > div { padding: 1.2rem 1.1rem; }
  .number-grid > div:nth-child(odd) { padding-left: 0; border-left: 0; }
  .number-grid > div:nth-child(-n + 2) { border-bottom: 1px solid var(--line); }
  .update-banner { right: 0.65rem; bottom: calc(4.65rem + env(safe-area-inset-bottom)); left: 0.65rem; max-width: none; }
}

@media (max-width: 820px) {
  .lead-source-grid { grid-template-columns: minmax(0, 1fr); }
  .culture-grid { grid-template-columns: minmax(0, 1fr); }
  .interpretation-card { grid-template-columns: minmax(0, 1fr); gap: 1.2rem; align-items: start; }
  .myth-compare { grid-template-columns: minmax(0, 1fr); }
  .myth-panel__head { align-items: flex-start; }
  .myth-panel__head .display { max-width: 16ch; }
  .date-check { grid-template-columns: auto auto auto; }
  .date-check p { grid-column: 1 / -1; padding-top: 0.8rem; padding-left: 0; border-top: 1px solid var(--line); border-left: 0; }
}

@media (max-width: 700px) {
  :root { --section-space: clamp(3.6rem, 11vw, 5.4rem); }
  html { scroll-padding-top: 66px; }
  .header-inner { min-height: 62px; gap: 0.5rem; }
  .brand { gap: 0.55rem; }
  .brand__mark { width: 36px; height: 36px; border-radius: 8px; }
  .brand__name { font-size: 1.36rem; }
  .brand__sub { font-size: 0.53rem; letter-spacing: 0.1em; }
  .header-tools { gap: 0.08rem; }
  .icon-button { width: 40px; height: 40px; }
  .menu-toggle { width: 40px; padding: 0; }
  .menu-toggle__label { display: none; }
  .hero { padding-top: 2.4rem; padding-bottom: 1.7rem; }
  .hero__eyebrow { font-size: 0.62rem; letter-spacing: 0.13em; }
  .hero h1 { font-size: clamp(4.15rem, 18.5vw, 6.6rem); margin-top: 0.55rem; margin-bottom: 1.1rem; }
  .hero__roles { font-size: 0.7rem; line-height: 1.8; letter-spacing: 0.09em; margin-bottom: 1.35rem; }
  .hero__lead { font-size: 1.01rem; line-height: 1.68; }
  .hero__visual { width: min(78vw, 330px); }
  .hero__visual figcaption { font-size: 0.67rem; padding-inline: 0.1rem; }
  .hero__actions { gap: 0.6rem; }
  .hero__actions .button { min-height: 46px; padding: 0.72rem 1.05rem; font-size: 0.86rem; }
  .hero__facts { grid-template-columns: minmax(0, 1fr); padding-top: 0.95rem; }
  .hero__facts > div { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding: 0.65rem 0; border-left: 0; border-top: 1px solid var(--hero-line); }
  .hero__facts > div:first-child { padding-top: 0; border-top: 0; }
  .hero__facts dt { font-size: 1.46rem; }
  .hero__facts dd { max-width: 52%; margin-top: 0; text-align: right; font-size: 0.62rem; line-height: 1.5; }
  .fact-note { font-size: 0.6rem; }
  .corrections { grid-template-columns: minmax(0, 1fr); }
  .correction { grid-template-columns: auto minmax(0, 1fr) auto; gap: 0.85rem; }
  .correction__year { min-width: 3.15rem; font-size: 1.95rem; }
  .chapter-grid { grid-template-columns: minmax(0, 1fr); }
  .chapter-card { min-height: 0; padding: 1.25rem 1.25rem 1.15rem; }
  .chapter-card__meta { margin-bottom: 1rem; }
  .chapter-card__no { top: 0.95rem; right: 1.05rem; }
  .chapter-card__go { margin-top: 0.3rem; }
  .chapters { margin-top: 3.2rem; padding-top: 2.2rem; }
  .pull-note { margin: 1.8rem 0; padding: 1.35rem 1.2rem 1.25rem 1.65rem; }
  .myth-panel { border-radius: 3px 18px 3px 18px; }
  .myth-panel__head { flex-direction: column; gap: 0.85rem; }
  .myth-panel__head .display { max-width: none; }
  .stamp { align-self: flex-start; transform: rotate(-2deg); }
  .myth-panel__lead { margin-bottom: 1.4rem; }
  .myth-panel__foot { margin-top: 1.3rem; }
  .process-steps li { grid-template-columns: minmax(0, 1fr); gap: 0.25rem; padding: 0.95rem 0; }
  .process-steps__date { padding-top: 0; }
  .process-steps__accent { margin-inline: -0.8rem; padding-inline: 0.8rem; }
  .phase-grid { grid-template-columns: minmax(0, 1fr); margin-top: 2rem; }
  .phase-card { padding: 1.2rem 1.2rem 1.15rem; }
  .phase-card__top { margin-bottom: 1rem; }
  .date-check { grid-template-columns: minmax(0, 1fr); gap: 0.7rem; }
  .date-check__vs { display: none; }
  .date-check__item { flex-direction: row; align-items: baseline; gap: 0.55rem; flex-wrap: wrap; }
  .date-check p { margin-top: 0.2rem; }
  .closing-split { align-items: flex-start; flex-direction: column; }
  .powers-grid { grid-template-columns: minmax(0, 1fr); }
  .power-card:last-child { grid-column: auto; }
  .definition-band { grid-template-columns: minmax(0, 1fr); }
  .definition-band > div + div { border-top: 1px solid var(--line); border-left: 0; }
  .reform-card { padding: 1.2rem 1.15rem; }
  .myth-detail { font-size: 0.87rem; }
  .source-details summary { padding: 0.9rem 0.95rem; }
  .source-details__body { padding: 0 0.95rem 0.95rem; }
  .death-facts { grid-template-columns: minmax(0, 1fr); }
  .death-facts > div,
  .death-facts > div:nth-child(even) { padding: 0.85rem 0; border-left: 0; border-bottom: 1px solid var(--line); }
  .death-facts > div:last-child { border-bottom: 0; }
  .legend-card { padding: 1.25rem 1.15rem; }
  .balance-foot { align-items: flex-start; flex-direction: column; }
  .footer__grid { gap: 1.8rem; }
  .footer__nav { gap: 1.6rem 2.8rem; }
  .footer__brand img { width: 46px; height: 46px; }
  .footer__name { font-size: 1.8rem; }
  .footer__bottom { padding-top: 1.3rem; }
  .footer__top { margin-left: auto; }
  .method-grid { grid-template-columns: minmax(0, 1fr); }
  .method-card,
  .method-card:nth-child(-n + 2),
  .method-card:nth-child(even) { padding: 1.2rem 0; border-top: 1px solid var(--line); border-left: 0; }
  .method-card:first-child { border-top: 0; padding-top: 0; }
  .method-card:last-child { padding-bottom: 0; }
  .filter-row { gap: 0.38rem; }
  .filter-chip { min-height: 38px; padding: 0.4rem 0.75rem; font-size: 0.74rem; }
  .search-field input { height: 50px; font-size: 0.88rem; padding-left: 2.65rem; }
  .search-field > .icon { left: 0.9rem; }
  .timeline-item { grid-template-columns: 64px 24px minmax(0, 1fr); column-gap: 0.6rem; }
  .timeline-date__year { font-size: 1.7rem; }
  .timeline-date__day { font-size: 0.58rem; }
  .timeline-dot { width: 12px; height: 12px; margin-top: 0.95rem; }
  .timeline-card { padding: 1rem 1rem 0.95rem; }
  .timeline-card__title { font-size: 1.5rem; }
  .timeline-card__text { font-size: 0.89rem; line-height: 1.65; }
  .source-item { padding: 0.85rem 0.85rem; }
  .dialog__panel { width: calc(100vw - 1.25rem); max-height: 90dvh; padding: 1.15rem 1.05rem 1.2rem; border-radius: 4px 18px 4px 18px; }
  .install-dialog .dialog__panel, .menu-panel { width: calc(100vw - 1.25rem); }
  .menu-groups { grid-template-columns: minmax(0, 1fr); gap: 0.8rem; }
  .menu-group--chapters { grid-column: auto; grid-row: auto; }
  .menu-link strong { font-size: 1.3rem; }
  .menu-link__no { min-width: 1.65rem; }
  .dialog__head h2 { font-size: 2rem; }
  .install-dialog__grid { grid-template-columns: minmax(0, 1fr); }
  .dialog__actions .button { width: 100%; }
}

@media (max-width: 520px) {
  :root { --gutter: 1rem; }
  .brand__sub { display: none; }
  .brand__name { font-size: 1.26rem; }
  .brand__mark { width: 34px; height: 34px; }
  .icon-button { width: 42px; height: 42px; }
  .menu-toggle { width: 42px; }
  .install-button { width: 42px; height: 42px; }
  .header-tools { gap: 0; }
  .hero__actions { flex-direction: column; align-items: stretch; }
  .hero__actions .button { width: 100%; }
  .btn-row { align-items: flex-start; flex-direction: column; gap: 0.7rem; }
  .number-grid { grid-template-columns: minmax(0, 1fr); }
  .number-grid > div,
  .number-grid > div:nth-child(odd) { padding: 1rem 0; border-left: 0; border-bottom: 1px solid var(--line); }
  .number-grid > div:first-child { padding-top: 1rem; }
  .number-grid > div:nth-child(2) { border-bottom: 1px solid var(--line); }
  .number-grid > div:last-child { border-bottom: 0; padding-bottom: 0; }
  .number-grid dt { white-space: normal; }
  .timeline { margin-top: 1.2rem; }
  .timeline-item { grid-template-columns: 22px minmax(0, 1fr); column-gap: 0.55rem; row-gap: 0.25rem; }
  .timeline-date { grid-column: 2; grid-row: 1; display: flex; align-items: baseline; flex-wrap: wrap; gap: 0.45rem; padding-top: 0; text-align: left; }
  .timeline-date__day { order: 2; }
  .timeline-date__year { order: 1; margin-top: 0; font-size: 1.72rem; }
  .timeline-spine { grid-column: 1; grid-row: 1 / span 2; }
  .timeline-spine::before { top: 0.3rem !important; bottom: 0 !important; height: auto !important; }
  .timeline-item:last-child .timeline-spine::before { bottom: auto !important; height: calc(100% - 0.2rem) !important; opacity: 0.55; }
  .timeline-dot { width: 12px; height: 12px; margin-top: 0.28rem; border-width: 3px; }
  .timeline-card { grid-column: 2; grid-row: 2; margin-bottom: 1.15rem; }
  .timeline-card__meta { gap: 0.32rem; }
  .event-badge { font-size: 0.56rem; padding: 0.2rem 0.48rem; }
  .source-item { grid-template-columns: 1.9rem minmax(0, 1fr); gap: 0.35rem; }
  .source-item__title { font-size: 0.9rem; }
  .source-item__meta { font-size: 0.61rem; gap: 0.3rem 0.4rem; }
  .result-line { align-items: flex-start; flex-direction: column; gap: 0.25rem; }
  .install-actions { align-items: flex-start; flex-direction: column; }
  .install-actions .button { width: 100%; }
  .install-note { margin-top: 0.1rem; }
  .ios-guide__head { align-items: flex-start; }
  .ios-guide__icon { width: 40px; height: 40px; }
  .footer__nav { gap: 1.5rem 2.2rem; }
  .footer__nav > div { flex: 1 1 110px; }
  .bottom-nav a { font-size: 0.58rem; letter-spacing: 0.045em; }
  .bottom-nav .icon { width: 20px; height: 20px; }
  .update-banner { padding: 0.75rem 0.75rem 0.75rem 0.85rem; gap: 0.55rem; }
  .update-banner__text { flex-basis: 100%; }
  .update-banner__action { flex: 1 1 auto; }
}

@media (max-width: 760px) {
  /* Rollentabelle: auf schmalen Displays als lesbare Karten */
  .table-wrap {
    overflow: visible;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }
  .role-table,
  .role-table tbody,
  .role-table tr,
  .role-table th,
  .role-table td { display: block; width: 100%; }
  .role-table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
  .role-table tbody { display: grid; gap: 0.9rem; }
  .role-table tbody tr {
    padding: 1.1rem 1.1rem 1.05rem;
    border: 1px solid var(--line);
    border-left: 3px solid var(--accent);
    border-radius: 2px 14px 2px 14px;
    background: var(--card);
    box-shadow: var(--shadow-soft);
  }
  .role-table tbody tr.role-table__highlight { border-left-color: var(--gold); }
  .role-table tbody th,
  .role-table tbody td { width: 100%; padding: 0; border: 0; }
  .role-table tbody td:nth-child(2),
  .role-table tbody td:nth-child(3) { width: 100%; }
  .role-table tbody td {
    margin-top: 0.85rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--line);
  }
  .role-table tbody td::before {
    content: attr(data-label);
    display: block;
    margin-bottom: 0.28rem;
    font-family: var(--font-ui);
    font-size: 0.61rem;
    font-weight: 600;
    letter-spacing: 0.11em;
    line-height: 1.45;
    text-transform: uppercase;
    color: var(--accent);
  }
  .role-name { font-size: 1.65rem; }
  .role-table thead { display: none; }
}

@media (max-width: 380px) {
  .brand__name { font-size: 1.08rem; }
  .brand__mark { width: 31px; height: 31px; }
  .icon-button, .install-button { width: 40px; height: 40px; }
  .menu-toggle { width: 40px; }
  .hero h1 { font-size: 4.05rem; }
  .hero__eyebrow { font-size: 0.57rem; letter-spacing: 0.11em; }
  .hero__roles { font-size: 0.64rem; letter-spacing: 0.075em; }
  .display { font-size: clamp(2.35rem, 12vw, 3rem); }
  .display--medium { font-size: clamp(1.95rem, 10vw, 2.5rem); }
  .correction { grid-template-columns: auto minmax(0, 1fr); }
  .correction .refs { grid-column: 2; }
  .filter-chip { font-size: 0.7rem; padding: 0.36rem 0.65rem; }
  .timeline-card { padding: 0.9rem 0.85rem; }
  .timeline-card__title { font-size: 1.38rem; }
  .source-item { padding: 0.78rem 0.75rem; }
}

/* --------------------------------------------------------------------------
   17. Bewegung, Druck und Sonderfälle
   -------------------------------------------------------------------------- */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .button:hover, .chapter-card:hover { transform: none; }
}

.noscript-note {
  padding-top: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
  background: var(--card);
  color: var(--ink-soft);
  font-family: var(--font-ui);
  font-size: 0.85rem;
  line-height: 1.6;
}
.noscript-note strong { color: var(--ink); }

@media print {
  @page { margin: 1.6cm 1.5cm; }
  html { scroll-padding-top: 0; }
  body { background: #fff !important; color: #111 !important; font-size: 10.5pt; padding: 0 !important; }
  .site-header, .bottom-nav, .install-button, .hero__actions, .overview__more, .btn-row,
  .explorer__top, .filter-row, .result-line, .empty-state, .update-banner, dialog, .site-footer__top, .footer__top,
  .section--install, .reading-progress, .skip-link, .hero__halo { display: none !important; }
  .hero, .section, .surface-dark, .family-panel, .not-proven, .evidence-window, .source-window {
    background: #fff !important;
    color: #111 !important;
    --ink: #111 !important;
    --ink-soft: #222 !important;
    --muted: #444 !important;
    --accent: #6B1717 !important;
    --heading-accent: #6B1717 !important;
    --line: #bbb !important;
    --line-strong: #999 !important;
    --card: #fff !important;
    --surface: #f1f1f1 !important;
  }
  .section { padding-block: 1.4cm 0.8cm !important; break-inside: auto; }
  .hero { padding: 0 0 0.7cm !important; }
  .hero__grid { display: block !important; }
  .hero__visual { width: 7cm !important; margin: 0 0 0.7cm !important; float: right; }
  .hero__visual figcaption { color: #333 !important; }
  .hero__caption-name { color: #111 !important; }
  .hero__caption-name cite { color: #111 !important; }
  .hero h1 { color: #111 !important; font-size: 46pt; }
  .hero__last { color: #6B1717 !important; }
  .hero__roles, .hero__eyebrow, .hero__lead { color: #222 !important; }
  .hero__facts { border-color: #999 !important; }
  .hero__facts dt, .hero__facts dd { color: #111 !important; }
  .hero__facts > div { border-color: #bbb !important; }
  .display, .display em { color: #111 !important; }
  h2, h3, h4 { break-after: avoid; }
  .myth-panel, .family-panel, .voice-card, .culture-card, .reform-card, .phase-card, .timeline-card, .chapter-card, .correction, .method-card, .power-card, .election-panel, .lead-source, .source-item, .legend-card { break-inside: avoid; box-shadow: none !important; border: 1px solid #bbb !important; }
  .myth-panel::before { display: none; }
  .chapter-grid { display: none !important; }
  .overview__top { display: block !important; }
  .corrections { margin-top: 0.5cm; }
  .prose-grid, .split-chapter, .peace-layout, .reform-layout, .death-block, .family-grid, .install-layout { display: block !important; }
  .margin-note, .side-facts, .evidence-window, .source-window, .not-proven { margin-top: 0.5cm; }
  .myth-panel__foot { display: block !important; }
  .source-details { display: none !important; }
  .phase-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; }
  .culture-grid, .voices-grid, .powers-grid, .lead-source-grid { display: block !important; }
  .culture-card, .voice-card, .power-card, .lead-source { margin-bottom: 0.4cm; }
  .footer__grid { display: block !important; }
  .footer__nav { display: none !important; }
  a { color: #111 !important; text-decoration: underline !important; }
  .ref { border: 1px solid #999 !important; background: #fff !important; color: #111 !important; }
  .section { overflow: visible !important; }
  .site-footer { background: #fff !important; color: #222 !important; padding-top: 0.8cm !important; border-top: 1px solid #999; --ink:#111 !important; --muted:#444 !important; --line:#bbb !important; }
  .footer__colophon, .footer__nav a, .footer__tagline { color: #333 !important; }
  /* Zeitleiste und Nachweise bleiben im Ausdruck vollständig erhalten;
     nur die interaktiven Such- und Filterleisten werden ausgeblendet. */
  .explorer__help, .search-field { display: none !important; }
  .source-list { display: block !important; margin-top: 0.4cm !important; }
  .source-item { margin-bottom: 0.25cm; padding: 0.25cm 0.3cm; }
  .source-item__title { font-size: 9.5pt; }
  .source-item__meta { font-size: 7.5pt; }
  .source-item__note { font-size: 8pt; }
  .timeline-item { break-inside: avoid; }
  .timeline-date__year, .source-item__no { color: #6B1717 !important; }
  .source-item__title a { text-decoration: none !important; }
  .timeline-card { padding: 0.3cm 0.35cm; margin-bottom: 0.25cm; }
  .timeline-card__text { font-size: 9pt; }
  .source-window, .evidence-window, .not-proven, .margin-note, .side-facts { padding: 0.35cm 0.4cm; }
}
`````

## 3. `app.js`

*Zeitleisten- und Quellendaten, Filter, Suche, Theme, Dialoge, PWA-Installation, SW-Update.*

`````javascript
/* ==========================================================================
   Andrea Gritti – Interaktionen, Zeitleiste und Quellenapparat
   Vanilla JavaScript, keine Abhängigkeiten. Alle Pfade bleiben relativ.
   ========================================================================== */
(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Daten: Zeitleiste 1453–1538
     Kategorien: konstantinopel, terraferma, dogat, recht-kunst, familie
     ------------------------------------------------------------------------ */
  const TIMELINE = [
    {
      day: "29. Mai", year: "1453", category: "konstantinopel",
      title: "Fall Konstantinopels – mit Battista, nicht mit Andrea",
      text: "Die Stadt fällt an die Osmanen. Der 1455 geborene Andrea ist nicht dabei; sein Großonkel Battista Gritti verteidigt Konstantinopel und gerät in Gefangenschaft.",
      flags: ["Kontext · nicht Andrea"], refs: [1, 2, 9]
    },
    {
      day: "17. April", year: "1455", category: "familie",
      title: "Geburt in Bardolino",
      text: "Andrea Gritti wird als Sohn des Francesco di Triadano Gritti und der Vienna di Paolo Zane geboren. Nach dem frühen Tod des Vaters wächst er bei seinem Großvater Triadano in Venedig auf.",
      refs: [1, 2]
    },
    {
      day: "", year: "1476", category: "familie",
      title: "Heirat und Tod Benedettas",
      text: "Gritti heiratet Benedetta di Luca Vendramin; sie stirbt im selben Jahr bei der Geburt des Sohnes Francesco. Danach geht er nach Konstantinopel.",
      refs: [1, 17]
    },
    {
      day: "April", year: "1479", category: "konstantinopel",
      title: "Battista Gritti wird Bailo",
      text: "Der Senat wählt Battista Gritti zum Bailo; das Amt tritt er im Herbst an. Andrea ist damit nicht gemeint.",
      flags: ["Nicht Andrea"], refs: [2, 11, 12]
    },
    {
      day: "", year: "1492", category: "konstantinopel",
      title: "Marcello wird ausgewiesen: Gritti vertritt informell",
      text: "Nach der Ausweisung des Bailo Girolamo Marcello übernimmt Gritti Aufgaben der Vertretung und wird faktischer Sprecher der venezianischen Gemeinschaft – ohne förmliche Ernennung zum Bailo.",
      flags: ["Zäsur"], refs: [1, 3, 17]
    },
    {
      day: "August", year: "1499", category: "konstantinopel",
      title: "Festnahme in Konstantinopel",
      text: "Die osmanischen Behörden nehmen Gritti fest. Nach biografischer Überlieferung verbringt er 32 Monate in der Festung Yedikule, den „Sieben Türmen“.",
      flags: ["Haft"], refs: [1, 17]
    },
    {
      day: "", year: "1502", category: "konstantinopel",
      title: "Freilassung gegen 2.400 Dukaten",
      text: "Gritti kommt gegen ein Lösegeld von 2.400 Dukaten frei. Rund 24.000 Dukaten betrugen dagegen die geschätzten geschäftlichen Verluste – zwei verschiedene Zahlen.",
      flags: ["Nicht dasselbe"], refs: [1, 17]
    },
    {
      day: "Mai", year: "1503", category: "konstantinopel",
      title: "Friedensmission als orator",
      text: "Der 20. Mai wird mit dem Abschluss des Abkommens verbunden; am 22. Mai reist Gritti als orator mit Ali Bey und dem Vertragsentwurf ab. Die Bestätigung durch den Sultan folgt in der anschließenden Gesandtschaft.",
      flags: ["Förmlicher Auftrag"], refs: [1, 3, 23, 24]
    },
    {
      day: "2. Dezember", year: "1503", category: "konstantinopel",
      title: "Relazione vor dem Senat",
      text: "Nach der Rückkehr erstattet Gritti dem Senat Bericht. Die Relazione gilt als eines der frühesten erhaltenen Beispiele der venezianischen Gesandtschaftsberichte.",
      flags: ["Quelle"], refs: [25, 24, 11]
    },
    {
      day: "", year: "1508", category: "terraferma",
      title: "Provveditore generale im Krieg der Liga von Cambrai",
      text: "Bei Ausbruch des Krieges wird Gritti zum provveditore generale ernannt – ohne frühere militärische Ausbildung. Er übernimmt die Aufsicht über Befestigungen, Heeresfinanzierung und Disziplin.",
      refs: [1, 17, 16]
    },
    {
      day: "Mai – Juli", year: "1509", category: "terraferma",
      title: "Agnadello und die Rückeroberung Paduas",
      text: "Im Mai geht die venezianische Armee bei Agnadello unter; im Juli führt Gritti die Rückeroberung Paduas. Im selben Jahr wird er Prokurator von San Marco. Die knappe Angabe „1510“ ist schwächer belegt.",
      flags: ["Nicht 1510"], refs: [1, 17, 26, 4]
    },
    {
      day: "", year: "1512", category: "terraferma",
      title: "Französische Gefangenschaft nach Brescia",
      text: "Beim Fall Brescias gerät Gritti in französische Gefangenschaft; genannt werden Mailand und später Frankreich sowie eine respektvolle Behandlung. Danach wirkt er an der Annäherung Venedigs an Frankreich mit.",
      flags: ["Zweite Gefangenschaft"], refs: [16, 6, 17]
    },
    {
      day: "", year: "1513", category: "terraferma",
      title: "Verteidigung Paduas",
      text: "Gritti verteidigt Padua erfolgreich. Dies ist nicht die Rückeroberung von 1509, sondern eine spätere Phase desselben Ringens um die Terraferma; Sanudos Lob wird auf diese Leistung bezogen.",
      flags: ["Nicht die Rückeroberung"], refs: [8, 1, 17]
    },
    {
      day: "20. Mai", year: "1523", category: "dogat",
      title: "Wahl zum Dogen",
      text: "Nach dem Tod Antonio Grimanis wird Gritti an diesem Tag zum Dogen gewählt. Die April-Angabe eines Inschriftenberichts ist schwächer belegt. Alvise Priuli nannte ihn im Umfeld der Wahl „doxe tyran“.",
      flags: ["Abweichend: April"], refs: [4, 16, 6, 29, 30, 8]
    },
    {
      day: "25. März", year: "1527", category: "recht-kunst",
      title: "Pietro Aretino sucht Schutz in Venedig",
      text: "Aretino kommt nach Venedig und gewinnt Grittis Förderung; der spätere Brief XX von 1538 dankt dem Dogen für Schutz und Fürsprache.",
      flags: ["Kunst & Literatur"], refs: [59, 60, 45, 46]
    },
    {
      day: "29. September", year: "1534", category: "familie",
      title: "Tod Alvise Grittis in Medgyes",
      text: "Andreas Sohn Alvise stirbt in Medgyes, dem heutigen Mediaș. Die detaillierte Rekonstruktion von Belagerung und Hinrichtung stützt den 29. September 1534; ein knapper Eintrag nennt abweichend 1535.",
      flags: ["Alvise, nicht Andrea"], refs: [18, 69, 73]
    },
    {
      day: "", year: "1537", category: "recht-kunst",
      title: "Correzioni Gritti: Regeln für die Anwaltschaft",
      text: "Die Beschlüsse des Großen Rates unterstellen die Zulassung der avvocati strengerer Aufsicht: Prüfung vor den Conservatori alle Leggi und Eintrag in ein öffentliches Register. Das geheime inquisitorische Verfahren bleibt bestehen.",
      flags: ["Reform"], refs: [7, 39]
    },
    {
      day: "", year: "1537", category: "dogat",
      title: "Erneuter Krieg mit dem Osmanischen Reich",
      text: "Nach dem osmanischen Angriff auf Korfu wird Venedig erneut in einen Krieg mit dem Osmanischen Reich gezogen. Die vorsichtige Ausgleichspolitik endet nicht in dauerhafter Neutralität.",
      flags: ["Krieg"], refs: [17]
    },
    {
      day: "28. Dezember", year: "1538", category: "dogat",
      title: "Tod des Dogen – Nachfolger Pietro Lando",
      text: "Gritti stirbt im Alter von 83 Jahren. Der 28. Dezember ist breiter belegt; andere Darstellungen nennen den 27. Dezember. Bestattung in San Francesco della Vigna, Nachfolge Pietro Lando.",
      flags: ["Abweichend: 27. Dezember"], refs: [4, 16, 6, 74, 42]
    }
  ];

  const TIMELINE_CATEGORIES = {
    "konstantinopel": "Konstantinopel",
    "terraferma": "Terraferma",
    "dogat": "Dogat",
    "recht-kunst": "Recht & Kunst",
    "familie": "Familie"
  };

  /* ------------------------------------------------------------------------
     Daten: 75 Nachweise (Nummerierung wie im übergebenen Dossier)
     Typen: forschung, edition, lexikon, ueberblick
     ------------------------------------------------------------------------ */
  const SOURCE_TYPES = {
    forschung: "Forschung",
    edition: "Quelle / Edition",
    lexikon: "Nachschlagewerk",
    ueberblick: "Überblick / populär"
  };

  const SOURCES = [
    [1, "Treccani – Dizionario Biografico degli Italiani: Andrea Gritti", "https://www.treccani.it/enciclopedia/andrea-gritti_(Dizionario-Biografico)/", "lexikon", "Biografischer Leitbeleg des Dossiers."],
    [2, "Treccani – Dizionario Biografico degli Italiani: Battista Gritti", "https://www.treccani.it/enciclopedia/battista-gritti_(Dizionario-Biografico)/", "lexikon", "Zur Person Battistas, zu 1453 und zum Bailat von 1479."],
    [3, "Treccani – DBI: Andrea Gritti (parallele URL-Fassung)", "https://www.treccani.it/enciclopedia/andrea-gritti_%28Dizionario-Biografico%29/", "lexikon", "Inhaltlich mit [1] identisch; kein zusätzlicher unabhängiger Beleg."],
    [4, "Treccani – Enciclopedia Italiana: Andrea Gritti", "https://www.treccani.it/enciclopedia/andrea-gritti_(Enciclopedia-Italiana)/", "lexikon", "Kurzbiografie; u. a. mit der schwächeren Padua-Angabe 1510 und der Tagesabweichung beim Tod."],
    [5, "Robert Finlay: Fabius Maximus in Venice: Doge Andrea Gritti, the War of Cambrai, and the Rise of Habsburg Hegemony, 1509–1530", "https://doi.org/10.2307/2901454", "forschung", "Renaissance Quarterly 53 (2000), H. 4, S. 988–1031."],
    [6, "MOVIO – Ridotto dei Procuratori di San Marco: Andrea Gritti", "https://movio.beniculturali.it/bnm/ridottiprocuratorisanmarco/it/145/andrea-gritti", "lexikon", "Kuratiertes Kulturportal; biografischer Überblick."],
    [7, "Università di Padova: Studie zu den Correzioni Gritti", "https://www.research.unipd.it/handle/11577/3456727", "forschung", "Handle 11577/3456727 (2025)."],
    [8, "Tracy E. Cooper: On the Death of Great Men: A Note on Doge Andrea Gritti", "http://www.rmoa.unina.it/5000/1/Legacy_Kohl-Cooper_Death.pdf", "forschung", "In: Venice and the Veneto during the Renaissance. The Legacy of Benjamin Kohl, Florenz 2014, S. 103–117 (PDF)."],
    [9, "Wikipedia (FR): Liste des participants au siège de Constantinople", "https://fr.wikipedia.org/wiki/Liste_des_participants_au_si%C3%A8ge_de_Constantinople", "ueberblick", "Überblick; Verteidigerliste – nicht als unabhängiger Beleg."],
    [10, "Venetostoria: Eroi veneti anche nell'ultima difesa di Costantinopoli", "https://www.venetostoria.com/eroi-veneti-anche-nellultima-difesa-di-costantinopoli/", "ueberblick", "Populäre Darstellung zur Erinnerungskultur."],
    [11, "Università Ca' Foscari: Elenco inviati", "https://iris.unive.it/bitstream/10278/14216/1/044_ejos_elenco%20inviati.pdf", "forschung", "PDF mit Gesandtenverzeichnis; Forschungsanhang."],
    [12, "Persée: Studie zum venezianischen Bailat (Revue des mondes musulmans et de la Méditerranée 39, 1985)", "https://www.persee.fr/doc/remmm_0035-1474_1985_num_39_1_2069", "forschung", "Kontext zu Bailo-Funktion und venezianisch-osmanischen Beziehungen."],
    [13, "Fachaufsatz zur Überlieferung der Verteidiger Konstantinopels (PDF)", "https://revistas.iea.es/index.php/ARG/article/download/1974/1968", "forschung", "Zur Verteidigerüberlieferung um 1453."],
    [14, "Nicolò Barbaro and the Lists of Venetian Noblemen in his Account of the Siege of Constantinople 1453", "https://www.academia.edu/65179880/Nicol%C3%B2_Barbaro_and_the_Lists_of_Venetian_Noblemen_in_his_Account_of_the_Siege_of_Constantinople_1453_", "forschung", "Academia.edu; Aufsatz zur Listenüberlieferung."],
    [15, "Greek, Roman, and Byzantine Studies: Aufsatz zur Überlieferung der Verteidigerlisten", "https://grbs.library.duke.edu/index.php/grbs/article/download/6551/5107/14973", "forschung", "PDF; quellenkritischer Kontext zu späteren Bearbeitungen."],
    [16, "Wikipedia (IT): Andrea Gritti", "https://it.wikipedia.org/wiki/Andrea_Gritti", "ueberblick", "Überblick; nennt u. a. die abweichende Todesangabe 27. Dezember."],
    [17, "Wikipedia (EN): Andrea Gritti", "https://en.wikipedia.org/wiki/Andrea_Gritti", "ueberblick", "Überblick; u. a. zur Aal-Anekdote und zum Todesdatum."],
    [18, "An Ottoman-Venetian Merchant in the Sultan's Service: Alvise Gritti (c. 1480–1534), the Competing Ottoman-Habsburg Universalisms and the Hungarian Question", "https://mvstconference.ace.fordham.edu/culturesofexchange/an-ottoman-venetian-merchant-in-the-sultans-service-alvise-gritti-c-1480-1534-and-the-competing-ottoman-habsburg-universalisms-in-the-early-sixteenth-century-mediterranean/", "forschung", "Fordham University, MVST Conference; Konferenzpapier zu Alvise."],
    [19, "Persée: Aufsatz zu Alvise Gritti (Anatolia moderna 3, 1992)", "https://www.persee.fr/doc/anatm_1297-8094_1992_num_3_1_898", "forschung", "Zur Familie und zur Präsenz der Gritti in Konstantinopel."],
    [20, "Treccani – Dizionario Biografico degli Italiani: Alvise Gritti", "https://www.treccani.it/enciclopedia/alvise-gritti_%28Dizionario-Biografico%29/", "lexikon", "Leitbeleg zu Alvise; Beyoğlu und seine eigene Stellung."],
    [21, "Internet Archive: archivierte Fassung von Treccani DBI: Andrea Gritti", "https://web.archive.org/web/20190510164846/http://www.treccani.it/enciclopedia/andrea-gritti_(Dizionario-Biografico)/", "lexikon", "Archivspiegel; inhaltlich mit [1] verwandt."],
    [22, "The Epoch Institute: Andrea Gritti", "https://the-epoch-institute.org/encyclopedia/andrea-gritti", "ueberblick", "Enzyklopädischer Überblick; keine Fachquelle."],
    [23, "Snezhana Rakova: Between the Sultan and the Doge: Diplomats and Spies in the Time of Suleiman the Magnificent", "https://levantineheritage.com/pdf/Between-the-Sultan-and-the-Doge.pdf", "forschung", "CAS Working Paper Series 8/2016."],
    [24, "Antonibon: Übersicht zu den venezianischen Relazioni", "http://www.storiadivenezia.net/sito/testi/Antonibon.pdf", "forschung", "PDF auf storiadivenezia.net; Kontext zu Relazione und Editionen."],
    [25, "Eugenio Albèri (Hrsg.): Relazioni degli ambasciatori veneti al Senato, Serie III, Bd. III", "https://archive.org/stream/relazionideglia12albgoog/relazionideglia12albgoog_djvu.txt", "edition", "Digitalisat; enthält Grittis Relazione von 1503, S. 1–44."],
    [26, "Università Ca' Foscari: Studie zu Padua und zur renovatio urbis", "https://unitesi.unive.it/bitstream/20.500.14247/19054/1/827917-1192941.pdf", "forschung", "Dissertation/Studie (PDF)."],
    [27, "Treccani – Enciclopedia Machiavelliana: Battaglia di Agnadello", "https://www.treccani.it/enciclopedia/battaglia-di-agnadello_%28Enciclopedia-machiavelliana%29/", "lexikon", "Kontext zur Niederlage von 1509."],
    [28, "Marino Sanudo: I Diarii, Bd. 25", "https://archive.org/stream/idiariidimarinos25sanu/idiariidimarinos25sanu_djvu.txt", "edition", "Digitalisat."],
    [29, "Treccani: Andrea Gritti", "https://www.treccani.it/enciclopedia/andrea-gritti/", "lexikon", "Kurzbiografie."],
    [30, "History Walks Venice: Andrea Gritti", "https://historywalksvenice.com/proper-name/andrea-gritti-1455-1538-doge-1523-1538/", "ueberblick", "Populärer Beitrag; nennt abweichend April 1523."],
    [31, "Wikipedia (DE): Andrea Gritti", "https://de.wikipedia.org/wiki/Andrea_Gritti", "ueberblick", "Überblick; u. a. zu Konflikten über Verfahrensregeln."],
    [32, "Treccani – Dizionario di Storia: Andrea Gritti", "https://www.treccani.it/enciclopedia/andrea-gritti_(Dizionario-di-Storia)/", "lexikon", "Kurzüberblick zur Gleichgewichtspolitik."],
    [33, "Robert Black: Rezension zu Venice Besieged: Politics and Diplomacy in the Italian Wars, 1494–1534", "https://doi.org/10.1093/ehr/cep358", "forschung", "The English Historical Review 125/512 (2010), S. 170–171."],
    [34, "Treccani – Storia di Venezia: Disciplina e ordine pubblico. Giustizia", "https://www.treccani.it/enciclopedia/disciplina-e-ordine-pubblico-giustizia_%28Storia-di-Venezia%29/", "lexikon", "Kontext zu Rechtsordnung und Praxis."],
    [35, "Venetostoria: Andrea Gritti, uomo d'arme, salvatore della patria veneta, ma anche grande giurista?", "https://www.venetostoria.com/andrea-gritti-uomo-darme-salvatore-della-patria-veneta-ma-anche-grande-giurista/", "ueberblick", "Populärer Beitrag zu Renovatio legis und Statuta; nicht als alleiniger Beleg."],
    [36, "L'altra Venezia (Blog): Il doge Andrea Gritti e il rinnovamento politico-culturale veneziano", "https://laltravenezia.blogspot.com/2016/03/il-doge-andrea-gritti-e-il-rinnovamento-politico-culturale-veneziano.html", "ueberblick", "Blogbeitrag; nur als Überblick herangezogen."],
    [37, "Northwestern Journal of International Law & Business: Aufsatz zum venezianischen Rechts- und Statutenwesen (PDF)", "https://scholarlycommons.law.northwestern.edu/cgi/viewcontent.cgi?article=6072&context=jclc", "forschung", "Rechtshistorischer Kontext."],
    [38, "Yale Law School – Digital Commons: Beitrag zum venezianischen Recht", "https://digitalcommons.law.yale.edu/itsta/7", "forschung", "Rechtshistorischer Kontext."],
    [39, "FBK – HeyJoe: Aufsatz zum inquisitorischen Verfahren in Venedig (PDF)", "https://heyjoe.fbk.eu/index.php/anisig/article/download/3519/3520", "forschung", "Zum Fortbestehen des geheimen Verfahrens."],
    [40, "Archivio di Stato di Venezia: Inventar der Cancelleria Inferiore – Doge (PDF)", "https://archiviodistatovenezia.it/images/Inventari/271%20bis_Cancelleria%20inferiore.%20Doge.pdf", "edition", "Archivalisches Inventar."],
    [41, "Archivio di Stato di Venezia: Da Mosto, Archivalieninventar (PDF)", "https://www.archiviodistatovenezia.it/images/file-pdf/DaMosto_1.pdf", "edition", "Archivalisches Inventar."],
    [42, "RMOA: Datensatz zu Tracy E. Cooper, On the Death of Great Men (2014)", "https://www.rmoa.unina.it/5000/", "forschung", "Repository-Eintrag zum Aufsatz [8]."],
    [43, "Uffizi Galleries: Pietro Aretino and the Art of the Renaissance", "https://www.uffizi.it/en/events/pietro-aretino-and-the-art-of-the-renaissance", "lexikon", "Museumskontext zu Aretino."],
    [44, "The New Simple Introduced (Blog): Sanudo Diaries, 2–6 October 1531 – Andrea Gritti", "https://thenewsimpleintroduced.blogspot.com/2012/10/sanudo-diaries-oct-2-6-1531-andrea.html", "ueberblick", "Blogbeitrag; Tizian-Darstellung für das Collegio."],
    [45, "Martina Damiani: La centralità politico-culturale di Venezia negli scambi epistolari del primo Cinquecento", "https://hrcak.srce.hr/file/357516", "forschung", "Hrčak-PDF; Tabula 17 (2020)."],
    [46, "Pietro Aretino: Il primo libro delle lettere (Venedig 1538, Francesco Marcolini), Brief XX", "https://it.wikisource.org/wiki/Pagina:Aretino,_Pietro_%E2%80%93_Il_primo_libro_delle_lettere,_1913_%E2%80%93_BEIC_1733141.djvu/36", "edition", "Wikisource-Edition (1913)."],
    [47, "Ioanna Iordanou: The Professionalization of Cryptology in Sixteenth-Century Venice", "https://doi.org/10.1017/eso.2018.10", "forschung", "Enterprise & Society 19 (2018), H. 4, S. 979–1013."],
    [48, "Between the Sultan and the Doge: Diplomats and Spies in the Time of Suleiman the Magnificent", "https://www.academia.edu/31692154/BETWEEN_THE_SULTAN_AND_THE_DOGE_DIPLOMATS_AND_SPIES_IN_THE_TIME_OF_SULEIMAN_THE_MAGNIFICENT", "forschung", "Academia.edu-Fassung; vgl. [23]."],
    [49, "Cambridge University Press: Relazioni degli ambasciatori veneti al Senato, Bd. 9", "https://www.cambridge.org/us/universitypress/subjects/history/european-history-after-1450/relazioni-degli-ambasciatori-veneti-al-senato-volume-9", "edition", "Buchdatensatz zur Edition."],
    [50, "Edizioni Ca' Foscari: Beitrag zu den Finanzen des Osmanischen Reiches (PDF)", "https://edizionicafoscari.unive.it/media/pdf/books/978-88-6969-261-1/978-88-6969-261-1-ch-02.pdf", "forschung", "Kontext zu Grittis Schätzung der Sultaneinkünfte."],
    [51, "CEEOL: Aufsatz zum moldauischen Tribut", "https://www.ceeol.com/search/article-detail?id=884996", "forschung", "Kontext zur Relazione."],
    [52, "SOAS: Sebastian 57 – Ethos (PDF)", "https://eprints.soas.ac.uk/37717/1/Sebastian_57_Ethos_v1.pdf", "forschung", "Forschungsbeitrag zu Sanudo."],
    [53, "Marino Sanudo: I Diarii, Bd. 59", "https://ia802803.us.archive.org/24/items/idiariidimarinos59sanu/idiariidimarinos59sanu.pdf", "edition", "Digitalisat; die Diarii enden 1533."],
    [54, "Sabancı University: YELCE 2017 – Alaman (PDF)", "https://research.sabanciuniv.edu/id/eprint/34168/3/YELCE_2017_ALAMAN.pdf", "forschung", "Forschungsbeitrag zu Sanudo."],
    [55, "Treccani – DBI: Marino Sanudo (Marin Sanuto il giovane)", "https://www.treccani.it/enciclopedia/marino-marin-il-giovane-sanudo_%28Dizionario-Biografico%29/", "lexikon", "Zu Sanudo als Chronist und Amtsträger."],
    [56, "Turkish Prosopography in the Diaries of Marino Sanuto, Vol. 1", "https://www.academia.edu/121683644/Turkish_Prosopography_in_the_Diaries_of_Marino_Sanuto_Vol_1", "forschung", "Academia.edu; Forschungsbeitrag."],
    [57, "East Tennessee State University: Dissertation zu Pietro Bembo", "https://dc.etsu.edu/etd/1156", "forschung", "ETD 1156; u. a. zur Gegenüberstellung Bembo/Sanudo."],
    [58, "The New Simple Introduced (Blog): Doge Gritti Excuses Reticence in Name…", "https://thenewsimpleintroduced.blogspot.com/2015/02/doge-gritti-excuses-reticence-in-name.html", "ueberblick", "Blogbeitrag; Sanudo-Beobachtung zur Sprache Grittis."],
    [59, "History Today: Pietro Aretino", "https://www.historytoday.com/archive/pietro-aretino", "ueberblick", "Populärwissenschaftlicher Beitrag; Aretino-Vorgeschichte."],
    [60, "Treccani – Enciclopedia Machiavelliana: Pietro Aretino", "https://www.treccani.it/enciclopedia/pietro-aretino_%28Enciclopedia-machiavelliana%29/", "lexikon", "Zu Aretino und seinem Umfeld."],
    [61, "Wikisource: Il primo libro delle lettere (Aretino)", "https://it.wikisource.org/wiki/Il_primo_libro_delle_lettere_(Aretino)", "edition", "Inhaltsübersicht zur Edition."],
    [62, "Cartiglio: Buchbeschreibung zu Aretinos Briefen", "https://www.cartiglio.it/product.php?id=7075&l=it", "ueberblick", "Handels-/Bibliotheksdatensatz."],
    [63, "DOI-Fassung des Aufsatzes von Martina Damiani (Tabula 17, 2020)", "https://doi.org/10.32728/tab.17.2020.4", "forschung", "Vgl. [45]; kein zusätzlicher unabhängiger Beleg."],
    [64, "Warburg Institute: Aufsatz zu Aretino und Kunst (PDF)", "https://resources.warburg.sas.ac.uk/pdf/enc1480b2450738.pdf", "forschung", "Forschungsbeitrag."],
    [65, "UEA Eprints: Aufsatz zu Aretino und Briefpraxis (PDF)", "https://ueaeprints.uea.ac.uk/id/eprint/76800/1/Published_Version.pdf", "forschung", "Forschungsbeitrag."],
    [66, "Michael Knapton / John E. Law / Alison A. Smith (Hrsg.): Venice and the Veneto during the Renaissance. The Legacy of Benjamin Kohl", "https://warwick.ac.uk/fac/arts/history/students/modules/hi3g9/topics/society_ii/crime/legacy_kohl.pdf", "forschung", "Firenze University Press, 2014; Volltext-PDF."],
    [67, "Visit Venice Italy: Andrea Gritti", "https://www.visit-venice-italy.com/history/andrea-gritti-venice-italy.html", "ueberblick", "Populärer Reise-/Geschichtsbeitrag; Quelle der Aal-Anekdote."],
    [68, "Elvin Otman: The Role of Alvise Gritti within the Ottoman Politics in the Context of the Hungarian Question (1526–1534)", "https://repository.bilkent.edu.tr/server/api/core/bitstreams/22f6d281-23f3-4bf9-a30a-7e8e4e3b365d/content", "forschung", "MA-Thesis, Bilkent University 2009."],
    [69, "Ca' Foscari: Handle zu einer Studie über Alvise Gritti", "https://hdl.handle.net/10278/3679162", "forschung", "Forschungsnachweis."],
    [70, "Bilkent University: Repository-Eintrag zu einer Arbeit über Alvise Gritti", "https://repository.bilkent.edu.tr/items/861b2edf-72b0-4341-8fe0-7bd092f5a705", "forschung", "Datensatz; vgl. [68]."],
    [71, "Harvard University Press: Kapitel zu Yunus Bey und dem osmanisch-venezianischen Umfeld", "https://www.degruyterbrill.com/document/doi/10.4159/harvard.9780674337053.c12/html", "forschung", "Buchkapitel."],
    [72, "Project Gutenberg: The Government of the Ottoman Empire in the Time of Suleiman the Magnificent", "https://www.gutenberg.org/files/76054/76054-h/76054-h.htm", "edition", "Historische Darstellung, Volltext."],
    [73, "Treccani – DBI: Luigi Gritti", "https://www.treccani.it/enciclopedia/luigi-gritti/", "lexikon", "Enthält die abweichende Todesangabe 1535 zu Alvise."],
    [74, "Treccani – DBI: Pietro Lando", "https://www.treccani.it/enciclopedia/pietro-lando/", "lexikon", "Nachfolger Grittis als Doge."],
    [75, "Firenze University Press: Begleit-PDF zum Band Venice and the Veneto (2014)", "https://media.fupress.com/files/pdf/24/2871/2871_7272.pdf", "forschung", "Kontext zu Begräbnis und Nachruhm."]
  ];

  /* ------------------------------------------------------------------------
     Hilfsfunktionen
     ------------------------------------------------------------------------ */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const searchKey = (value) => String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/\s+/g, " ")
    .trim();

  const matchesQuery = (haystack, query) => {
    if (!query) return true;
    return query.split(" ").filter(Boolean).every((token) => haystack.includes(token));
  };

  const refLinks = (refs = []) => refs
    .map((number) => `<a class="ref" href="#ref-${number}" aria-label="Nachweis ${number}" title="Nachweis ${number}">${number}</a>`)
    .join("");

  /* ------------------------------------------------------------------------
     Zeitleiste: rendern, filtern, durchsuchen
     ------------------------------------------------------------------------ */
  function initTimeline() {
    const list = $("#timeline-list");
    const searchInput = $("#timeline-search");
    const clearButton = $("#timeline-search-clear");
    const resetButton = $("#timeline-reset");
    const status = $("#timeline-status");
    const empty = $("#timeline-empty");
    const emptyReset = $("#timeline-empty-reset");
    const filterButtons = $$("[data-timeline-filter]");

    if (!list || !searchInput || !filterButtons.length) return;

    const counts = { all: TIMELINE.length };
    TIMELINE.forEach((event) => { counts[event.category] = (counts[event.category] || 0) + 1; });
    filterButtons.forEach((button) => {
      const count = button.querySelector(".filter-count");
      if (count) count.textContent = String(counts[button.dataset.timelineFilter] || 0);
    });

    list.innerHTML = TIMELINE.map((event, index) => {
      const categoryLabel = TIMELINE_CATEGORIES[event.category] || event.category;
      const flags = (event.flags || []).map((flag) => `<span class="event-badge event-badge--flag">${escapeHTML(flag)}</span>`).join("");
      const haystack = searchKey([
        event.day, event.year, categoryLabel, ...(event.flags || []),
        event.title, event.text, ...(event.refs || []).map((number) => `Nachweis ${number} ${number}`)
      ].join(" "));
      return `
        <li class="timeline-item" id="ereignis-${index + 1}" data-category="${escapeHTML(event.category)}" data-search="${escapeHTML(haystack)}">
          <div class="timeline-date">
            ${event.day ? `<span class="timeline-date__day">${escapeHTML(event.day)}</span>` : ""}
            <span class="timeline-date__year">${escapeHTML(event.year)}</span>
          </div>
          <div class="timeline-spine" aria-hidden="true"><span class="timeline-dot"></span></div>
          <article class="timeline-card">
            <div class="timeline-card__meta">
              <span class="event-badge event-badge--category">${escapeHTML(categoryLabel)}</span>
              ${flags}
            </div>
            <h3 class="timeline-card__title">${escapeHTML(event.title)}</h3>
            <p class="timeline-card__text">${escapeHTML(event.text)}</p>
            <p class="timeline-card__refs"><span class="refs"><span class="refs__label">Belege</span>${refLinks(event.refs)}</span></p>
          </article>
        </li>`;
    }).join("");

    const items = $$(".timeline-item", list);
    const state = { filter: "all", query: "" };

    const applyFilters = () => {
      let visible = 0;
      items.forEach((item) => {
        const show = (state.filter === "all" || item.dataset.category === state.filter)
          && matchesQuery(item.dataset.search || "", state.query);
        item.hidden = !show;
        if (show) visible += 1;
      });
      list.hidden = visible === 0;
      if (empty) empty.hidden = visible !== 0;
      if (status) {
        const suffix = state.filter === "all" ? "" : ` · ${TIMELINE_CATEGORIES[state.filter]}`;
        status.textContent = `${visible} von ${TIMELINE.length} Ereignissen${suffix}`;
      }
      const filterActive = state.filter !== "all";
      const queryActive = searchInput.value.length > 0;
      if (resetButton) resetButton.hidden = !(filterActive || queryActive);
      if (clearButton) clearButton.hidden = !queryActive;
    };

    const resetAll = () => {
      state.filter = "all";
      state.query = "";
      searchInput.value = "";
      filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.timelineFilter === "all")));
      applyFilters();
    };

    searchInput.addEventListener("input", () => {
      state.query = searchKey(searchInput.value);
      applyFilters();
    });
    searchInput.addEventListener("search", () => {
      state.query = searchKey(searchInput.value);
      applyFilters();
    });
    if (clearButton) {
      clearButton.addEventListener("click", () => {
        searchInput.value = "";
        state.query = "";
        applyFilters();
        searchInput.focus();
      });
    }
    if (resetButton) resetButton.addEventListener("click", resetAll);
    if (emptyReset) {
      emptyReset.addEventListener("click", () => {
        resetAll();
        searchInput.focus();
      });
    }
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.timelineFilter || "all";
        filterButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
        applyFilters();
      });
    });

    applyFilters();
  }

  /* ------------------------------------------------------------------------
     Quellen: alle 75 Nachweise rendern, filtern, durchsuchen
     ------------------------------------------------------------------------ */
  function initSources() {
    const list = $("#source-list");
    const searchInput = $("#sources-search");
    const clearButton = $("#sources-search-clear");
    const resetButton = $("#sources-reset");
    const status = $("#sources-status");
    const empty = $("#sources-empty");
    const emptyReset = $("#sources-empty-reset");
    const filterButtons = $$("[data-source-filter]");

    if (!list || !searchInput || !filterButtons.length) return;

    const counts = { all: SOURCES.length };
    SOURCES.forEach((entry) => { counts[entry[3]] = (counts[entry[3]] || 0) + 1; });
    $$("[data-source-count]").forEach((element) => {
      const key = element.dataset.sourceCount;
      if (key && Object.prototype.hasOwnProperty.call(counts, key)) element.textContent = String(counts[key]);
    });

    const filterLabels = {
      all: "Alle",
      forschung: "Forschung",
      edition: "Quellen & Editionen",
      lexikon: "Nachschlagewerke",
      ueberblick: "Überblick & Populäres"
    };

    list.innerHTML = SOURCES.map(([number, title, url, type, note]) => {
      const typeLabel = SOURCE_TYPES[type] || type;
      const haystack = searchKey([number, title, typeLabel, note || "", url].join(" "));
      return `
        <li class="source-item" id="ref-${number}" data-type="${escapeHTML(type)}" data-search="${escapeHTML(haystack)}">
          <span class="source-item__no" aria-hidden="true">[${number}]</span>
          <div>
            <h4 class="source-item__title">
              <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(title)}<svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (öffnet in neuem Tab)</span></a>
            </h4>
            <div class="source-item__meta">
              <span class="source-type">${escapeHTML(typeLabel)}</span>
              <span>Nachweis [${number}]</span>
            </div>
            ${note ? `<p class="source-item__note">${escapeHTML(note)}</p>` : ""}
          </div>
        </li>`;
    }).join("");

    const items = $$(".source-item", list);
    const state = { filter: "all", query: "" };

    const applyFilters = () => {
      let visible = 0;
      items.forEach((item) => {
        const show = (state.filter === "all" || item.dataset.type === state.filter)
          && matchesQuery(item.dataset.search || "", state.query);
        item.hidden = !show;
        if (show) visible += 1;
      });
      list.hidden = visible === 0;
      if (empty) empty.hidden = visible !== 0;
      if (status) {
        const suffix = state.filter === "all" ? "" : ` · ${filterLabels[state.filter] || state.filter}`;
        status.textContent = visible === SOURCES.length && state.filter === "all" && !state.query
          ? `${SOURCES.length} Nachweise${suffix}`
          : `${visible} von ${SOURCES.length} Nachweisen${suffix}`;
      }
      const filterActive = state.filter !== "all";
      const queryActive = searchInput.value.length > 0;
      if (resetButton) resetButton.hidden = !(filterActive || queryActive);
      if (clearButton) clearButton.hidden = !queryActive;
    };

    const resetAll = () => {
      state.filter = "all";
      state.query = "";
      searchInput.value = "";
      filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.sourceFilter === "all")));
      applyFilters();
    };

    searchInput.addEventListener("input", () => {
      state.query = searchKey(searchInput.value);
      applyFilters();
    });
    searchInput.addEventListener("search", () => {
      state.query = searchKey(searchInput.value);
      applyFilters();
    });
    if (clearButton) {
      clearButton.addEventListener("click", () => {
        searchInput.value = "";
        state.query = "";
        applyFilters();
        searchInput.focus();
      });
    }
    if (resetButton) resetButton.addEventListener("click", resetAll);
    if (emptyReset) {
      emptyReset.addEventListener("click", () => {
        resetAll();
        searchInput.focus();
      });
    }
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.sourceFilter || "all";
        filterButtons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
        applyFilters();
      });
    });

    applyFilters();

    // Direkte Verweise wie ./#ref-8 funktionieren erst, nachdem die Liste gerendert ist.
    const targetReference = () => {
      if (!window.location.hash.startsWith("#ref-")) return;
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) window.setTimeout(() => target.scrollIntoView({ block: "center" }), 160);
    };
    window.addEventListener("hashchange", targetReference);
    targetReference();
  }

  /* ------------------------------------------------------------------------
     Designmodus: hell / dunkel
     ------------------------------------------------------------------------ */
  function initTheme() {
    const root = document.documentElement;
    const button = $("#theme-toggle");
    const meta = $("#meta-theme-color");
    const live = $("#theme-status");
    if (!button) return;

    const reflect = (theme, announce) => {
      const dark = theme === "dark";
      root.dataset.theme = dark ? "dark" : "light";
      if (meta) meta.setAttribute("content", dark ? "#171311" : "#7A1C1C");
      const label = dark ? "Helles Design einschalten" : "Dunkles Design einschalten";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      if (announce && live) live.textContent = dark ? "Dunkles Design eingeschaltet." : "Helles Design eingeschaltet.";
    };

    reflect(root.dataset.theme === "dark" ? "dark" : "light", false);

    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      reflect(next, true);
      try { localStorage.setItem("gritti-theme", next); } catch (error) { /* Privater Modus o. Ä. */ }
    });

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    if (media.addEventListener) {
      media.addEventListener("change", (event) => {
        let stored = null;
        try { stored = localStorage.getItem("gritti-theme"); } catch (error) { /* ignorieren */ }
        if (!stored) reflect(event.matches ? "dark" : "light", false);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Dialoge: Menü und Installationsanleitung
     ------------------------------------------------------------------------ */
  const dialogState = new WeakMap();

  function openDialog(dialog, trigger, focusTarget) {
    if (!dialog || dialog.open) return;
    dialogState.set(dialog, { trigger: trigger || document.activeElement, skipFocus: false });
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.documentElement.classList.add("dialog-open");
    if (focusTarget) {
      window.setTimeout(() => focusTarget.focus({ preventScroll: true }), 80);
    }
  }

  function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    }
  }

  function bindDialog(dialog) {
    if (!dialog) return;
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      const state = dialogState.get(dialog);
      if (!$("dialog[open]")) document.documentElement.classList.remove("dialog-open");
      if (state && state.trigger && document.contains(state.trigger) && !state.skipFocus) {
        state.trigger.focus({ preventScroll: true });
      }
      dialogState.delete(dialog);
    });
    $$("[data-dialog-close]", dialog).forEach((button) => {
      button.addEventListener("click", () => closeDialog(dialog));
    });
  }

  function initMenu() {
    const dialog = $("#menu-dialog");
    const button = $("#menu-button");
    if (!dialog || !button) return;
    bindDialog(dialog);
    button.addEventListener("click", () => {
      openDialog(dialog, button);
      button.setAttribute("aria-expanded", "true");
    });
    dialog.addEventListener("close", () => button.setAttribute("aria-expanded", "false"));
    $$('a[href^="#"]', dialog).forEach((link) => {
      link.addEventListener("click", () => {
        const state = dialogState.get(dialog);
        if (state) state.skipFocus = true;
        closeDialog(dialog);
      });
    });
  }

  /* ------------------------------------------------------------------------
     PWA-Installation: beforeinstallprompt, iOS-Anleitung, Standalone
     ------------------------------------------------------------------------ */
  let deferredPrompt = null;
  let installedEvent = false;

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches
      || window.matchMedia("(display-mode: fullscreen)").matches
      || window.navigator.standalone === true;
  }

  function isIOS() {
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent)
      || (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
  }

  function initInstall() {
    const dialog = $("#install-dialog");
    const intro = $("#install-dialog-intro");
    const hint = $("#install-hint");
    const buttons = $$(".js-install");

    if (dialog) bindDialog(dialog);

    const updateUI = () => {
      const installed = installedEvent || isStandalone();
      buttons.forEach((button) => {
        const label = button.querySelector("[data-install-label]");
        const use = button.querySelector("use");
        if (label) label.textContent = installed ? "App installiert" : "App installieren";
        button.disabled = installed;
        button.setAttribute("aria-label", installed ? "App ist installiert" : "App installieren");
        if (use) use.setAttribute("href", installed ? "#i-check" : "#i-install");
      });
      if (!hint) return;
      if (installed) {
        hint.textContent = "Die App ist auf diesem Gerät installiert oder bereits im App-Modus geöffnet.";
      } else if (deferredPrompt) {
        hint.textContent = "Der Browser ist bereit: Tippe auf „App installieren“, um den Installationsdialog zu öffnen.";
      } else if (isIOS()) {
        hint.textContent = "Auf dem iPhone und iPad erscheint hier die Anleitung: In Safari öffnen, Teilen antippen, „Zum Home-Bildschirm“ wählen und „Hinzufügen“ bestätigen.";
      } else {
        hint.textContent = "Auf Android und Desktop öffnet der Button den Installationsdialog des Browsers, sobald die App installierbar ist. Auf dem iPhone erscheint die Anleitung.";
      }
    };

    const openGuide = (trigger) => {
      if (!dialog) return;
      const ios = isIOS();
      if (intro) {
        intro.textContent = ios
          ? "So bringst du die Biografie auf dein iPhone oder iPad. Die Installation läuft über Safari – nicht über einen In-App-Browser."
          : "Dein Browser hat gerade keinen Installationsdialog angeboten. Kein Problem – mit diesen Schritten bekommst du die Biografie trotzdem auf den Startbildschirm.";
      }
      dialog.dataset.platform = ios ? "ios" : "other";
      const guide = dialog.querySelector(`[data-platform-guide="${ios ? "ios" : "other"}"]`);
      openDialog(dialog, trigger, guide);
    };

    window.addEventListener("beforeinstallprompt", (event) => {
      // iOS/iPadOS nutzt WebKit ohne beforeinstallprompt; dort führt der Button
      // immer zur Teilen-Anleitung. Ein etwaiges Event würde sonst die Anleitung verdecken.
      if (isIOS()) return;
      event.preventDefault();
      deferredPrompt = event;
      updateUI();
    });

    window.addEventListener("appinstalled", () => {
      installedEvent = true;
      deferredPrompt = null;
      updateUI();
      if (dialog && dialog.open) closeDialog(dialog);
    });

    buttons.forEach((button) => {
      button.addEventListener("click", async () => {
        if (installedEvent || isStandalone()) return;
        if (deferredPrompt) {
          const promptEvent = deferredPrompt;
          deferredPrompt = null;
          try {
            promptEvent.prompt();
            const choice = await promptEvent.userChoice;
            if (choice && choice.outcome === "accepted") installedEvent = true;
          } catch (error) {
            openGuide(button);
          }
          updateUI();
        } else {
          openGuide(button);
        }
      });
    });

    if (typeof window.matchMedia === "function") {
      const standaloneMedia = window.matchMedia("(display-mode: standalone)");
      if (standaloneMedia.addEventListener) standaloneMedia.addEventListener("change", updateUI);
    }
    window.addEventListener("pageshow", updateUI);
    updateUI();
  }

  /* ------------------------------------------------------------------------
     Navigation, Lesefortschritt und aktive Abschnitte
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const bar = $("#reading-progress-bar");
    const sections = $$("main section[id]");
    const desktopLinks = $$(".desktop-nav a");
    const bottomLinks = $$(".bottom-nav a");
    if (!sections.length) return;

    const bottomMap = {
      start: "start",
      ueberblick: "start",
      leben: "leben",
      konstantinopel: "leben",
      terraferma: "leben",
      dogat: "dogat",
      kunst: "dogat",
      stimmen: "dogat",
      bilanz: "dogat",
      chronologie: "chronologie",
      quellen: "quellen",
      app: "quellen"
    };

    const update = () => {
      if (bar) {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;
        bar.style.width = `${(progress * 100).toFixed(2)}%`;
      }

      const marker = window.innerHeight * 0.36;
      let currentId = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) currentId = section.id;
        else break;
      }

      desktopLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${currentId}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      const activeBottom = bottomMap[currentId] || null;
      bottomLinks.forEach((link) => {
        if (activeBottom && link.getAttribute("href") === `#${activeBottom}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    let ticking = false;
    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("hashchange", () => window.setTimeout(requestUpdate, 80));
    update();
  }

  /* ------------------------------------------------------------------------
     Service Worker und Update-Hinweis
     ------------------------------------------------------------------------ */
  function initServiceWorker() {
    if (!("serviceWorker" in navigator)) return;

    window.addEventListener("load", async () => {
      const banner = $("#update-banner");
      const updateButton = $("#update-now");
      const dismissButton = $("#update-dismiss");
      const hadController = Boolean(navigator.serviceWorker.controller);
      let waitingWorker = null;
      let reloading = false;

      const offerUpdate = (worker) => {
        if (!worker || !navigator.serviceWorker.controller || !banner) return;
        waitingWorker = worker;
        banner.hidden = false;
      };

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (hadController && !reloading) {
          reloading = true;
          window.location.reload();
        }
      });

      if (updateButton) {
        updateButton.addEventListener("click", () => {
          if (waitingWorker) {
            updateButton.disabled = true;
            updateButton.textContent = "Wird geladen …";
            waitingWorker.postMessage({ type: "SKIP_WAITING" });
          } else {
            window.location.reload();
          }
        });
      }
      if (dismissButton && banner) {
        dismissButton.addEventListener("click", () => { banner.hidden = true; });
      }

      try {
        const registration = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
        if (registration.waiting) offerUpdate(registration.waiting);
        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          if (!installing) return;
          const onStateChange = () => {
            if (installing.state === "installed") offerUpdate(installing);
          };
          installing.addEventListener("statechange", onStateChange);
          if (installing.state === "installed") onStateChange();
        });
        window.addEventListener("online", () => {
          registration.update().catch(() => {});
        });
      } catch (error) {
        // Ohne Service Worker bleibt die Seite vollständig nutzbar.
      }
    });
  }

  /* ------------------------------------------------------------------------
     Start
     ------------------------------------------------------------------------ */
  initTheme();
  initTimeline();
  initSources();
  initMenu();
  initInstall();
  initNavigation();
  initServiceWorker();
})();
`````

## 4. `manifest.json`

*Vollständiges PWA-Manifest mit relativen Pfaden, Icons und Shortcuts.*

`````json
{
  "id": "./",
  "name": "Andrea Gritti – Doge von Venedig",
  "short_name": "Andrea Gritti",
  "description": "Quellenkritische Biografie über Andrea Gritti (1455–1538): Kaufmann in Konstantinopel, Verteidiger Paduas und Doge von Venedig. Mit filterbarer Zeitleiste und Quellenapparat – auch offline lesbar.",
  "lang": "de",
  "dir": "ltr",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "display_override": ["standalone", "minimal-ui"],
  "theme_color": "#7A1C1C",
  "background_color": "#F3EBDD",
  "categories": ["books", "education", "reference"],
  "prefer_related_applications": false,
  "icons": [
    {
      "src": "./icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "./icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "./icons/icon-maskable-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    },
    {
      "src": "./icon.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any"
    }
  ],
  "shortcuts": [
    {
      "name": "Zeitleiste öffnen",
      "short_name": "Zeitleiste",
      "description": "19 Ereignisse von 1453 bis 1538 durchsuchen und filtern.",
      "url": "./#chronologie",
      "icons": [
        {
          "src": "./icons/icon-192.png",
          "sizes": "192x192",
          "type": "image/png"
        }
      ]
    },
    {
      "name": "Quellen ansehen",
      "short_name": "Quellen",
      "description": "Die 75 Nachweise durchsuchen und nach Art filtern.",
      "url": "./#quellen",
      "icons": [
        {
          "src": "./icons/icon-192.png",
          "sizes": "192x192",
          "type": "image/png"
        }
      ]
    }
  ]
}
`````

## 5. `sw.js`

*Service Worker mit Precache, Cache-First, Offline-Fallback und Update-Flow.*

`````javascript
/* ==========================================================================
   Andrea Gritti – Service Worker
   Cache-First für App-Shell, Seiten und Assets; offline lesbar.
   Bei jeder Änderung an einer precachten Datei CACHE_VERSION erhöhen!
   ========================================================================== */
"use strict";

const CACHE_PREFIX = "andrea-gritti-";
const CACHE_VERSION = "2026-12-19.5";
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

const SCOPE = new URL("./", self.location.href);
const SHELL_URL = new URL("index.html", SCOPE).href;

/* Alle Pfade sind relativ zum Ablageort des Service Workers (Site-Root).
   Die Liste enthält ausschließlich lokale Dateien; externe Quellenlinks
   werden bewusst nicht abgefangen oder gecacht. */
const PRECACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./assets/images/gritti-tizian-640.webp",
  "./assets/images/gritti-tizian-900.webp",
  "./assets/images/gritti-tizian-640.jpg",
  "./assets/images/gritti-tizian-900.jpg",
  "./assets/fonts/cormorant-garamond.woff2",
  "./assets/fonts/cormorant-garamond-italic.woff2",
  "./assets/fonts/lora.woff2",
  "./assets/fonts/lora-italic.woff2",
  "./assets/fonts/source-sans-3.woff2",
  "./assets/fonts/OFL-Cormorant-Garamond.txt",
  "./assets/fonts/OFL-Lora.txt",
  "./assets/fonts/OFL-Source-Sans-3.txt"
];

/* --------------------------------------------------------------------------
   Installation: App-Shell vollständig vorladen.
   Kein automatisches skipWaiting: Updates werden erst nach Bestätigung aktiv.
   -------------------------------------------------------------------------- */
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requests = PRECACHE.map((path) => new Request(new URL(path, SCOPE).href, { cache: "reload" }));
    await cache.addAll(requests);
  })());
});

/* --------------------------------------------------------------------------
   Aktivierung: nur eigene, veraltete Caches entfernen; andere Apps auf
   derselben Origin (z. B. andere GitHub-Pages-Projekte) bleiben unberührt.
   -------------------------------------------------------------------------- */
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

/* --------------------------------------------------------------------------
   Fetch: Cache-First für eigene GET-Anfragen im Scope.
   - Navigationen der App-Shell werden auf index.html kanonisiert.
   - Unbekannte tiefe Pfade erhalten niemals die Shell mit falschen relativen
     Asset-Pfaden; offline erscheint eine eigenständige Hinweisseite.
   - Assets werden nur bei erfolgreicher, nicht umgeleiteter Antwort gecacht.
   -------------------------------------------------------------------------- */
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;

  let url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return;
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(SCOPE.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request, url));
  } else {
    event.respondWith(handleAsset(request));
  }
});

async function handleNavigation(request, url) {
  const scopePath = SCOPE.pathname;
  const shellPath = new URL(SHELL_URL).pathname;
  const isShell = url.pathname === scopePath || url.pathname === shellPath;

  if (isShell) {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(SHELL_URL);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok && response.status === 200 && response.type === "basic" && !response.redirected) {
        await cache.put(SHELL_URL, response.clone());
      }
      return response;
    } catch (error) {
      return offlinePage();
    }
  }

  try {
    return await fetch(request);
  } catch (error) {
    return offlinePage();
  }
}

async function handleAsset(request) {
  const cache = await caches.open(CACHE_NAME);
  const canonical = new URL(request.url);
  canonical.search = "";

  let cached = await cache.match(canonical.href);
  if (!cached) cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (
      response &&
      response.ok &&
      response.status === 200 &&
      response.type === "basic" &&
      !response.redirected
    ) {
      await cache.put(canonical.href, response.clone());
    }
    return response;
  } catch (error) {
    return new Response("Diese Ressource ist offline nicht verfügbar.", {
      status: 503,
      statusText: "Offline",
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

function offlinePage() {
  const target = SCOPE.href.replace(/"/g, "&quot;");
  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Offline – Andrea Gritti</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem; background: #F3EBDD; color: #2B221D; font-family: Georgia, "Times New Roman", serif; }
  main { max-width: 34rem; padding: 2.2rem; border: 1px solid rgba(72, 46, 27, .28); border-top: 4px solid #7A1C1C; border-radius: 4px 22px 4px 22px; background: #FBF7EE; }
  .eyebrow { margin: 0 0 .8rem; font: 600 .7rem/1.5 "Segoe UI", sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #7A1C1C; }
  h1 { margin: 0 0 1rem; font-size: clamp(2.1rem, 6vw, 3rem); line-height: 1; font-weight: 600; }
  p { margin: 0 0 1.4rem; font-size: 1rem; line-height: 1.7; color: #554638; }
  a { display: inline-block; padding: .8rem 1.2rem; border-radius: 999px; background: #7A1C1C; color: #FFF7E8; font: 600 .9rem/1.3 "Segoe UI", sans-serif; text-decoration: none; }
  a:focus-visible { outline: 3px solid #7A1C1C; outline-offset: 4px; }
</style>
</head>
<body>
<main>
  <p class="eyebrow">Andrea Gritti · Offline</p>
  <h1>Diese Seite ist gerade nicht im Cache.</h1>
  <p>Die Biografie ist offline verfügbar, sobald die App einmal online geöffnet und vollständig geladen wurde. Öffne in diesem Fall die Startseite des Dossiers.</p>
  <a href="${target}">Zur Startseite</a>
</main>
</body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" }
  });
}
`````

## 6. `icon.svg`

*Vektor-Icon: goldener Dogenhut und Monogramm AG auf venezianisch-rotem Grund.*

`````svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-labelledby="icon-title icon-desc">
  <title id="icon-title">Andrea Gritti – Doge von Venedig</title>
  <desc id="icon-desc">Goldener Dogenhut und die Initialen AG auf venezianisch-rotem Grund.</desc>
  <defs>
    <linearGradient id="red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#922A27"/>
      <stop offset="0.48" stop-color="#7A1C1C"/>
      <stop offset="1" stop-color="#4D0F12"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F4DFAC"/>
      <stop offset="0.46" stop-color="#D4AF6A"/>
      <stop offset="1" stop-color="#A27A3C"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.4" r="0.62">
      <stop offset="0" stop-color="#C5A059" stop-opacity="0.24"/>
      <stop offset="0.62" stop-color="#C5A059" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#C5A059" stop-opacity="0"/>
    </radialGradient>
    <pattern id="lattice" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M32 0 64 32 32 64 0 32Z" fill="none" stroke="#F0D79F" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="512" height="512" rx="112" fill="url(#red)"/>
  <rect width="512" height="512" rx="112" fill="url(#glow)"/>
  <rect width="512" height="512" rx="112" fill="url(#lattice)" opacity="0.12"/>
  <rect x="25" y="25" width="462" height="462" rx="94" fill="none" stroke="url(#gold)" stroke-width="3" opacity="0.9"/>
  <rect x="39" y="39" width="434" height="434" rx="81" fill="none" stroke="url(#gold)" stroke-width="1.2" opacity="0.42"/>

  <g aria-hidden="true">
    <path d="M256 66 446 256 256 446 66 256Z" fill="none" stroke="#E7CB8E" stroke-width="1.4" opacity="0.22"/>
    <path d="M256 78v22M256 412v22M78 256h22M412 256h22" stroke="#E7CB8E" stroke-width="2" opacity="0.38" stroke-linecap="round"/>

    <!-- Corno ducale -->
    <path d="M256 101c-6 46-26 68-48 83-20 13-31 35-36 67h168c-5-32-16-54-36-67-22-15-42-37-48-83Z" fill="url(#gold)" stroke="#5A1315" stroke-opacity="0.35" stroke-width="2"/>
    <path d="M210 183c15 19 30 28 46 29 16-1 31-10 46-29" fill="none" stroke="#7A1C1C" stroke-opacity="0.38" stroke-width="6" stroke-linecap="round"/>
    <rect x="157" y="238" width="198" height="72" rx="21" fill="url(#gold)" stroke="#5A1315" stroke-opacity="0.35" stroke-width="2"/>
    <rect x="166" y="247" width="180" height="54" rx="14" fill="none" stroke="#FFF0C9" stroke-opacity="0.58" stroke-width="2"/>
    <circle cx="256" cy="274" r="16" fill="#7A1C1C" stroke="#F8E6B9" stroke-width="3"/>
    <circle cx="256" cy="274" r="5" fill="#E2C075"/>
    <circle cx="211" cy="274" r="5.5" fill="#7A1C1C"/>
    <circle cx="301" cy="274" r="5.5" fill="#7A1C1C"/>
    <path d="M157 320h198" stroke="url(#gold)" stroke-width="2" opacity="0.75"/>

    <!-- Monogramm A · G -->
    <g fill="none" stroke="url(#gold)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
      <path d="M184 407 220 334l36 73"/>
      <path d="M198 382h44"/>
      <path d="M332 349a36 36 0 1 0 6 21"/>
      <path d="M338 370h-34"/>
    </g>

    <path d="M207 438h34M271 438h34" stroke="#E7CB8E" stroke-width="1.6" opacity="0.55" stroke-linecap="round"/>
    <path d="M256 431l6 7-6 7-6-7Z" fill="#E7CB8E" opacity="0.82"/>
  </g>
</svg>
`````

## 7. `.github/workflows/deploy.yml`

*Vollständiger GitHub-Actions-Workflow für GitHub Pages.*

`````yaml
name: Website auf GitHub Pages veröffentlichen

on:
  push:
    branches: [main, master]
  workflow_dispatch:

# Minimale Rechte: Repository lesen, Pages schreiben, OIDC-Token für das Deployment.
permissions:
  contents: read
  pages: write
  id-token: write

# Immer nur ein Pages-Deployment gleichzeitig; laufende Veröffentlichungen nicht abbrechen.
concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    name: GitHub Pages
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Repository auschecken
        uses: actions/checkout@v7

      - name: GitHub Pages konfigurieren
        uses: actions/configure-pages@v6

      - name: Website als Pages-Artefakt hochladen
        uses: actions/upload-pages-artifact@v5
        with:
          # Die Website liegt ohne Build-Schritt im Repository-Root.
          path: "."

      - name: Auf GitHub Pages veröffentlichen
        id: deployment
        uses: actions/deploy-pages@v5
`````

## 8. `README.md`

*Dokumentation, Veröffentlichung, Installation, Wartung und Prüfbericht-Verweis.*

`````markdown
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
`````

---

## Zusätzliche Assets und Dokumentation

Die Binärassets (PNG-Icons, WebP/JPEG-Porträt, WOFF2-Schriften) sowie `.nojekyll`, die Vorschaubilder unter `docs/` und der [Prüfbericht](PRUEFBERICHT.md) sind nicht in dieses Markdown eingebettet, weil sie nicht als Text kopiert werden können. Sie liegen vollständig im Projektordner und im Release-Archiv. Die PNG-Icons lassen sich mit den Hinweisen in Abschnitt 7 der README aus `icon.svg` bzw. `icons/icon-square.svg` neu erzeugen.
