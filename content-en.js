/* ============================================================================
   CONTENT-EN.JS  —  DE ENGELSE VERTALING VAN CONTENT.JS
   Hier staan alleen teksten. Afbeeldingen, links, tools en de volgorde komen
   uit content.js: die hoef je hier dus nooit te herhalen.

   Regels:
   - Projecten worden gekoppeld via hun slug ("club-coco", "kidcash", ...).
   - Lijsten met { } (aanpak, beelden, links) volgen dezelfde volgorde als in
     content.js: het 1e beeld hier hoort bij het 1e beeld daar.
   - Ontbreekt een tekst of een heel project? Dan toont de Engelse site
     gewoon de Nederlandse tekst. Niets gaat stuk.
   - Nieuw project in content.js? Voeg hier een blok toe met dezelfde slug.
   ============================================================================ */

window.SITE_EN = {
  kop: "Digital designer &\ncreative developer",
  intro:
    "I'm Annabel, an Digital Experience Design student at Thomas More in Mechelen, Belgium. I work in Figma and Webflow, but I also write the code myself: from websites and apps to 3D worlds and data visualisations.",
  rollen: ["Digital Experience Design student", "Design + code"],
  beschrijving:
    "Portfolio of Annabel, Digital Experience Design student in Mechelen. Websites, apps, Unity and 3D, data visualisation and more.",

  wrapped: {
    rijen: [
      { label: "Top duo", tekst: "Design and code. I refuse to choose." },
      { label: "Top achievement", tekst: "DNS records. I won." },
      { label: "Colour of the year", tekst: "Yellow. Again." },
      { label: "On repeat", tekst: "“Why isn't this working?”" },
      { label: "Longest relationship", tekst: "Me and my 86 open tabs" },
      { label: "Plot twist", tekst: "One Capital letter that took my analytics down for three days", nadruk: "C" },
      { label: "Most loyal audience", tekst: "My mum, on all my test emails" },
      { label: "Season finale", tekst: "My portfolio, live on my own domain" },
    ],
    slot: "Hello 2027, please be kind!",
  },
  over: {
    fotoAlt: "Annabel laughing outside in the sun",
    tekst: [
      "I'm Annabel, an Digital Experience Design student at Thomas More in Mechelen. I love projects where design and technology meet: coming up with an idea, drawing it out in Figma and then actually making it work.",
      "I started out in code and have been moving more and more towards design. That means I can build what I design myself, in Webflow, Framer, React Native or just with code.",
      "What I enjoy most is making things for real people: a museum visitor who doesn't know what's coming, a school that wants to reach its students, or someone with a visual impairment who simply wants to use a website. That's why I like to start with the user and test as early as possible.",
    ],
    persoon: {
      titel: "The person behind it all",
      intro:
        "Outside of school, I'm mostly busy bringing people together. Two things take up a lot of my time: Retabo and the Activak camps. Every week, they show me that a good idea only works once it's organised.",
      blokken: [
        {
          titel: "President of Retabo",
          tekst: [
            "Retabo is a student society in Mechelen. I'm its president (Praeses), and I'm the first female president of Retabo to be elected for two years.",
            "As president of the student society Retabo, I'm responsible for the overall leadership of the society. I make sure the board works well together and that everyone knows what's expected of them. I also handle the administration and finances: I keep an eye on the budget, track spending and income, and make sure everything runs correctly and transparently.",
            "I also coordinate our events, from the first idea to the execution. That means planning, dividing tasks, keeping in touch with suppliers and partners, and adjusting when something goes wrong. On top of that, I manage our social media, so members and anyone interested always know what's happening at Retabo. In short: I'm the society's point of contact and I make sure Retabo runs smoothly, both behind the scenes and during our activities.",
          ],
          fotoAlt: "Annabel, third from the left wearing Retabo's yellow and black sash, with three other students wearing their society sashes in front of the De Ham campus in Mechelen.",
        },
        {
          titel: "Head counsellor at Activak",
          tekst: [
            "During the holidays, I'm head counsellor at Activak. I come up with activities and games for the children, lead the team of counsellors and help plan the camps.",
            "Even when there are no camps, I'm still involved. I'm part of the working group for the counsellors: throughout the year we organise activities for the counsellors themselves, so the team stays a team outside the camps too.",
          ],
          fotoAlt: "Annabel waving and laughing from a ride in a theme park, next to a child whose face is hidden behind a heart.",
        },
      ],
    },
    vaardigheden: [
      { groep: "Design", items: ["Figma", "Framer", "Webflow", "Canva", "Adobe Creative Cloud", "Illustrator", "Photoshop"] },
      { groep: "UX", items: ["UX research", "Personas and user stories", "Prototype testing", "Accessible design"] },
      { groep: "Code" },
      { groep: "3D and games", items: ["Unity", "Blender"] },
      { groep: "Tools" },
      { groep: "Soft skills", items: ["Leadership", "Organising and planning", "Communication", "Teamwork", "Creative problem solving"] },
    ],
  },
};

