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
