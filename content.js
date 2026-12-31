/* ============================================================================
   CONTENT.JS  —  DIT IS HET ENIGE BESTAND DAT JE MOET AANPASSEN.
   Het staat in de hoofdmap (niet in /js) zodat je het meteen ziet.

   Alles wat je hier verandert, verandert automatisch op alle 5 pagina's.
   Je hoeft geen HTML of CSS aan te raken om tekst, links of projecten te
   wijzigen — dat gebeurt allemaal hier.

   De Engelse vertaling staat in content-en.js. Pas je hier een tekst aan,
   pas hem daar dan ook aan (anders toont de Engelse site de Nederlandse tekst).

   Twee delen:
   - SITE      → je naam, intro, rollen/badges, contact en "Over mij"
   - PROJECTS  → al je projecten. Kopieer een blok om er eentje bij te maken.

   Regels om te onthouden:
   - Tekst tussen aanhalingstekens "zoals dit" mag je vrij aanpassen.
   - Een veld leeg laten ("" of []) → dat onderdeel verdwijnt gewoon op de site.
   - Na een wijziging: bestand opslaan, pagina in de browser verversen (F5).
   ============================================================================ */

window.SITE = {
  naam: "Annabel",
  volledigeNaam: "Annabel Smeulders", // staat naast het logo in de header
  logo: "assets/logo-as.png", // bv. "assets/logo.png" — laat leeg ("") om alleen je naam te tonen
  kop: "Digital designer &\ncreative developer", // \n = nieuwe regel
  intro:
    "Ik ben Annabel, student Digital Experience Design aan Thomas More in Mechelen. Ik werk in Figma en Webflow, maar ik schrijf ook zelf de code: van websites en apps tot 3D-werelden en data-visualisaties.",

  // Kleine stickers/badges onder de intro op de startpagina. Zo veel als je wil, of laat leeg: []
  rollen: ["Digital Experience Design student", "Design + code"],

  // Komt in Google en in de preview als je je link deelt (max. ~150 tekens)
  beschrijving:
    "Portfolio van Annabel, student Digital Experience Design in Mechelen. Websites, apps, Unity en 3D, data-visualisatie en meer.",

  email: "info@annabelsmeulders.be",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/annabel-smeulders-8a6a19326/" },
    { label: "GitHub", url: "" },
    { label: "Instagram", url: "" },
  ],
  cv: "assets/cv-annabel-smeulders.pdf",

  // Nieuwsbrief via MailerLite: plak hier de action-link van je formulier,
  // bv. "https://assets.mailerlite.com/jsonp/123456/forms/987654321/subscribe".
  // Leeg laten ("") = geen pop-up en geen knop "Nieuwsbrief" in de voet.
  nieuwsbrief: "https://assets.mailerlite.com/jsonp/2723106/forms/208137187234940089/subscribe",

  // Tijdelijk blok "2026 Wrapped" op de startpagina.
  // Het verdwijnt vanzelf vanaf de datum bij 'tot' (die dag zelf staat het er niet meer).
  // nadruk = het stukje tekst dat in een zwart blokje komt.
  wrapped: {
    tot: "2027-01-03",
    kop: "2026\nWrapped",
    rijen: [
      { label: "Topduo", tekst: "Design en code. Ik weiger te kiezen." },
      { label: "Topprestatie", tekst: "DNS-records. Ik heb gewonnen." },
      { label: "Kleur van het jaar", tekst: "Geel. Alweer." },
      { label: "Op repeat", tekst: "“Waarom werkt dit niet?”" },
      { label: "Langste relatie", tekst: "Ik en mijn 86 open tabbladen" },
      { label: "Plottwist", tekst: "Eén Hoofdletter die mijn analytics drie dagen platlegde", nadruk: "H" },
      { label: "Trouwste publiek", tekst: "Mijn mama, op al mijn testmails" },
      { label: "Seizoensfinale", tekst: "Mijn portfolio, live op mijn eigen domein" },
    ],
    slot: "Hallo 2027, wees een beetje lief!",
  },

  over: {
    foto: "assets/annabel-over-mij.jpg", // laat leeg ("") als je geen foto wil
    fotoAlt: "Annabel lachend buiten in de zon",
    tekst: [
      "Ik ben Annabel, student Digital Experience Design aan Thomas More in Mechelen. Ik hou van projecten waar ontwerp en techniek samenkomen: iets bedenken, het uittekenen in Figma en het dan ook echt laten werken.",
      "Ik begon vanuit code en ben steeds meer naar design opgeschoven. Daardoor kan ik zelf bouwen wat ik ontwerp, in Webflow, Framer, React Native of gewoon met code.",
      "Wat ik het leukst vind, is iets maken voor echte mensen: een museumbezoeker die niet weet wat er komt, een school die haar leerlingen wil bereiken of iemand met een visuele beperking die gewoon een website wil gebruiken. Daarom begin ik graag bij de gebruiker en test ik zo vroeg mogelijk.",
    ],

    // "De persoon achter alles": wat je naast school doet.
    // Elk blok krijgt een titel, een of meer alinea's en (mag leeg) een foto.
    persoon: {
      titel: "De persoon achter alles",
      intro:
        "Naast school ben ik vooral bezig met mensen samenbrengen. Twee dingen nemen daarbij veel van mijn tijd in: Retabo en de kampen van Activak. Daar merk ik elke week dat een goed idee pas werkt als het ook georganiseerd raakt.",
      blokken: [
        {
          titel: "Praeses van Retabo",
          tekst: [
            "Retabo is een studentenvereniging in Mechelen. Ik ben er Praeses, en ik ben de eerste vrouwelijke Praeses van Retabo die twee jaar verkozen is.",
            "Als praeses van studentenvereniging Retabo ben ik verantwoordelijk voor de algemene leiding van de vereniging. Ik zorg ervoor dat het bestuur goed samenwerkt en dat iedereen weet wat er van hem of haar verwacht wordt. Daarnaast neem ik de administratie en de financiën op mij: ik houd het budget in de gaten, volg uitgaven en inkomsten op en zorg dat alles correct en transparant verloopt.",
            "Ik coördineer ook onze evenementen, van het eerste idee tot de uitvoering. Dat betekent plannen, taken verdelen, contact houden met leveranciers en partners, en bijsturen als er iets misloopt. Verder beheer ik onze sociale media, zodat leden en geïnteresseerden altijd op de hoogte zijn van wat er bij Retabo gebeurt. Kortom: ik ben het aanspreekpunt van de vereniging en zorg ervoor dat Retabo vlot draait, zowel achter de schermen als tijdens onze activiteiten.",
          ],
          foto: "assets/over/retabo.jpg",
          fotoAlt: "Annabel, derde van links met het geel-zwarte lint van Retabo, samen met drie andere studenten met hun verenigingslint voor campus De Ham in Mechelen.",
        },
        {
          titel: "Hoofdanimator bij Activak",
          tekst: [
            "Tijdens de vakanties ben ik hoofdanimator bij Activak. Ik bedenk activiteiten en spellen voor de kinderen, stuur het team animatoren aan en help mee met de planning van de kampen.",
            "Ook als er geen kampen zijn, ben ik ermee bezig. Ik zit in de werkgroep moniwerking: daar organiseren we doorheen het jaar activiteiten voor de animatoren zelf, zodat het team ook buiten de kampen een team blijft.",
          ],
          foto: "assets/over/activak.jpg",
          fotoAlt: "Annabel zwaait lachend vanuit een attractie in een pretpark, naast een kind wiens gezicht verborgen is achter een hartje.",
        },
      ],
    },
    // De eerste groepen zijn je hard skills (concrete tools en technieken).
    // "Soft skills" hieronder zijn vaardigheden, geen tools — pas de lijst
    // gerust aan naar wat echt bij jou past.
    // Skills met een icoon in deze lijst verschijnen als icoon (de naam staat
    // erbij als je erover beweegt). Skills zonder icoon blijven tekst.
    // Nieuw icoon? Zet een .svg of .png in assets/iconen/ en voeg het hier toe.
    iconen: {
      Figma: "assets/iconen/figma.svg",
      Framer: "assets/iconen/framer.svg",
      Webflow: "assets/iconen/webflow.svg",
      "Webflow CMS": "assets/iconen/webflow.svg",
      Canva: "assets/iconen/canva.svg",
      "Adobe Creative Cloud": "assets/iconen/adobe.svg",
      Illustrator: "assets/iconen/illustrator.svg",
      Photoshop: "assets/iconen/photoshop.svg",
      HTML: "assets/iconen/html5.svg",
      CSS: "assets/iconen/css3.svg",
      JavaScript: "assets/iconen/javascript.svg",
      "React Native": "assets/iconen/react.svg",
      PHP: "assets/iconen/php.svg",
      "VS Code": "assets/iconen/vscode.svg",
      "Claude.ai": "assets/iconen/claude.svg",
      Unity: "assets/iconen/unity.svg",
      Blender: "assets/iconen/blender.svg",
    },
    vaardigheden: [
      { groep: "Design", items: ["Figma", "Framer", "Webflow", "Canva", "Adobe Creative Cloud", "Illustrator", "Photoshop"] },
      { groep: "UX", items: ["UX-onderzoek", "Personas en user stories", "Prototypes testen", "Toegankelijk ontwerpen"] },
      { groep: "Code", items: ["HTML", "CSS", "JavaScript", "React Native", "PHP", "VS Code", "Webflow CMS"] },
      { groep: "3D en games", items: ["Unity", "Blender"] },
      { groep: "Tools", items: ["Claude.ai"] },
      { groep: "Soft skills", items: ["Leidinggeven", "Organiseren en plannen", "Communicatie", "Samenwerken", "Creatief probleemoplossen"] },
    ],
  },
};