window.PROJECTS_EN = {
  "club-coco": {
    lijn: "A website for Club Coco, a new café in Kapellen serving specialty coffee, breakfast and lunch.",
    rol: "Design, development and client contact",
    context: "For a friend's new café in Kapellen",
    coverAlt: "Home page of the Club Coco site: the lilac logo on a burgundy background, with the heading 'Specialty coffee, ontbijt en lunch' and the buttons 'Kom langs' and 'Bekijk de kaart'. On the right, a photo of the burgundy wall with the logo on it.",
    opdracht:
      "Club Coco is a new café in Kapellen, run by a friend of mine, serving specialty coffee, breakfast and lunch. The website needs to show what they do and make people want to drop by. I did everything myself: in meetings with her I gathered what she wanted, then I designed and built the site.",
    aanpak: [
      {
        titel: "The feel of the café",
        tekst: "The site takes on Club Coco's colours and logo: lilac, burgundy and a checkered band that echoes the tiles in the café.",
      },
      {
        titel: "The menu on the site",
        tekst: "The full menu is on the site, with prices per category and a heart next to the house favourites.",
      },
      {
        titel: "On your phone too",
        tekst: "On mobile, the photos above the menu become a row you can swipe through, so the menu itself appears quickly.",
      },
    ],
    beelden: [
      { alt: "Club Coco's story on desktop: on the left a photo of the café with steel tables and wooden chairs, on the right the heading 'Welkom bij de club' with text and labels such as Specialty coffee, Breakfast and Lunch.", bijschrift: "Our story" },
      { alt: "The menu on desktop: a drawn crocodile next to the heading 'De kaart', with three photos of breakfast, coffee and homemade buns.", bijschrift: "The menu" },
      { alt: "The full menu on desktop in three columns: coffee, tea, soft drinks, homemade iced tea and lemonades, cava and wine, with prices and a heart next to the favourites.", bijschrift: "The full menu with prices" },
      { alt: "The photo page on desktop: a grid of photos of the counter with the logo, the window with sheepskins and the menu on a steel table.", bijschrift: "A look inside" },
      { alt: "The home page on a smartphone, with the logo and the buttons 'Kom langs' and 'Bekijk de kaart'.", bijschrift: "Home page on mobile" },
      { alt: "The menu on a smartphone: a row of photos to swipe through, with the coffees and their prices below.", bijschrift: "The menu on mobile" },
      { alt: "The photos on a smartphone: one large photo of the counter with two smaller photos side by side below it.", bijschrift: "Photos on mobile" },
    ],
    links: [{ label: "Visit the site" }],
  },

  ikigai: {
    lijn: "Logo and branding for IKIGAI, a new Japanese-inspired sportswear brand.",
    categorie: ["Branding"],
    rol: "Logo design",
    context: "For an entrepreneur starting a sportswear brand",
    coverAlt: "The IKIGAI logo: a half sun on a horizon line above the word IKIGAI, with Est. 2026 below it, in off-white on a burgundy background.",
    opdracht:
      "Someone starting a Japanese-inspired sportswear brand asked me to design a logo. The name IKIGAI (生き甲斐) means: a reason to get up in the morning.",
    aanpak: [
      {
        titel: "The character as a brand mark",
        tekst: "In several versions the Japanese character takes centre stage: 生 in a square, a circle or a broken ring, or the full name 生き甲斐 as a stamp.",
      },
      {
        titel: "Japanese script and type choice",
        tekst: "In other versions I test how far the script can go: set vertically, with 生き甲斐 or イキガイ in the lead role, from a fine serif to a heavy, sporty typeface.",
      },
      {
        titel: "A symbol of its own",
        tekst: "Two versions don't start from the script: a rising sun above a horizon, which ties in with the meaning of the name, and a standalone i that also works as an app icon.",
      },
      {
        titel: "A branding sheet per direction",
        tekst: "For each direction I made a branding sheet with the primary logo, a negative version, an icon, the colours and the typography. Each sheet also shows an application on clothing, such as a neck label, a chest print or an embroidered sleeve.",
      },
    ],
    beelden: [
      { alt: "Branding sheet Rising sun: a half sun on a horizon line above IKIGAI, a negative version, icon, colours, typography and neck label.", bijschrift: "Sheet 04: Rising sun, the strongest direction" },
      { alt: "Branding sheet Serif + hanko: IKIGAI in Cormorant Garamond with 生 in a burgundy square, a negative version, icon, colours, typography and neck label.", bijschrift: "Sheet 01: Serif + hanko" },
      { alt: "Branding sheet Enso: the character 生 in an open ring above IKIGAI in Jost Light, a negative version, icon, colours, typography and neck label.", bijschrift: "Sheet 02: Enso" },
      { alt: "Branding sheet Vertical label: IKIGAI letter by letter in a navy block, a negative version with 生き甲斐, icon, colours, typography and side label.", bijschrift: "Sheet 03: Vertical label" },
      { alt: "Branding sheet i monogram: a standalone i next to IKIGAI in Jost, a negative version with the slogan Move with purpose, app icon, colours, typography and embroidered sleeve.", bijschrift: "Sheet 05: i monogram" },
      { alt: "Branding sheet Mincho: 生き甲斐 large above IKIGAI in Zen Old Mincho, a negative version, icon, colours, typography and neck label.", bijschrift: "Sheet 07: Mincho" },
      { alt: "Branding sheet Brush: 生 in brush style in a burgundy circle next to IKIGAI in Yuji Syuku, a negative version, icon, colours, typography and back print.", bijschrift: "Sheet 08: Brush" },
      { alt: "Branding sheet Sport gothic: IKIGAI in the heavy Dela Gothic One with イキガイ, a negative version, icon, colours, typography and a label on the trouser leg.", bijschrift: "Sheet 09: Sport gothic" },
      { alt: "Branding sheet Katakana: イキガイ in bold next to a thin IKIGAI with Sportswear, a negative version, icon, colours, typography and neck label.", bijschrift: "Sheet 10: Katakana" },
      { alt: "Branding sheet Round hanko: 生き甲斐 as a stamp in a circle next to IKIGAI in Zen Antique, a negative version, icon, colours, typography and chest print.", bijschrift: "Sheet 11: Round hanko" },
    ],
    resultaat:
      "Of all the directions, the client and I liked sheet 04, the rising sun, best. The sun refers to the meaning of the name: a reason to get up in the morning.",
  },

  "eko-motorwear": {
    lijn: "A redesign of a motorcycle clothing web shop, with a Webflow site, an app and a mini game.",
    categorie: ["Websites", "Apps"],
    rol: "Design and development",
    context: "2XD assignment for an existing brand from Kontich",
    coverAlt: "Home page of the new EKO Motorwear site, with a motorcyclist on the road and the slogan 'Rijd verder. Kom veilig thuis.'",
    opdracht:
      "EKO Motorwear is a motorcycle clothing brand from Kontich. I had to redesign their existing web shop and then build it myself: first a new design, then a website in Webflow, a mobile app using the same data and a small game inside that app.",
    aanpak: [
      {
        titel: "A redesign based on the real site",
        tekst: "I started from the existing EKO site and redesigned the home page, navigation, hero, product overview, blog overview, footer and detail pages. No lorem ipsum: the content comes from what EKO actually sells and writes.",
      },
      {
        titel: "Webflow with CMS and web shop",
        tekst: "The site has blog posts from the CMS, with categories, a filter and a detail page. The shop has products with categories, filters, size selection and a working shopping cart.",
      },
      {
        titel: "Products and blogs as an API",
        tekst: "All products and blog posts are available as JSON, with a separate URL for each product and each post. That way the site and the app use the same data.",
      },
      {
        titel: "React Native app and mini game",
        tekst: "The app shows the same products and blog posts with reusable components (ProductCard and BlogCard), navigation between home, product detail and blog detail, and searching, filtering and sorting. The app also contains a small game with a score, a timer and a restart button.",
      },
    ],
    beelden: [
      { alt: "Three screens of the EKO app: the start screen with the slogan 'Rijd verder. Kom veilig thuis.', featured products with an article from the motorcycle blog, and the shop with a search field, filters and sort buttons.", bijschrift: "The app: start screen, products and blog, and the shop" },
    ],
    links: [{ label: "Visit the Webflow site" }, { label: "Code on GitHub" }],
  },

  "wat-neem-je-mee": {
    titel: "What will you take?",
    lijn: "An immersive installation for the Polder Museum in Lillo: you become a resident of Wilmarsdonk in 1966 and choose what fits in a single suitcase.",
    categorie: ["3D and games", "UX and research"],
    rol: "Concept, prototype and testing",
    context: "Lab 3: immersive worlds, for the Polder Museum in Lillo",
    tools: ["three.js", "WebXR", "Paper prototype"],
    coverAlt: "Start screen of Wat neem je mee: a dark room from 1966 with a suitcase on the table and the text 'Leg je hand op de koffer' (Put your hand on the suitcase).",
    opdracht:
      "For the museum in Lillo, I designed an immersive experience. It had to fit within the museum, be usable without extra explanation and have a clear beginning and end.",
    aanpak: [
      {
        titel: "Persona and concept",
        tekst: "I started from a single persona and came up with an experience in which you become a resident of Wilmarsdonk in 1966. You have to choose what fits in one suitcase, and so what you leave behind.",
      },
      {
        titel: "Paper prototype and test",
        tekst: "Before making anything digital, I built a paper prototype and tested it with a participant.",
      },
      {
        titel: "Hi-fi prototype in the browser",
        tekst: "The finished prototype runs in the browser, so anyone can test it right away without installing anything.",
      },
    ],
    links: [{ label: "Try the prototype" }, { label: "Code on GitHub" }],
  },

  foodcart: {
    categorie: ["3D and games"],
    lijn: "A 3D project in which I designed my own food cart and fully developed it in Blender, from first concept to final render.",
    rol: "Concept, 3D modelling and rendering",
    context: "3D course",
    coverAlt: "Final render of the lemonade cart from the front in a park: a white cart with a yellow and white striped roof, crates full of lemons, a wooden wheel, bunting and string lights, a bench and a 'fresh squeezed lemonade' chalkboard.",
    opdracht:
      "For this assignment I had to design my own food cart and develop it in 3D. So I didn't start from an existing model: I had to think about the shape, style and look of the cart myself.\n\nFor me, the challenge was mainly in combining the technical 3D work with the visual side. The model had to be right, but the final render also needed a clear atmosphere and a look of its own.",
    aanpak: [
      { titel: "Inspiration and mood", tekst: "I gathered inspiration and decided what look my food cart should have: a moodboard with a typeface and colour palette." },
      { titel: "Modelling", tekst: "First I modelled the shape, still without materials: the cart with its roof, the crates full of lemons, the wheel and a hanging plant." },
      { titel: "Materials and first renders", tekst: "Then I gave everything materials and colour, and made first renders of the cart and of the counter with the citrus press, cash register and cups." },
      { titel: "Setting and final render", tekst: "For the final version I placed the cart in a park, with trees, a hedge, a bench, bunting, string lights and a chalkboard, and rendered everything again in daylight." },
    ],
    beelden: [
      { alt: "Moodboard with photos of lemonade stands, lemons, yellow and white striped awnings and straws, the Franklin Gothic Demi typeface and a colour palette of olive green, yellow, cream, grey-blue and dark blue.", bijschrift: "1. Moodboard: mood, typeface and colour palette" },
      { alt: "The grey 3D model in Blender, still without materials: the cart with its roof, crates of lemons, a spoked wheel and a hanging plant.", bijschrift: "2. The model, still without materials" },
      { alt: "First render of the white lemonade cart with a yellow and white striped roof, crates full of lemons, a wooden wheel and a hanging plant, against a dark background.", bijschrift: "3. First render with materials" },
      { alt: "First render of the counter with a citrus press, a cash register, a jar of straws, cups with lids, loose lemons and a chopping board, against a dark background.", bijschrift: "4. First render of the counter" },
      { alt: "The full scene in Blender: the cart on a round paved square in a park, with trees, a hedge, a bench, bunting, a chalkboard and the cameras.", bijschrift: "5. The scene built in Blender" },
      { alt: "Final render of the lemonade cart at an angle in a park, with a bench, a hanging plant, a crate of lemons and a 'fresh squeezed lemonade' chalkboard.", bijschrift: "6. Final render" },
      { alt: "Final render of the counter in sunlight, with the yellow citrus press, the cash register, straws, cups and a chopping board with half a lemon.", bijschrift: "7. The counter in the final render" },
      { alt: "Close-up of the wooden crates full of lemons.", bijschrift: "8. Detail: the lemons" },
      { alt: "Close-up of three cups with a black lid and straw, with a smiling lemon as their logo.", bijschrift: "9. Detail: cups with their own lemon logo" },
    ],
  },


  "ba-app": {
    lijn: "A new website for Busleyden Atheneum, along with a mobile school app that runs on the Webflow CMS.",
    categorie: ["Websites", "Apps"],
    rol: "Design and development",
    coverAlt: "Home page of the Busleyden Atheneum site with the heading 'De grootste school van Mechelen' (The biggest school in Mechelen) and a photo of laughing students.",
    opdracht: "Building a React Native app that fetches its content from a Webflow CMS through an API, for Busleyden Atheneum.",
    aanpak: [
      {
        titel: "Screens",
        tekst: "The app has screens for products, news and campuses, plus a study programme finder.",
      },
      {
        titel: "Mini game",
        tekst: "A small catching game is included in the app as a bonus.",
      },
    ],
    beelden: [
      { alt: "Three screens of the Busleyden Atheneum app: a product list with a search field and filters, an overview of the campuses, and the news with a photo of students and staff on a stage.", bijschrift: "The app: products, campuses and news" },
      { alt: "The Zandpoort campus page: a red menu bar with the Busleyden Atheneum logo above a large photo of the brick school building.", bijschrift: "Campus page" },
      { alt: "A news article titled 'BA-collega's leren brandjes blussen' (BA staff learn to put out fires) with a photo of staff doing a fire extinguisher drill in the playground.", bijschrift: "News article" },
    ],
    links: [{ label: "Code on GitHub" }],
  },

  "student-meals": {
    lijn: "An app that helps students cook quickly and cheaply with what they already have at home.",
    categorie: ["Apps", "UX and research"],
    rol: "Redesign, UX/UI and prototype",
    context: "Digital Product course",
    coverAlt: "Screens of the Student Meals app on a dark background: sign in, sign up, the profile, the virtual fridge with vegetables, the recipe for a BLT sandwich, the shopping list and a home screen saying 'welcome Annabel!'. Light pink buttons and illustrations of people cooking throughout.",
    opdracht:
      "Students want to cook quickly and cheaply, but often don't know what they can make with what's left in the fridge. As a result, they buy too much and throw food away. Student Meals helps them save time and money and waste less food.",
    aanpak: [
      {
        titel: "Three ingredients, instant recipes",
        tekst: "You pick three ingredients from your virtual fridge and the app suggests recipes. You can save your favourite recipes so you can find them again quickly.",
      },
      {
        titel: "The colour shows what you're missing",
        tekst: "Green means you have everything at home, light pink means you're one or two ingredients short, dark pink means you're missing more. Whatever's missing goes on your shopping list with one tap.",
      },
      {
        titel: "Reworking my first version",
        tekst: "In the first version the ingredients were jumbled together and there was no home screen. I sorted the fridge and the shopping list and designed a home screen as a starting point.",
      },
      {
        titel: "A new visual identity",
        tekst: "I gave the app a new visual identity, with different colours, typography and illustrations.",
      },
    ],
    beelden: [
      { alt: "The old and new visual identity side by side. Old: a brand sheet with a round green logo with a plate, Epilogue and Red Hat Display, and green, salmon pink and reddish brown. New: STUDENT MEALS in brown with a fork and knife in a green circle, a palette of green, pink, burgundy and brown, the Urbanist typeface and mockups of the app on phones.", bijschrift: "Old and new visual identity" },
    ],
    resultaat: "A clickable prototype in Figma, which you can try out yourself at the top of this page.",
  },

  kidcash: {
    lijn: "An app that teaches children aged 10 to 15 to handle money in a playful way.",
    categorie: ["Apps", "UX and research"],
    rol: "Redesign, UX/UI and prototype",
    context: "Digital Product course",
    coverAlt: "The KidCash logo: a yellow square face with sunglasses and a wide smile, with 'KidCash by Annabel' above it on a cream background.",
    opdracht:
      "Children hardly use coins or notes anymore, so to them money is often just a number on a screen. KidCash teaches children aged 10 to 15 to handle money in a playful way, with their parents as guides.",
    aanpak: [
      {
        titel: "Earning pocket money with chores",
        tekst: "Children earn pocket money by doing chores, like walking the dog or watering the plants. That way they feel that money is something you work for.",
      },
      {
        titel: "Saving and seeing where your money goes",
        tekst: "They save up for a goal of their own and see in a clear chart where their money goes. Parents can follow along and guide them.",
      },
      {
        titel: "Reworking my first version",
        tekst: "I took another look at whether paying and receiving money wasn't too difficult for this age group, and redesigned the screens for chores and pocket money.",
      },
      {
        titel: "A cheerful style",
        tekst: "The app got new illustrations and a cheerful style, with a face of its own as a recognisable mascot. The typeface is Manrope, with a palette of yellow, orange, pink, green and blue.",
      },
    ],
    beelden: [
      { alt: "Moodboard in yellow and black: a treasure chest full of gold, the definition of 'Empowerment', 'The future is bright' in handwriting, a cartoon sponge holding banknotes, a family putting coins in a piggy bank, a princess happily holding banknotes, a dollar sign and a sunny classroom.", bijschrift: "Moodboard" },
      { alt: "The old and new logo side by side. Old: a blue line drawing of a euro coin with circuit board lines. New: a yellow square face with brown sunglasses and a wide smile.", bijschrift: "From old to new logo" },
      { alt: "The KidCash visual identity: the logo with the yellow face and sunglasses, the colour palette #FFC000, #FF7E07, #DE3F67, #8AC53E, #369FFF and #FFF9E9, the Manrope typeface and mockups of the app on phones showing the home screen, the profile and the wallet.", bijschrift: "Visual identity and mockups" },
    ],
    resultaat: "A clickable prototype in Figma, which you can try out yourself at the top of this page.",
  },

  "annabel-core": {
    lijn: "A website that feels like my ADHD brain: busy, colourful and full of side paths.",
    rol: "Concept, content, design and development",
    context: "Personal project",
    tools: ["HTML", "CSS", "JavaScript", "PHP", "Visual Studio Code", "XAMPP", "Git and GitHub", "Claude Code (AI)", "FileZilla", "InfinityFree"],
    coverAlt: "Home page of Annabel Core: the title ANNABEL CORE in chunky yellow letters on a photo of a green mountain slope, with three buttons: Enter the Meadow, Accept a Side Quest and Visit the Moo Temple. At the top a yellow menu with a scalloped edge, bottom right a pink music player.",
    opdracht:
      "I gave myself this assignment. I wanted to make a 'me-core' website, just for fun, that shows how my ADHD brain works. Not a sleek CV, but a place where you click around, get distracted and keep discovering something new.",
    aanpak: [
      {
        titel: "Concept and mood",
        tekst: "I came up with the concept and the mood: a meadow full of cows, bright colours and dry humour.",
      },
      {
        titel: "My own content",
        tekst: "I gathered all the content myself: my own writing, photos, sketches and books I've read.",
      },
      {
        titel: "Lots to discover",
        tekst: "The site has, among other things, an interactive meadow, a cow temple, a journal you can flip through, a snake game, a music player and a bookshelf. In the working guestbook, visitors can leave a message.",
      },
      {
        titel: "On your phone and online",
        tekst: "I made the site work on phones and put it online myself.",
      },
      {
        titel: "Working with AI",
        tekst: "For the build, I worked together with AI. I set the direction, gave feedback and kept adjusting until it really felt like me.",
      },
    ],
    beelden: [
      { alt: "The Meadow: a drawn meadow with hills, flowers, a greenhouse, clouds and a sun. A cow says 'Moo. Tap me for wisdom.' At the top it says 'Plant something. Talk to the cow. Tap the sun.'", bijschrift: "The interactive meadow" },
      { alt: "Moo Temple: a large photo of a Highland cow with the title MOO TEMPLE and the text 'Welcome to the sacred grounds of bovine bliss.' Below it, a white area with black cow spots.", bijschrift: "The cow temple" },
      { alt: "The journal: a red booklet titled 'A Field Guide to Annabel' with 'Please do not tap the glass', with arrows to flip through, on a yellow gingham tablecloth. At the bottom, buttons to Annabel's profiles online.", bijschrift: "A journal to flip through" },
      { alt: "The guestbook on a green background: a form with name and message, the notification 'Moo! Your message is up' and a first message below it.", bijschrift: "A working guestbook" },
      { alt: "Gallery: photos of friends, parties and selfies in polaroid frames on a light blue background, with funny captions.", bijschrift: "Gallery" },
      { alt: "About Me on a pink background: a polaroid of Annabel next to a 'character sheet' with, among other things, Class, Fuel, Colour (Yellow. Obviously.), Companion and Natural enemy.", bijschrift: "About me as a character sheet" },
      { alt: "Sketchbook on a lilac grid background: photos of sketches and paintings in polaroid frames, such as a ladybird, a round Batman and a woman in blue.", bijschrift: "Sketchbook" },
    ],
    resultaat: "A playful site where you get to know me by wandering around. Getting lost is allowed: that's the whole point.",
    links: [{ label: "Visit the site" }],
  },

  "project-next": {
    lijn: "A UX project and website for a youth organisation in Mechelen.",
    categorie: ["Websites", "UX and research"],
    rol: "UX and web design",
    context: "Team project",
    coverAlt: "Home page of the NEXT website with the heading 'Leer. Groei. Word jouw beste zelf.' (Learn. Grow. Become your best self.) and a photo of young people by a pond.",
    opdracht:
      "Together with a team, I designed a website for a youth organisation in Mechelen, starting from the question of who the visitors are and what they need.",
    aanpak: [
      {
        titel: "Research",
        tekst: "We created personas and user stories to base the design on real users.",
      },
      {
        titel: "Website in Framer",
        tekst: "The site was built in Framer and presented during a pitch to a jury.",
      },
    ],
  },

  "licht-en-liefde": {
    titel: "Licht en Liefde redesign",
    lijn: "A redesign of the website of Blindenzorg Licht en Liefde, a Flemish organisation for people with a visual impairment, with accessibility as the starting point.",
    categorie: ["Websites", "UX and research"],
    rol: "UX and web design",
    context: "Team project",
    coverAlt: "Home page of the Licht en Liefde redesign, with a welcome banner and three large buttons: I need help, Become a volunteer and Donate.",
    opdracht:
      "Blindenzorg Licht en Liefde wanted a website that is genuinely usable for people with a visual impairment. We redesigned it with accessibility as the starting point.",
    beelden: [
      { alt: "The Activities page: a dark blue banner with the flower logo, four buttons for workshops, community events, training and calendar, and cards with workshops below.", bijschrift: "The Activities page" },
      { alt: "The Contact page: a dark blue banner with an overview of the regional service points below it, with address, phone and email.", bijschrift: "The Contact page" },
      { alt: "The bottom of the site: buttons to social media and a dark blue footer with links and three yellow buttons: Our locations, Become a volunteer and Donate.", bijschrift: "Social media and footer" },
      { alt: "Page from the brand guide about the brand colours: dark blue, yellow, turquoise, orange and pink, with the rules for sufficient contrast according to WCAG.", bijschrift: "Brand colours from the brand guide" },
      { alt: "Campaign image Vier talent: on the left the text 'een vierzintuiglijke wereld vol talent' (a four-sense world full of talent) on dark blue, on the right a laughing young man with curly hair and glasses in front of a yellow shape.", bijschrift: "Campaign image 'Vier talent'" },
    ],
  },
};
