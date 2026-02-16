// Сильные и неправильные глаголы с группировкой по паттернам
export const VERB_PATTERNS = {
  'ei → ie → ie': [
    {
      inf: 'bleiben', prät: 'blieb', part: 'geblieben', trans: 'оставаться',
      ex: {
        präsens: 'Er bleibt heute zu Hause.',
        prät: 'Er blieb den ganzen Tag im Bett.',
        part: 'Sie ist lange in Berlin geblieben.',
      },
    },
    {
      inf: 'leihen', prät: 'lieh', part: 'geliehen', trans: 'одалживать',
      ex: {
        präsens: 'Sie leiht mir ihr Fahrrad.',
        prät: 'Er lieh mir hundert Euro.',
        part: 'Ich habe ihm das Buch geliehen.',
      },
    },
    {
      inf: 'scheinen', prät: 'schien', part: 'geschienen', trans: 'светить',
      ex: {
        präsens: 'Die Sonne scheint hell am Himmel.',
        prät: 'Die Sonne schien den ganzen Tag.',
        part: 'Die Sonne hat gestern nicht geschienen.',
      },
    },
    {
      inf: 'schreiben', prät: 'schrieb', part: 'geschrieben', trans: 'писать',
      ex: {
        präsens: 'Sie schreibt einen langen Brief.',
        prät: 'Er schrieb ihr eine Nachricht.',
        part: 'Ich habe einen Aufsatz geschrieben.',
      },
    },
    {
      inf: 'schreien', prät: 'schrie', part: 'geschrien', trans: 'кричать',
      ex: {
        präsens: 'Das Kind schreit vor Freude.',
        prät: 'Er schrie laut um Hilfe.',
        part: 'Sie hat die ganze Nacht geschrien.',
      },
    },
    {
      inf: 'schreiten', prät: 'schritt', part: 'geschritten', trans: 'шагать',
      ex: {
        präsens: 'Er schreitet stolz durch den Saal.',
        prät: 'Sie schritt langsam zum Altar.',
        part: 'Der König ist durch den Raum geschritten.',
      },
    },
    {
      inf: 'schweigen', prät: 'schwieg', part: 'geschwiegen', trans: 'молчать',
      ex: {
        präsens: 'Er schweigt während der Prüfung.',
        prät: 'Sie schwieg und sagte kein Wort.',
        part: 'Der Zeuge hat vor Gericht geschwiegen.',
      },
    },
    {
      inf: 'steigen', prät: 'stieg', part: 'gestiegen', trans: 'подниматься',
      ex: {
        präsens: 'Die Temperatur steigt schnell.',
        prät: 'Er stieg auf den Berg.',
        part: 'Die Preise sind stark gestiegen.',
      },
    },
  ],
  'ei → i → i': [
    {
      inf: 'gleichen', prät: 'glich', part: 'geglichen', trans: 'быть похожим',
      ex: {
        präsens: 'Das Kind gleicht seiner Mutter.',
        prät: 'Er glich seinem Vater sehr.',
        part: 'Sie hat ihrer Schwester immer geglichen.',
      },
    },
    {
      inf: 'leiden', prät: 'litt', part: 'gelitten', trans: 'страдать',
      ex: {
        präsens: 'Er leidet unter starken Kopfschmerzen.',
        prät: 'Sie litt jahrelang an Allergien.',
        part: 'Er hat sehr unter der Hitze gelitten.',
      },
    },
    {
      inf: 'reiten', prät: 'ritt', part: 'geritten', trans: 'ездить верхом',
      ex: {
        präsens: 'Sie reitet jeden Samstag im Park.',
        prät: 'Er ritt durch den dunklen Wald.',
        part: 'Sie ist zum ersten Mal geritten.',
      },
    },
    {
      inf: 'schleichen', prät: 'schlich', part: 'geschlichen', trans: 'красться',
      ex: {
        präsens: 'Die Katze schleicht durch den Garten.',
        prät: 'Der Dieb schlich leise ins Haus.',
        part: 'Er ist um die Ecke geschlichen.',
      },
    },
    {
      inf: 'streiten', prät: 'stritt', part: 'gestritten', trans: 'ссориться',
      ex: {
        präsens: 'Die Kinder streiten um das Spielzeug.',
        prät: 'Sie stritt sich mit ihrem Bruder.',
        part: 'Wir haben uns nie gestritten.',
      },
    },
  ],
  'i → a → u': [
    {
      inf: 'binden', prät: 'band', part: 'gebunden', trans: 'связывать',
      ex: {
        präsens: 'Sie bindet die Schuhe zu.',
        prät: 'Er band das Seil am Baum fest.',
        part: 'Ich habe die Blumen zusammengebunden.',
      },
    },
    {
      inf: 'finden', prät: 'fand', part: 'gefunden', trans: 'находить',
      ex: {
        präsens: 'Er findet seinen Schlüssel nicht.',
        prät: 'Sie fand eine alte Münze im Garten.',
        part: 'Hast du die Antwort gefunden?',
      },
    },
    {
      inf: 'gewinnen', prät: 'gewann', part: 'gewonnen', trans: 'побеждать',
      ex: {
        präsens: 'Er gewinnt fast jedes Spiel.',
        prät: 'Sie gewann den ersten Preis.',
        part: 'Unser Team hat das Turnier gewonnen.',
      },
    },
    {
      inf: 'singen', prät: 'sang', part: 'gesungen', trans: 'петь',
      ex: {
        präsens: 'Sie singt ein schönes Lied.',
        prät: 'Er sang unter der Dusche.',
        part: 'Wir haben zusammen gesungen.',
      },
    },
    {
      inf: 'springen', prät: 'sprang', part: 'gesprungen', trans: 'прыгать',
      ex: {
        präsens: 'Das Kind springt über die Pfütze.',
        prät: 'Die Katze sprang auf den Tisch.',
        part: 'Er ist ins kalte Wasser gesprungen.',
      },
    },
    {
      inf: 'stinken', prät: 'stank', part: 'gestunken', trans: 'вонять',
      ex: {
        präsens: 'Der Müll stinkt schrecklich.',
        prät: 'Der Käse stank fürchterlich.',
        part: 'Es hat im Keller gestunken.',
      },
    },
    {
      inf: 'trinken', prät: 'trank', part: 'getrunken', trans: 'пить',
      ex: {
        präsens: 'Er trinkt jeden Morgen Kaffee.',
        prät: 'Sie trank ein Glas Wasser.',
        part: 'Wir haben zu viel Wein getrunken.',
      },
    },
    {
      inf: 'schwimmen', prät: 'schwamm', part: 'geschwommen', trans: 'плавать',
      ex: {
        präsens: 'Sie schwimmt gern im Meer.',
        prät: 'Er schwamm bis zur Insel.',
        part: 'Wir sind im See geschwommen.',
      },
    },
  ],
  'e → a → o': [
    {
      inf: 'beginnen', prät: 'begann', part: 'begonnen', trans: 'начинать',
      ex: {
        präsens: 'Der Unterricht beginnt um neun Uhr.',
        prät: 'Das Konzert begann mit Verspätung.',
        part: 'Das Spiel hat gerade begonnen.',
      },
    },
    {
      inf: 'empfehlen', prät: 'empfahl', part: 'empfohlen', trans: 'рекомендовать',
      ex: {
        präsens: 'Der Arzt empfiehlt mehr Bewegung.',
        prät: 'Sie empfahl mir dieses Restaurant.',
        part: 'Er hat mir ein gutes Buch empfohlen.',
      },
    },
    {
      inf: 'gelten', prät: 'galt', part: 'gegolten', trans: 'считаться',
      ex: {
        präsens: 'Diese Regel gilt für alle.',
        prät: 'Das Ticket galt nur einen Tag.',
        part: 'Das Gesetz hat seit 2020 gegolten.',
      },
    },
    {
      inf: 'helfen', prät: 'half', part: 'geholfen', trans: 'помогать',
      ex: {
        präsens: 'Er hilft seiner Mutter im Haushalt.',
        prät: 'Sie half dem alten Mann über die Straße.',
        part: 'Hast du ihm bei den Hausaufgaben geholfen?',
      },
    },
    {
      inf: 'nehmen', prät: 'nahm', part: 'genommen', trans: 'брать',
      ex: {
        präsens: 'Er nimmt den Bus zur Arbeit.',
        prät: 'Sie nahm ihre Tasche und ging.',
        part: 'Ich habe mir einen Tag frei genommen.',
      },
    },
    {
      inf: 'sprechen', prät: 'sprach', part: 'gesprochen', trans: 'говорить',
      ex: {
        präsens: 'Sie spricht fließend Deutsch.',
        prät: 'Er sprach sehr leise am Telefon.',
        part: 'Wir haben über das Problem gesprochen.',
      },
    },
    {
      inf: 'stehlen', prät: 'stahl', part: 'gestohlen', trans: 'красть',
      ex: {
        präsens: 'Jemand stiehlt Fahrräder in der Stadt.',
        prät: 'Er stahl Äpfel aus dem Garten.',
        part: 'Man hat ihr die Handtasche gestohlen.',
      },
    },
    {
      inf: 'sterben', prät: 'starb', part: 'gestorben', trans: 'умирать',
      ex: {
        präsens: 'Die Pflanze stirbt ohne Wasser.',
        prät: 'Er starb im Alter von 90 Jahren.',
        part: 'Viele Bäume sind im Sommer gestorben.',
      },
    },
    {
      inf: 'treffen', prät: 'traf', part: 'getroffen', trans: 'встречать',
      ex: {
        präsens: 'Sie trifft ihre Freundin im Café.',
        prät: 'Ich traf ihn zufällig am Bahnhof.',
        part: 'Wir haben uns gestern getroffen.',
      },
    },
    {
      inf: 'werfen', prät: 'warf', part: 'geworfen', trans: 'бросать',
      ex: {
        präsens: 'Das Kind wirft den Ball weit.',
        prät: 'Er warf den Stein ins Wasser.',
        part: 'Sie hat den Brief in den Müll geworfen.',
      },
    },
  ],
  'ie → o → o': [
    {
      inf: 'fliegen', prät: 'flog', part: 'geflogen', trans: 'летать',
      ex: {
        präsens: 'Der Vogel fliegt über das Haus.',
        prät: 'Wir flogen nach Barcelona.',
        part: 'Ich bin noch nie nach Japan geflogen.',
      },
    },
    {
      inf: 'fliehen', prät: 'floh', part: 'geflohen', trans: 'убегать',
      ex: {
        präsens: 'Die Familie flieht vor dem Krieg.',
        prät: 'Er floh über die Grenze.',
        part: 'Viele Menschen sind aus dem Land geflohen.',
      },
    },
    {
      inf: 'frieren', prät: 'fror', part: 'gefroren', trans: 'мерзнуть',
      ex: {
        präsens: 'Sie friert ohne Jacke.',
        prät: 'Ich fror die ganze Nacht.',
        part: 'Wir haben bei dem Wetter gefroren.',
      },
    },
    {
      inf: 'gießen', prät: 'goss', part: 'gegossen', trans: 'лить',
      ex: {
        präsens: 'Sie gießt die Blumen jeden Abend.',
        prät: 'Er goss Wasser in das Glas.',
        part: 'Hast du die Pflanzen gegossen?',
      },
    },
    {
      inf: 'genießen', prät: 'genoss', part: 'genossen', trans: 'наслаждаться',
      ex: {
        präsens: 'Er genießt den warmen Sonnenschein.',
        prät: 'Sie genoss die Stille im Wald.',
        part: 'Wir haben den Urlaub sehr genossen.',
      },
    },
    {
      inf: 'kriechen', prät: 'kroch', part: 'gekrochen', trans: 'ползти',
      ex: {
        präsens: 'Die Schnecke kriecht langsam über den Weg.',
        prät: 'Das Baby kroch zum Spielzeug.',
        part: 'Die Schlange ist durch das Gras gekrochen.',
      },
    },
    {
      inf: 'riechen', prät: 'roch', part: 'gerochen', trans: 'нюхать',
      ex: {
        präsens: 'Die Rose riecht wunderbar.',
        prät: 'Das Essen roch köstlich.',
        part: 'Ich habe etwas Komisches gerochen.',
      },
    },
    {
      inf: 'schießen', prät: 'schoss', part: 'geschossen', trans: 'стрелять',
      ex: {
        präsens: 'Der Spieler schießt aufs Tor.',
        prät: 'Er schoss den Ball ins Netz.',
        part: 'Sie hat ein Foto von der Landschaft geschossen.',
      },
    },
    {
      inf: 'schließen', prät: 'schloss', part: 'geschlossen', trans: 'закрывать',
      ex: {
        präsens: 'Das Geschäft schließt um 20 Uhr.',
        prät: 'Er schloss leise die Tür.',
        part: 'Ich habe das Fenster geschlossen.',
      },
    },
    {
      inf: 'ziehen', prät: 'zog', part: 'gezogen', trans: 'тянуть',
      ex: {
        präsens: 'Das Kind zieht die Mutter am Arm.',
        prät: 'Sie zog den schweren Koffer.',
        part: 'Wir sind nach München gezogen.',
      },
    },
  ],
  'a → u → a': [
    {
      inf: 'fahren', prät: 'fuhr', part: 'gefahren', trans: 'ехать',
      ex: {
        präsens: 'Er fährt jeden Tag mit dem Zug.',
        prät: 'Sie fuhr mit dem Fahrrad zur Schule.',
        part: 'Wir sind nach Hamburg gefahren.',
      },
    },
    {
      inf: 'laden', prät: 'lud', part: 'geladen', trans: 'грузить',
      ex: {
        präsens: 'Er lädt die Kisten auf den Lastwagen.',
        prät: 'Sie lud alle Freunde zur Party ein.',
        part: 'Ich habe mein Handy voll geladen.',
      },
    },
    {
      inf: 'schlagen', prät: 'schlug', part: 'geschlagen', trans: 'бить',
      ex: {
        präsens: 'Sein Herz schlägt schnell vor Aufregung.',
        prät: 'Die Uhr schlug zwölf Mal.',
        part: 'Er hat einen neuen Rekord geschlagen.',
      },
    },
    {
      inf: 'tragen', prät: 'trug', part: 'getragen', trans: 'нести',
      ex: {
        präsens: 'Sie trägt einen roten Mantel.',
        prät: 'Er trug den Koffer die Treppe hinauf.',
        part: 'Sie hat das Kleid nur einmal getragen.',
      },
    },
    {
      inf: 'waschen', prät: 'wusch', part: 'gewaschen', trans: 'мыть',
      ex: {
        präsens: 'Sie wäscht die Wäsche am Montag.',
        prät: 'Er wusch sich die Hände vor dem Essen.',
        part: 'Ich habe das Auto gewaschen.',
      },
    },
  ],
  'a → ie → a': [
    {
      inf: 'fallen', prät: 'fiel', part: 'gefallen', trans: 'падать',
      ex: {
        präsens: 'Das Laub fällt von den Bäumen.',
        prät: 'Das Glas fiel vom Tisch.',
        part: 'Der Schnee ist die ganze Nacht gefallen.',
      },
    },
    {
      inf: 'halten', prät: 'hielt', part: 'gehalten', trans: 'держать',
      ex: {
        präsens: 'Der Bus hält an der nächsten Haltestelle.',
        prät: 'Sie hielt das Baby im Arm.',
        part: 'Er hat sein Versprechen gehalten.',
      },
    },
    {
      inf: 'lassen', prät: 'ließ', part: 'gelassen', trans: 'позволять',
      ex: {
        präsens: 'Sie lässt die Kinder im Garten spielen.',
        prät: 'Er ließ den Hund von der Leine.',
        part: 'Ich habe das Auto reparieren lassen.',
      },
    },
    {
      inf: 'laufen', prät: 'lief', part: 'gelaufen', trans: 'бежать',
      ex: {
        präsens: 'Er läuft jeden Morgen fünf Kilometer.',
        prät: 'Das Kind lief schnell nach Hause.',
        part: 'Sie ist den ganzen Marathon gelaufen.',
      },
    },
    {
      inf: 'rufen', prät: 'rief', part: 'gerufen', trans: 'звать',
      ex: {
        präsens: 'Die Mutter ruft die Kinder zum Essen.',
        prät: 'Er rief ein Taxi an der Straße.',
        part: 'Hast du den Arzt gerufen?',
      },
    },
    {
      inf: 'schlafen', prät: 'schlief', part: 'geschlafen', trans: 'спать',
      ex: {
        präsens: 'Das Baby schläft schon seit einer Stunde.',
        prät: 'Ich schlief erst um Mitternacht ein.',
        part: 'Sie hat zehn Stunden geschlafen.',
      },
    },
  ],
  'Особые формы': [
    {
      inf: 'bitten', prät: 'bat', part: 'gebeten', trans: 'просить',
      ex: {
        präsens: 'Er bittet um etwas Geduld.',
        prät: 'Sie bat ihn um einen Gefallen.',
        part: 'Ich habe sie um Hilfe gebeten.',
      },
    },
    {
      inf: 'bringen', prät: 'brachte', part: 'gebracht', trans: 'приносить',
      ex: {
        präsens: 'Der Kellner bringt die Speisekarte.',
        prät: 'Sie brachte Kuchen zur Feier mit.',
        part: 'Er hat mir Blumen gebracht.',
      },
    },
    {
      inf: 'denken', prät: 'dachte', part: 'gedacht', trans: 'думать',
      ex: {
        präsens: 'Sie denkt oft an ihre Familie.',
        prät: 'Ich dachte an unsere letzte Reise.',
        part: 'Hast du an den Termin gedacht?',
      },
    },
    {
      inf: 'essen', prät: 'aß', part: 'gegessen', trans: 'кушать',
      ex: {
        präsens: 'Er isst am liebsten Pizza.',
        prät: 'Wir aßen in einem italienischen Restaurant.',
        part: 'Hast du schon zu Mittag gegessen?',
      },
    },
    {
      inf: 'geben', prät: 'gab', part: 'gegeben', trans: 'давать',
      ex: {
        präsens: 'Sie gibt dem Kind ein Geschenk.',
        prät: 'Er gab ihr einen guten Rat.',
        part: 'Ich habe dir meine Nummer gegeben.',
      },
    },
    {
      inf: 'gehen', prät: 'ging', part: 'gegangen', trans: 'идти',
      ex: {
        präsens: 'Er geht jeden Tag spazieren.',
        prät: 'Sie ging allein durch den Park.',
        part: 'Wir sind gestern ins Kino gegangen.',
      },
    },
    {
      inf: 'haben', prät: 'hatte', part: 'gehabt', trans: 'иметь',
      ex: {
        präsens: 'Sie hat zwei Katzen zu Hause.',
        prät: 'Er hatte als Kind einen Hund.',
        part: 'Ich habe nie so viel Glück gehabt.',
      },
    },
    {
      inf: 'hängen', prät: 'hängte', part: 'gehängt', trans: 'вешать',
      ex: {
        präsens: 'Sie hängt das Bild an die Wand.',
        prät: 'Er hängte seinen Mantel an den Haken.',
        part: 'Ich habe die Wäsche zum Trocknen gehängt.',
      },
    },
    {
      inf: 'heißen', prät: 'hieß', part: 'geheißen', trans: 'называться',
      ex: {
        präsens: 'Er heißt Thomas und kommt aus Wien.',
        prät: 'Die Straße hieß früher anders.',
        part: 'Das Buch hat „Die Verwandlung" geheißen.',
      },
    },
    {
      inf: 'kennen', prät: 'kannte', part: 'gekannt', trans: 'знать',
      ex: {
        präsens: 'Sie kennt die Stadt sehr gut.',
        prät: 'Ich kannte ihn schon als Kind.',
        part: 'Wir haben uns seit der Schule gekannt.',
      },
    },
    {
      inf: 'kommen', prät: 'kam', part: 'gekommen', trans: 'приходить',
      ex: {
        präsens: 'Der Zug kommt um 15 Uhr an.',
        prät: 'Sie kam gestern aus dem Urlaub zurück.',
        part: 'Er ist zu spät zur Arbeit gekommen.',
      },
    },
    {
      inf: 'lesen', prät: 'las', part: 'gelesen', trans: 'читать',
      ex: {
        präsens: 'Sie liest jeden Abend ein Buch.',
        prät: 'Er las den ganzen Roman an einem Tag.',
        part: 'Ich habe deinen Brief gelesen.',
      },
    },
    {
      inf: 'liegen', prät: 'lag', part: 'gelegen', trans: 'лежать',
      ex: {
        präsens: 'Die Katze liegt auf dem Sofa.',
        prät: 'Das Buch lag auf dem Tisch.',
        part: 'Er hat den ganzen Tag im Bett gelegen.',
      },
    },
    {
      inf: 'lügen', prät: 'log', part: 'gelogen', trans: 'лгать',
      ex: {
        präsens: 'Er lügt nie über seine Gefühle.',
        prät: 'Sie log über ihr wahres Alter.',
        part: 'Du hast mich die ganze Zeit belogen.',
      },
    },
    {
      inf: 'nennen', prät: 'nannte', part: 'genannt', trans: 'называть',
      ex: {
        präsens: 'Sie nennt ihren Hund „Buddy".',
        prät: 'Er nannte seinen Sohn nach dem Großvater.',
        part: 'Man hat ihn einen Helden genannt.',
      },
    },
    {
      inf: 'rennen', prät: 'rannte', part: 'gerannt', trans: 'мчаться',
      ex: {
        präsens: 'Das Kind rennt über die Wiese.',
        prät: 'Er rannte so schnell er konnte.',
        part: 'Sie ist zum Bahnhof gerannt.',
      },
    },
    {
      inf: 'schaffen', prät: 'schuf', part: 'geschaffen', trans: 'создавать',
      ex: {
        präsens: 'Der Künstler schafft ein neues Werk.',
        prät: 'Gott schuf die Welt in sieben Tagen.',
        part: 'Sie hat etwas Wunderbares geschaffen.',
      },
    },
    {
      inf: 'sehen', prät: 'sah', part: 'gesehen', trans: 'видеть',
      ex: {
        präsens: 'Er sieht den Sonnenuntergang vom Balkon.',
        prät: 'Ich sah einen Regenbogen am Himmel.',
        part: 'Hast du den neuen Film gesehen?',
      },
    },
    {
      inf: 'sein', prät: 'war', part: 'gewesen', trans: 'быть',
      ex: {
        präsens: 'Sie ist Lehrerin an einer Grundschule.',
        prät: 'Er war letztes Jahr in Spanien.',
        part: 'Ich bin noch nie in Asien gewesen.',
      },
    },
    {
      inf: 'sitzen', prät: 'saß', part: 'gesessen', trans: 'сидеть',
      ex: {
        präsens: 'Er sitzt am Fenster und liest.',
        prät: 'Sie saß stundenlang im Wartezimmer.',
        part: 'Wir haben den ganzen Abend im Café gesessen.',
      },
    },
    {
      inf: 'stehen', prät: 'stand', part: 'gestanden', trans: 'стоять',
      ex: {
        präsens: 'Das Auto steht vor dem Haus.',
        prät: 'Sie stand in der langen Schlange.',
        part: 'Er hat zwei Stunden im Regen gestanden.',
      },
    },
    {
      inf: 'treiben', prät: 'trieb', part: 'getrieben', trans: 'заниматься',
      ex: {
        präsens: 'Er treibt regelmäßig Sport.',
        prät: 'Der Wind trieb die Wolken nach Osten.',
        part: 'Sie hat ihr ganzes Leben Sport getrieben.',
      },
    },
    {
      inf: 'tun', prät: 'tat', part: 'getan', trans: 'делать',
      ex: {
        präsens: 'Er tut sein Bestes bei der Arbeit.',
        prät: 'Sie tat so, als ob nichts passiert wäre.',
        part: 'Ich habe alles getan, was ich konnte.',
      },
    },
    {
      inf: 'vergessen', prät: 'vergaß', part: 'vergessen', trans: 'забывать',
      ex: {
        präsens: 'Er vergisst immer seinen Schlüssel.',
        prät: 'Sie vergaß ihren Regenschirm im Büro.',
        part: 'Ich habe deinen Geburtstag nicht vergessen.',
      },
    },
    {
      inf: 'verlieren', prät: 'verlor', part: 'verloren', trans: 'терять',
      ex: {
        präsens: 'Er verliert ständig seine Sachen.',
        prät: 'Sie verlor ihren Ring am Strand.',
        part: 'Ich habe meine Brieftasche verloren.',
      },
    },
    {
      inf: 'werden', prät: 'wurde', part: 'geworden', trans: 'становиться',
      ex: {
        präsens: 'Es wird langsam dunkel draußen.',
        prät: 'Sie wurde Ärztin nach dem Studium.',
        part: 'Er ist in letzter Zeit ruhiger geworden.',
      },
    },
    {
      inf: 'wissen', prät: 'wusste', part: 'gewusst', trans: 'знать',
      ex: {
        präsens: 'Er weiß die Antwort auf die Frage.',
        prät: 'Ich wusste nicht, dass du hier bist.',
        part: 'Das habe ich nicht gewusst.',
      },
    },
    {
      inf: 'erschrecken', prät: 'erschrack', part: 'erschrocken', trans: 'пугаться',
      ex: {
        präsens: 'Das Kind erschrickt vor dem lauten Donner.',
        prät: 'Sie erschrack, als sie die Nachricht hörte.',
        part: 'Ich bin über das Ergebnis erschrocken.',
      },
    },
  ],
};

export const getAllVerbs = () => {
  return Object.entries(VERB_PATTERNS).flatMap(([pattern, verbs]) =>
    verbs.map((v) => ({ ...v, pattern }))
  );
};