/* --------------------------------------------------------------------------
   PROJECTEN
   Velden per project:
     slug        korte naam zonder spaties, komt in de link (project.html?p=slug)
     titel       naam van het project
     lijn        1 zin die uitlegt wat het is (staat ook in Google)
     categorie   lijst; bepaalt de filters op de projectenpagina
     jaar        bv. "2025-2026" (mag leeg)
     rol         wat jij deed (mag leeg)
     context     school, klant of vak (mag leeg)
     tools       lijst met tools
     team        lijst van teamgenoten: "Naam" of { naam: "Naam", url: "link" }
                 (leeg = er staat "Individueel")
     kleur       blauw | roze | geel | mint | oranje (kleur van de cover)
     patroon     cirkels | blokken | strepen | golven | stippen | bogen
     cover       pad naar een echte afbeelding, bv. "assets/projecten/eko.jpg"
                 (zonder cover krijg je een getekende cover in de kleur hierboven)
     coverAlt    beschrijving van die afbeelding voor screenreaders
     opdracht    wat was de vraag? (tekst; lege regel = nieuwe alinea)
     aanpak      lijst van { titel, tekst }: wat heb je gedaan?
     video       embed-link, bv. "https://www.youtube.com/embed/XXXX",
                 of een eigen videobestand, bv. "assets/projecten/naam.mp4"
     videoPoster stilstaand beeld voor een eigen videobestand (mag leeg)
     prototype   Figma-embedlink (begint met https://embed.figma.com/proto/),
                 verschijnt als klikbaar prototype onder de coverafbeelding
     prototypeSoort  "app" (standaard, gsm-formaat) of "website" (volle breedte)
     presentatie Figma Slides-embedlink (https://embed.figma.com/deck/...),
                 verschijnt als blok "Presentatie" in breedbeeld
     beelden     lijst van { src, alt, bijschrift }
     beeldenGroot  true = beelden onder elkaar op volle breedte (voor beelden met details)
     resultaat   wat is er uitgekomen? (tekst)
     leerpunten  lijst van zinnen
     links       lijst van { label, url }, bv. "Bekijk de site" of "Code op GitHub"
     uitgelicht  true = staat op de startpagina
     klein       true = komt onderaan in "Kleiner werk", zonder eigen pagina
     verborgen   true = staat nergens op de site (handig voor een concept)
   -------------------------------------------------------------------------- */

window.PROJECTS = [
  {
    slug: "club-coco",
    titel: "Club Coco",
    lijn: "Een website voor Club Coco, een nieuwe zaak in Kapellen met specialty coffee, ontbijt en lunch.",
    categorie: ["Websites"],
    jaar: "2026",
    rol: "Design, development en klantcontact",
    context: "Voor de nieuwe zaak van een vriendin in Kapellen",
    tools: ["PHP", "HTML", "CSS", "SQL", "Claude.ai"],
    kleur: "roze",
    patroon: "bogen",
    cover: "assets/projecten/club-coco.png",
    coverAlt: "Startpagina van de Club Coco-site: het lila logo op een bordeaux achtergrond, met de kop 'Specialty coffee, ontbijt en lunch' en de knoppen 'Kom langs' en 'Bekijk de kaart'. Rechts een foto van de bordeaux muur met het logo erop.",
    uitgelicht: true,
    opdracht:
      "Club Coco is een nieuwe zaak in Kapellen, van een vriendin van mij, met specialty coffee, ontbijt en lunch. De website moet tonen wat ze doen en mensen goesting geven om langs te komen. Ik deed alles zelf: in meetings met haar verzamelde ik wat ze wilde, daarna ontwierp en bouwde ik de site.",
    aanpak: [
      {
        titel: "De sfeer van de zaak",
        tekst:
          "De site neemt de kleuren en het logo van Club Coco over: lila, bordeaux en een ruitjesband die aan de tegels in de zaak doet denken.",
      },
      {
        titel: "De kaart op de site",
        tekst:
          "De volledige kaart staat op de site, met prijzen per categorie en een hartje bij de favorieten van het huis.",
      },
      {
        titel: "Ook op je gsm",
        tekst:
          "Op mobiel worden de foto's bij de kaart een rij om door te swipen, zodat de kaart zelf snel in beeld komt.",
      },
    ],
    beelden: [
      { src: "assets/projecten/club-coco-verhaal.png", alt: "Het verhaal van Club Coco op desktop: links een foto van de zaak met stalen tafeltjes en houten stoelen, rechts de kop 'Welkom bij de club' met tekst en labels als Specialty coffee, Ontbijt en Lunch.", bijschrift: "Ons verhaal" },
      { src: "assets/projecten/club-coco-kaart.png", alt: "De kaart op desktop: een getekende krokodil naast de kop 'De kaart', met drie foto's van ontbijt, koffie en huisgemaakte buns.", bijschrift: "De kaart" },
      { src: "assets/projecten/club-coco-kaart-volledig.png", alt: "De volledige kaart op desktop in drie kolommen: koffie, thee, frisdranken, huisgemaakte ice tea en lemonades, cava en wijn, met prijzen en een hartje bij de favorieten.", bijschrift: "De volledige kaart met prijzen" },
      { src: "assets/projecten/club-coco-fotos.png", alt: "De fotopagina op desktop: een raster met foto's van de toog met het logo, het raam met schapenvachten en de kaart op een stalen tafeltje.", bijschrift: "Een kijkje binnen" },
      { src: "assets/projecten/club-coco-mobiel-home.png", alt: "De startpagina op een smartphone, met het logo en de knoppen 'Kom langs' en 'Bekijk de kaart'.", bijschrift: "Startpagina op mobiel" },
      { src: "assets/projecten/club-coco-mobiel-kaart.png", alt: "De kaart op een smartphone: een rij foto's om door te swipen, met daaronder de koffies en hun prijzen.", bijschrift: "De kaart op mobiel" },
      { src: "assets/projecten/club-coco-mobiel-fotos.png", alt: "De foto's op een smartphone: een grote foto van de toog met daaronder twee kleinere foto's naast elkaar.", bijschrift: "Foto's op mobiel" },
    ],
    links: [{ label: "Bekijk de site", url: "https://annabelxoxo.github.io/club-coco-website/" }],
  },

  {
    slug: "ikigai",
    titel: "IKIGAI",
    lijn: "Logo en branding voor IKIGAI, een startend sportswearmerk in Japanse stijl.",
    categorie: ["Branding"],
    jaar: "2026",
    rol: "Logo-ontwerp",
    context: "Voor een ondernemer die een sportswearmerk opricht",
    tools: ["Figma"],
    kleur: "roze",
    patroon: "cirkels",
    cover: "assets/projecten/ikigai.png",
    coverAlt: "Het logo van IKIGAI: een halve zon op een horizonlijn boven het woord IKIGAI, met Est. 2026 eronder, in gebroken wit op een bordeauxrode achtergrond.",
    uitgelicht: true,
    opdracht:
      "Iemand die een sportswearmerk in Japanse stijl opricht, vroeg me om een logo. De naam IKIGAI (生き甲斐) betekent: een reden om op te staan.",
    aanpak: [
      {
        titel: "Het teken als beeldmerk",
        tekst:
          "In een aantal versies staat het Japanse teken centraal: 生 in een vierkant, een cirkel of een onderbroken ring, of de volledige naam 生き甲斐 als stempel.",
      },
      {
        titel: "Japans schrift en letterkeuze",
        tekst:
          "In andere versies test ik hoe ver het schrift kan gaan: verticaal gezet, 生き甲斐 of イキガイ als hoofdrol, van een fijne schreefletter tot een zware, sportieve letter.",
      },
      {
        titel: "Een eigen symbool",
        tekst:
          "Twee versies vertrekken niet vanuit het schrift: een opkomende zon boven een horizon, die aansluit bij de betekenis van de naam, en een losse i die ook als app-icoon werkt.",
      },
      {
        titel: "Een branding sheet per richting",
        tekst:
          "Per richting maakte ik een branding sheet met het primaire logo, een negatieve versie, een icoon, de kleuren en de typografie. Elke sheet toont ook een toepassing op kleding, zoals een neklabel, een borstprint of een borduursel op de mouw.",
      },
    ],
    beeldenGroot: true,
    beelden: [
      { src: "assets/projecten/ikigai-sheet-04.png", alt: "Branding sheet Opkomende zon: een halve zon op een horizonlijn boven IKIGAI, een negatieve versie, icoon, kleuren, typografie en neklabel.", bijschrift: "Sheet 04: Opkomende zon, de beste richting" },
      { src: "assets/projecten/ikigai-sheet-01.png", alt: "Branding sheet Serif + hanko: IKIGAI in Cormorant Garamond met 生 in een bordeaux vierkant, een negatieve versie, icoon, kleuren, typografie en neklabel.", bijschrift: "Sheet 01: Serif + hanko" },
      { src: "assets/projecten/ikigai-sheet-02.png", alt: "Branding sheet Enso: het teken 生 in een open ring boven IKIGAI in Jost Light, een negatieve versie, icoon, kleuren, typografie en neklabel.", bijschrift: "Sheet 02: Enso" },
      { src: "assets/projecten/ikigai-sheet-03.png", alt: "Branding sheet Verticaal label: IKIGAI letter onder letter in een marineblauw vlak, een negatieve versie met 生き甲斐, icoon, kleuren, typografie en zijlabel.", bijschrift: "Sheet 03: Verticaal label" },
      { src: "assets/projecten/ikigai-sheet-05.png", alt: "Branding sheet i-monogram: een losse i naast IKIGAI in Jost, een negatieve versie met de slogan Move with purpose, app-icoon, kleuren, typografie en borduursel op de mouw.", bijschrift: "Sheet 05: i-monogram" },
      { src: "assets/projecten/ikigai-sheet-07.png", alt: "Branding sheet Mincho: 生き甲斐 groot boven IKIGAI in Zen Old Mincho, een negatieve versie, icoon, kleuren, typografie en neklabel.", bijschrift: "Sheet 07: Mincho" },
      { src: "assets/projecten/ikigai-sheet-08.png", alt: "Branding sheet Penseel: 生 in penseelstijl in een bordeaux cirkel naast IKIGAI in Yuji Syuku, een negatieve versie, icoon, kleuren, typografie en rugprint.", bijschrift: "Sheet 08: Penseel" },
      { src: "assets/projecten/ikigai-sheet-09.png", alt: "Branding sheet Sport gothic: IKIGAI in de zware Dela Gothic One met イキガイ erbij, een negatieve versie, icoon, kleuren, typografie en een label op de broekspijp.", bijschrift: "Sheet 09: Sport gothic" },
      { src: "assets/projecten/ikigai-sheet-10.png", alt: "Branding sheet Katakana: イキガイ in vet naast een dunne IKIGAI met Sportswear, een negatieve versie, icoon, kleuren, typografie en neklabel.", bijschrift: "Sheet 10: Katakana" },
      { src: "assets/projecten/ikigai-sheet-11.png", alt: "Branding sheet Ronde hanko: 生き甲斐 als stempel in een cirkel naast IKIGAI in Zen Antique, een negatieve versie, icoon, kleuren, typografie en borstprint.", bijschrift: "Sheet 11: Ronde hanko" },
    ],
    resultaat:
      "Uit alle richtingen vonden de opdrachtgever en ik sheet 04, de opkomende zon, de beste. De zon verwijst naar de betekenis van de naam: een reden om op te staan.",
    links: [],
  },

  {
    slug: "eko-motorwear",
    titel: "EKO Motorwear",
    lijn: "Een redesign van een motorkledingwebshop, met een Webflow-site, een app en een mini-game.",
    categorie: ["Websites", "Apps"],
    jaar: "2025-2026",
    rol: "Design en development",
    context: "Opdracht 2XD voor een bestaand merk uit Kontich",
    tools: ["Webflow", "Webflow CMS", "React Native", "REST API", "GitHub"],
    kleur: "oranje",
    patroon: "strepen",
    cover: "assets/projecten/eko-motorwear.png",
    coverAlt: "Startpagina van de nieuwe EKO Motorwear-site, met een motorrijder op de baan en de slogan 'Rijd verder. Kom veilig thuis.'",
    uitgelicht: true,
    opdracht:
      "EKO Motorwear is een motorkledingmerk uit Kontich. Ik moest hun bestaande webshop herontwerpen en daarna zelf bouwen: eerst een nieuw design, daarna een website in Webflow, een mobiele app op dezelfde gegevens en een kleine game in die app.",
    aanpak: [
      {
        titel: "Redesign vanuit de echte site",
        tekst:
          "Ik ging uit van de bestaande EKO-site en herontwierp home, navigatie, hero, productoverzicht, blogoverzicht, footer en de detailpagina's. Geen lorem ipsum: de inhoud komt van wat EKO echt verkoopt en schrijft.",
      },
      {
        titel: "Webflow met CMS en webshop",
        tekst:
          "De site heeft blogs uit het CMS, met categorieën, filter en detailpagina. De shop heeft producten met categorieën, filters, maatkeuze en een werkend winkelmandje.",
      },
      {
        titel: "Producten en blogs als API",
        tekst:
          "Alle producten en blogs zijn beschikbaar als JSON, met een aparte URL per product en per blog. Zo gebruiken de site en de app dezelfde gegevens.",
      },
      {
        titel: "React Native-app en mini-game",
        tekst:
          "De app toont dezelfde producten en blogs met herbruikbare componenten (ProductCard en BlogCard), navigatie tussen home, productdetail en blogdetail, en zoeken, filteren en sorteren. In de app zit ook een kleine game met score, timer en herstartknop.",
      },
    ],
    beeldenGroot: true,
    beelden: [
      { src: "assets/projecten/eko-app.png", alt: "Drie schermen van de EKO-app: het startscherm met de slogan 'Rijd verder. Kom veilig thuis.', producten in de kijker met een artikel uit de motorblog, en de shop met zoekveld, filters en sorteerknoppen.", bijschrift: "De app: startscherm, producten en blog, en de shop" },
    ],
    links: [
      { label: "Bekijk de Webflow-site", url: "" },
      { label: "Code op GitHub", url: "" },
    ],
  },

  {
    slug: "wat-neem-je-mee",
    titel: "Wat neem je mee",
    lijn: "Een immersive installatie voor het Poldermuseum in Lillo: je wordt bewoner van Wilmarsdonk in 1966 en kiest wat in één koffer past.",
    categorie: ["3D en games", "UX en onderzoek"],
    jaar: "2025-2026",
    rol: "Concept, prototype en test",
    context: "Lab 3: immersive worlds, voor het Poldermuseum in Lillo",
    tools: ["three.js", "WebXR", "Paper prototype"],
    kleur: "mint",
    patroon: "bogen",
    cover: "assets/projecten/wat-neem-je-mee.png",
    video: "assets/projecten/wat-neem-je-mee.mp4",
    videoPoster: "assets/projecten/wat-neem-je-mee-poster.jpg",
    coverAlt: "Startscherm van Wat neem je mee: een donkere kamer uit 1966 met een koffer op tafel en de tekst 'Leg je hand op de koffer'.",
    uitgelicht: true,
    opdracht:
      "Voor het museum in Lillo ontwierp ik een immersive experience. Ze moest passen binnen het museum, zonder extra uitleg bruikbaar zijn en een duidelijk begin en einde hebben.",
    aanpak: [
      {
        titel: "Persona en concept",
        tekst:
          "Ik vertrok vanuit één persona en bedacht een ervaring waarin je bewoner van Wilmarsdonk in 1966 wordt. Je moet kiezen wat er in één koffer past, en wat je dus achterlaat.",
      },
      {
        titel: "Paper prototype en test",
        tekst:
          "Nog voor ik iets digitaal maakte, bouwde ik een paper prototype en testte ik dat met een proefpersoon.",
      },
      {
        titel: "Hi-fi prototype in de browser",
        tekst:
          "Het uitgewerkte prototype draait in de browser, zodat iedereen het meteen kan testen zonder iets te installeren.",
      },
    ],
    links: [
      { label: "Test het prototype", url: "" },
      { label: "Code op GitHub", url: "" },
    ],
  },

  {
    slug: "foodcart",
    titel: "Lemonade foodcart",
    lijn: "Een 3D-project waarin ik een eigen foodcart ontwierp en volledig uitwerkte in Blender, van eerste concept tot finale render.",
    categorie: ["3D en games"],
    jaar: "2025",
    rol: "Concept, 3D-modellering en render",
    context: "Vak 3D",
    tools: ["Blender"],
    kleur: "geel",
    patroon: "strepen",
    cover: "assets/projecten/foodcart-render.jpg",
    video: "assets/projecten/foodcart-rondgang.mp4",
    videoPoster: "assets/projecten/foodcart-rondgang-poster.jpg",
    coverAlt: "Finale render van de lemonade-kar recht van voren in een park: een witte kar met een geel-wit gestreept dak, bakken vol citroenen, een houten wiel, vlaggetjes en lichtjes, een bankje en een krijtbord 'fresh squeezed lemonade'.",
    opdracht:
      "Voor deze opdracht moest ik een eigen foodcart ontwerpen en uitwerken in 3D. Ik begon dus niet vanuit een bestaand model, maar moest zelf nadenken over de vorm, stijl en uitstraling van de cart.\n\nDe uitdaging zat voor mij vooral in het combineren van het technische 3D-werk met de visuele kant. Het model moest kloppen, maar de uiteindelijke render moest ook een duidelijke sfeer en eigen uitstraling hebben.",
    aanpak: [
      {
        titel: "Inspiratie en sfeer",
        tekst: "Ik verzamelde inspiratie en bepaalde welke uitstraling mijn foodcart moest krijgen: een moodboard met lettertype en kleurenpalet.",
      },
      {
        titel: "Modelleren",
        tekst: "Ik modelleerde eerst de vorm, nog zonder materialen: de kar met het dak, de bakken vol citroenen, het wiel en een hangplant.",
      },
      {
        titel: "Materialen en eerste renders",
        tekst: "Daarna gaf ik alles materialen en kleur, en maakte ik eerste renders van de kar en van de toonbank met citruspers, kassa en bekers.",
      },
      {
        titel: "Omgeving en finale render",
        tekst: "Voor de finale versie zette ik de kar in een park, met bomen, een haag, een bankje, vlaggetjes, lichtjes en een krijtbord, en renderde ik alles opnieuw in daglicht.",
      },
    ],
    beelden: [
      { src: "assets/projecten/foodcart-moodboard.jpg", alt: "Moodboard met foto's van lemonadekraampjes, citroenen, geel-wit gestreepte luifels en rietjes, het lettertype Franklin Gothic Demi en een kleurenpalet van olijfgroen, geel, crème, grijsblauw en donkerblauw.", bijschrift: "1. Moodboard: sfeer, lettertype en kleurenpalet" },
      { src: "assets/projecten/foodcart-model.jpg", alt: "Het grijze 3D-model in Blender, nog zonder materialen: de kar met dak, bakken met citroenen, een wiel met spaken en een hangplant.", bijschrift: "2. Het model, nog zonder materialen" },
      { src: "assets/projecten/foodcart.jpg", alt: "Eerste render van de witte lemonade-kar met een geel-wit gestreept dak, bakken vol citroenen, een houten wiel en een hangplant, tegen een donkere achtergrond.", bijschrift: "3. Eerste render met materialen" },
      { src: "assets/projecten/foodcart-toonbank.jpg", alt: "Eerste render van de toonbank met een citruspers, een kassa, een pot rietjes, bekers met deksel, losse citroenen en een snijplank, tegen een donkere achtergrond.", bijschrift: "4. Eerste render van de toonbank" },
      { src: "assets/projecten/foodcart-blender-scene.jpg", alt: "De volledige scène in Blender: de kar op een rond geplaveid plein in een park, met bomen, een haag, een bankje, vlaggetjes, een krijtbord en de camera's.", bijschrift: "5. De scène opgebouwd in Blender" },
      { src: "assets/projecten/foodcart-render-schuin.jpg", alt: "Finale render van de lemonade-kar schuin van voren in een park, met een bankje, een hangplant, een krat citroenen en een krijtbord 'fresh squeezed lemonade'.", bijschrift: "6. Finale render" },
      { src: "assets/projecten/foodcart-toonbank-finaal.jpg", alt: "Finale render van de toonbank in zonlicht, met de gele citruspers, de kassa, rietjes, bekers en een snijplank met een halve citroen.", bijschrift: "7. De toonbank in de finale render" },
      { src: "assets/projecten/foodcart-citroenen.jpg", alt: "Close-up van de houten bakken vol citroenen.", bijschrift: "8. Detail: de citroenen" },
      { src: "assets/projecten/foodcart-bekers.jpg", alt: "Close-up van drie bekers met een zwart deksel en rietje, met daarop een lachende citroen als logo.", bijschrift: "9. Detail: bekers met eigen citroenlogo" },
    ],
    beeldenGroot: true,
  },

  {
    slug: "ba-app",
    titel: "Busleyden Atheneum",
    lijn: "Een nieuwe website voor Busleyden Atheneum, met daarnaast een mobiele school-app die op het Webflow CMS draait.",
    categorie: ["Websites", "Apps"],
    rol: "Design en development",
    tools: ["React Native", "Webflow CMS API", "GitHub"],
    kleur: "geel",
    patroon: "blokken",
    cover: "assets/projecten/busleyden-atheneum.png",
    coverAlt: "Startpagina van de Busleyden Atheneum-site met de kop 'De grootste school van Mechelen' en een foto van lachende leerlingen.",
    uitgelicht: true,
    opdracht:
      "Een React Native-app bouwen die zijn inhoud ophaalt uit een Webflow CMS via een API, voor Busleyden Atheneum.",
    aanpak: [
      {
        titel: "Schermen",
        tekst:
          "De app heeft schermen voor producten, nieuws en campussen, plus een studiekiezer.",
      },
      {
        titel: "Mini-game",
        tekst: "Een klein vang-spel zit als extraatje in de app.",
      },
    ],
    beeldenGroot: true,
    beelden: [
      { src: "assets/projecten/busleyden-app.png", alt: "Drie schermen van de Busleyden Atheneum-app: een productenlijst met zoekveld en filters, een overzicht van de campussen, en het nieuws met een foto van leerlingen en collega's op een podium.", bijschrift: "De app: producten, campussen en nieuws" },
      { src: "assets/projecten/busleyden-campus.jpg", alt: "De pagina van campus Zandpoort: een rode menubalk met het logo van Busleyden Atheneum boven een grote foto van het bakstenen schoolgebouw.", bijschrift: "Campuspagina" },
      { src: "assets/projecten/busleyden-nieuws.jpg", alt: "Een nieuwsartikel met de titel 'BA-collega's leren brandjes blussen' en een foto van collega's die een brandblusoefening doen op de speelplaats.", bijschrift: "Nieuwsartikel" },
    ],
    links: [{ label: "Code op GitHub", url: "" }],
  },

  {
    slug: "student-meals",
    titel: "Student Meals",
    lijn: "Een app waarmee studenten snel en goedkoop koken met wat ze nog in huis hebben.",
    categorie: ["Apps", "UX en onderzoek"],
    jaar: "2024",
    rol: "Redesign, UX/UI en prototype",
    context: "Vak Digital Product",
    tools: ["Figma"],
    kleur: "geel",
    patroon: "strepen",
    cover: "assets/projecten/student-meals.png",
    coverAlt: "Schermen van de Student Meals-app op een donkere achtergrond: inloggen, registreren, het profiel, de virtuele koelkast met groenten, het recept voor een BLT-sandwich, de boodschappenlijst en een homescreen met 'welcome Annabel!'. Overal lichtroze knoppen en illustraties van mensen die koken.",
    prototype: "https://embed.figma.com/proto/38fekrhYRJIwKhWYuTw4Ur/STUDENT-MEALS?node-id=384-1312&starting-point-node-id=384%3A1312&scaling=scale-down&content-scaling=fixed&embed-host=share",
    opdracht:
      "Studenten willen snel en goedkoop koken, maar weten vaak niet wat ze kunnen maken met wat er nog in de koelkast ligt. Daardoor kopen ze te veel en gooien ze eten weg. Student Meals helpt hen tijd en geld te besparen en minder eten te verspillen.",
    aanpak: [
      {
        titel: "Drie ingrediënten, meteen gerechten",
        tekst:
          "Je kiest drie ingrediënten uit je virtuele koelkast en de app stelt gerechten voor. Je favoriete gerechten bewaar je, zodat je ze later snel terugvindt.",
      },
      {
        titel: "Aan de kleur zie je wat je mist",
        tekst:
          "Groen betekent dat je alles in huis hebt, lichtroze dat je één of twee ingrediënten tekort hebt, donkerroze dat je er meer mist. Wat ontbreekt, zet je met één tik op je boodschappenlijst.",
      },
      {
        titel: "Mijn eerste versie herwerkt",
        tekst:
          "In de eerste versie stonden de ingrediënten door elkaar en was er geen homescreen. Ik sorteerde de koelkast en de boodschappenlijst en ontwierp een homescreen als vertrekpunt.",
      },
      {
        titel: "Een nieuwe huisstijl",
        tekst: "Ik gaf de app een nieuwe huisstijl, met andere kleuren, typografie en illustraties.",
      },
    ],
    beelden: [
      { src: "assets/projecten/student-meals-huisstijl.png", alt: "De oude en de nieuwe huisstijl naast elkaar. Oud: een brandsheet met een groen rond logo met een bord, Epilogue en Red Hat Display, en groen, zalmroze en roodbruin. Nieuw: STUDENT MEALS in bruin met een vork en mes in een groene cirkel, een palet van groen, roze, bordeaux en bruin, het lettertype Urbanist en mockups van de app op telefoons.", bijschrift: "Oude en nieuwe huisstijl" },
    ],
    resultaat: "Een klikbaar prototype in Figma, dat je bovenaan deze pagina zelf kunt uitproberen.",
    links: [],
  },
  {
    slug: "kidcash",
    titel: "KidCash",
    lijn: "Een app die kinderen van 10 tot 15 jaar speels leert omgaan met geld.",
    categorie: ["Apps", "UX en onderzoek"],
    jaar: "2025",
    rol: "Redesign, UX/UI en prototype",
    context: "Vak Digital Product",
    tools: ["Figma"],
    kleur: "oranje",
    patroon: "cirkels",
    cover: "assets/projecten/kidcash.png",
    coverAlt: "Het logo van KidCash: een geel vierkant gezichtje met een zonnebril en een brede glimlach, met daarboven 'KidCash by Annabel' op een crèmekleurige achtergrond.",
    prototype: "https://embed.figma.com/proto/vKnSnwf961mZrrpycu53aF/KidCash?node-id=311-1285&starting-point-node-id=311%3A1285&scaling=scale-down&content-scaling=fixed&embed-host=share",
    opdracht:
      "Kinderen gebruiken bijna geen munten of briefjes meer, dus geld is voor hen vaak gewoon een cijfer op een scherm. KidCash leert kinderen van 10 tot 15 jaar op een speelse manier omgaan met geld, met hun ouders als begeleiders.",
    aanpak: [
      {
        titel: "Zakgeld verdienen met klusjes",
        tekst:
          "Kinderen verdienen zakgeld met klusjes, zoals de hond uitlaten of de planten water geven. Zo voelen ze dat geld iets is waar je voor werkt.",
      },
      {
        titel: "Sparen en zien waar je geld naartoe gaat",
        tekst:
          "Ze sparen voor een eigen doel en zien in een duidelijke grafiek waar hun geld naartoe gaat. Ouders kunnen meekijken en hen begeleiden.",
      },
      {
        titel: "Mijn eerste versie herwerkt",
        tekst:
          "Ik bekeek opnieuw of betalen en geld ontvangen niet te moeilijk was voor deze leeftijd, en vernieuwde de schermen voor klusjes en zakgeld.",
      },
      {
        titel: "Een vrolijke stijl",
        tekst:
          "De app kreeg nieuwe illustraties en een vrolijke stijl, met een eigen gezichtje als herkenningspunt. Het lettertype is Manrope, met een palet van geel, oranje, roze, groen en blauw.",
      },
    ],
    beelden: [
      { src: "assets/projecten/kidcash-moodboard.jpg", alt: "Moodboard in geel en zwart: een schatkist vol goud, de definitie van 'Empowerment', 'The future is bright' in handschrift, een tekenfilmspons met geldbriefjes, een gezin dat munten in een spaarvarken stopt, een prinses die blij geldbriefjes vasthoudt, een dollarteken en een klaslokaal in de zon.", bijschrift: "Moodboard" },
      { src: "assets/projecten/kidcash-logo-oud-nieuw.png", alt: "Het oude en het nieuwe logo naast elkaar. Oud: een blauwe lijntekening van een euromunt met printplaatlijnen. Nieuw: een geel vierkant gezichtje met een bruine zonnebril en een brede glimlach.", bijschrift: "Van oud naar nieuw logo" },
      { src: "assets/projecten/kidcash-huisstijl.jpg", alt: "De huisstijl van KidCash: het logo met het gele gezichtje en de zonnebril, het kleurenpalet #FFC000, #FF7E07, #DE3F67, #8AC53E, #369FFF en #FFF9E9, het lettertype Manrope en mockups van de app op telefoons met het homescreen, het profiel en de portemonnee.", bijschrift: "Huisstijl en mockups" },
    ],
    resultaat: "Een klikbaar prototype in Figma, dat je bovenaan deze pagina zelf kunt uitproberen.",
    links: [],
  },
  {
    slug: "annabel-core",
    titel: "Annabel Core",
    lijn: "Een website die voelt als mijn ADHD-brein: druk, kleurrijk en vol zijpaadjes.",
    categorie: ["Websites"],
    jaar: "2026",
    rol: "Concept, content, design en development",
    context: "Persoonlijk project",
    tools: ["HTML", "CSS", "JavaScript", "PHP", "Visual Studio Code", "XAMPP", "Git en GitHub", "Claude Code (AI)", "FileZilla", "InfinityFree"],
    kleur: "geel",
    patroon: "bogen",
    cover: "assets/projecten/annabel-core.jpg",
    coverAlt: "Startpagina van Annabel Core: de titel ANNABEL CORE in dikke gele letters op een foto van een groene berghelling, met drie knoppen: Enter the Meadow, Accept a Side Quest en Visit the Moo Temple. Bovenaan een geel menu met een geschulpte rand, rechtsonder een roze muziekspeler.",
    opdracht:
      "Deze opdracht gaf ik mezelf. Ik wilde een 'me-core' website maken, gewoon voor het plezier, die uitstraalt hoe mijn ADHD-brein werkt. Geen strak cv, maar een plek waar je rondklikt, afgeleid raakt en telkens iets nieuws ontdekt.",
    aanpak: [
      {
        titel: "Concept en sfeer",
        tekst: "Ik bedacht het concept en de sfeer: een wei vol koeien, felle kleuren en droge humor.",
      },
      {
        titel: "Mijn eigen inhoud",
        tekst: "Ik verzamelde de inhoud zelf: mijn eigen teksten, foto's, schetsen en gelezen boeken.",
      },
      {
        titel: "Veel om te ontdekken",
        tekst:
          "De site heeft onder andere een interactieve wei, een koeientempel, een dagboek dat je kunt doorbladeren, een snake-spelletje, een muziekspeler en een boekenkast. In het werkende gastenboek kunnen bezoekers een bericht achterlaten.",
      },
      {
        titel: "Op je gsm en online",
        tekst: "Ik maakte de site geschikt voor gsm en zette hem zelf online.",
      },
      {
        titel: "Samenwerken met AI",
        tekst:
          "Voor de uitwerking werkte ik samen met AI. Ik bepaalde de richting, gaf feedback en stuurde bij tot het echt als mij voelde.",
      },
    ],
    beelden: [
      { src: "assets/projecten/annabel-core-wei.png", alt: "The Meadow: een getekende wei met heuvels, bloemen, een serre, wolken en een zon. Een koe zegt 'Moo. Tap me for wisdom.' Bovenaan staat 'Plant something. Talk to the cow. Tap the sun.'", bijschrift: "De interactieve wei" },
      { src: "assets/projecten/annabel-core-koeientempel.jpg", alt: "Moo Temple: een grote foto van een Schotse hooglander met de titel MOO TEMPLE en de tekst 'Welcome to the sacred grounds of bovine bliss.' Daaronder een wit vlak met zwarte koeienvlekken.", bijschrift: "De koeientempel" },
      { src: "assets/projecten/annabel-core-dagboek.png", alt: "Het dagboek: een rood boekje met de titel 'A Field Guide to Annabel' en 'Please do not tap the glass', met pijlen om te bladeren, op een geel geruit tafelkleed. Onderaan knoppen naar Annabels profielen online.", bijschrift: "Een dagboek om door te bladeren" },
      { src: "assets/projecten/annabel-core-gastenboek.png", alt: "Het gastenboek op een groene achtergrond: een formulier met naam en bericht, de melding 'Moo! Your message is up' en daaronder een eerste bericht.", bijschrift: "Een werkend gastenboek" },
      { src: "assets/projecten/annabel-core-galerij.jpg", alt: "Gallery: foto's van vrienden, feestjes en selfies in polaroidkaders op een lichtblauwe achtergrond, met grappige bijschriften.", bijschrift: "Galerij" },
      { src: "assets/projecten/annabel-core-over-mij.png", alt: "About Me op een roze achtergrond: een polaroid van Annabel naast een 'character sheet' met onder meer Class, Fuel, Colour (Yellow. Obviously.), Companion en Natural enemy.", bijschrift: "Over mij als character sheet" },
      { src: "assets/projecten/annabel-core-schetsboek.jpg", alt: "Sketchbook op een lila ruitjesachtergrond: foto's van schetsen en schilderijen in polaroidkaders, zoals een lieveheersbeestje, een ronde Batman en een vrouw in het blauw.", bijschrift: "Schetsboek" },
    ],
    resultaat: "Een speelse site waarop je mij leert kennen door rond te dwalen. Verdwalen mag, dat is net de bedoeling.",
    links: [{ label: "Bekijk de site", url: "https://annabelcore.great-site.net/" }],
  },
  {
    slug: "project-next",
    titel: "Project NEXT",
    lijn: "Een UX-project en website voor een jeugdorganisatie in Mechelen.",
    categorie: ["Websites", "UX en onderzoek"],
    rol: "UX en webdesign",
    context: "Teamproject",
    tools: ["Framer"],
    prototype: "https://embed.figma.com/proto/EZd8kWamTngPt7jIBkwuJb/PROJECT-NEXT?node-id=742-748&starting-point-node-id=742%3A748&page-id=24%3A3&scaling=scale-down&content-scaling=fixed&embed-host=share",
    prototypeSoort: "website",
    team: [
      { naam: "Amel", url: "https://portfolio-amel-xd.vercel.app/" },
      "Zineb",
      "Louis-Victor",
    ],
    kleur: "oranje",
    patroon: "stippen",
    cover: "assets/projecten/project-next.png",
    coverAlt: "Startpagina van de NEXT-website met de kop 'Leer. Groei. Word jouw beste zelf.' en een foto van jongeren aan een vijver.",
    opdracht:
      "Samen met een team ontwierp ik een website voor een jeugdorganisatie in Mechelen, vanuit de vraag wie de bezoekers zijn en wat ze nodig hebben.",
    aanpak: [
      {
        titel: "Onderzoek",
        tekst: "We maakten personas en user stories om het ontwerp op echte gebruikers te baseren.",
      },
      {
        titel: "Website in Framer",
        tekst: "De site is gebouwd in Framer en werd voorgesteld tijdens een jurypitch.",
      },
    ],
  },

  {
    slug: "licht-en-liefde",
    titel: "Licht en Liefde redesign",
    lijn: "Een redesign van de website van Blindenzorg Licht en Liefde, met toegankelijkheid als vertrekpunt.",
    categorie: ["Websites", "UX en onderzoek"],
    rol: "UX en webdesign",
    context: "Teamproject",
    tools: [],
    presentatie: "https://embed.figma.com/deck/DXiVSO1CzE3l2GTvUScqW9?embed-host=share",
    team: [
      "Mauro",
      { naam: "Jasmine", url: "https://portfolio-amel-xd.vercel.app/next.html" },
    ],
    kleur: "mint",
    patroon: "blokken",
    cover: "assets/projecten/licht-en-liefde.png",
    coverAlt: "Startpagina van het redesign van Licht en Liefde, met een welkomstbanner en drie grote knoppen: Ik heb hulp nodig, Vrijwilliger worden en Doneer.",
    uitgelicht: true,
    opdracht:
      "Blindenzorg Licht en Liefde wilde een website die ook echt bruikbaar is voor mensen met een visuele beperking. Wij herontwierpen die met toegankelijkheid als vertrekpunt.",
    beeldenGroot: true,
    beelden: [
      { src: "assets/projecten/licht-en-liefde-activiteiten.png", alt: "De pagina Activiteiten: een donkerblauwe banner met het bloemlogo, vier knoppen voor workshops, community events, opleidingen en agenda, en daaronder kaarten met workshops.", bijschrift: "De pagina Activiteiten" },
      { src: "assets/projecten/licht-en-liefde-contact.png", alt: "De pagina Contact: een donkerblauwe banner met daaronder een overzicht van de Vlaamsoogpunten per regio, met adres, telefoon en e-mail.", bijschrift: "De pagina Contact" },
      { src: "assets/projecten/licht-en-liefde-footer.png", alt: "De onderkant van de site: knoppen naar sociale media en een donkerblauwe footer met links en drie gele knoppen: Onze locaties, Word vrijwilliger en Doneer.", bijschrift: "Sociale media en footer" },
      { src: "assets/projecten/licht-en-liefde-kleuren.png", alt: "Pagina uit de brand guide over de brandkleuren: donkerblauw, geel, turquoise, oranje en roze, met de regels voor voldoende contrast volgens de WCAG.", bijschrift: "Brandkleuren uit de brand guide" },
      { src: "assets/projecten/licht-en-liefde-campagne.jpg", alt: "Campagnebeeld Vier talent: links de tekst 'een vierzintuiglijke wereld vol talent' op donkerblauw, rechts een lachende jongeman met krullen en een bril voor een gele vorm.", bijschrift: "Campagnebeeld 'Vier talent'" },
    ],
    links: [],
  },

  /* ----- CONCEPT: dit project staat nog niet op de site (verborgen: true) -----
     Vul de velden aan en zet verborgen op false om je D3-project te tonen. */
  {
    verborgen: true,
    slug: "d3-visualisatie",
    titel: "D3 data-visualisatie",
    lijn: "Vul hier in wat je visualiseerde en waarom.",
    categorie: ["Data"],
    jaar: "",
    rol: "Design en development",
    context: "",
    tools: ["D3.js", "JavaScript"],
    kleur: "blauw",
    patroon: "stippen",
    opdracht: "Welke data had je? Welke vraag wilde je beantwoorden?",
    aanpak: [
      { titel: "Data", tekst: "Waar komt de data vandaan en wat heb je ermee gedaan?" },
      { titel: "Visualisatie", tekst: "Welke keuzes maakte je en waarom?" },
    ],
    links: [{ label: "Bekijk de visualisatie", url: "" }],
  },
];
