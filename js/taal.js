/* ==========================================================================
   TAAL.JS  —  Nederlands of Engels
   1. Kiest de taal: ?lang=en of ?lang=nl in de link, anders de eerdere keuze
      van de bezoeker, anders de taal van de browser (Nederlands → nl,
      al de rest → en).
   2. Legt in het Engels de teksten uit content-en.js over content.js.
   3. Vertaalt vaste teksten in de HTML (elementen met data-t).
   4. Geeft window.T("sleutel") aan app.js, cookies.js en nieuwsbrief.js.

   Een vaste tekst aanpassen of toevoegen? Dat doe je in WOORDEN hieronder.
   ========================================================================== */

(function () {
  "use strict";

  const TALEN = ["nl", "en"];
  const SLEUTEL = "taal";

  function bewaar(taal) {
    try {
      localStorage.setItem(SLEUTEL, taal);
    } catch (e) {
      /* geblokkeerd: dan geldt de keuze alleen voor deze pagina */
    }
  }

  function kiesTaal() {
    const uitLink = new URLSearchParams(location.search).get("lang");
    if (TALEN.includes(uitLink)) {
      bewaar(uitLink);
      return uitLink;
    }
    try {
      const bewaard = localStorage.getItem(SLEUTEL);
      if (TALEN.includes(bewaard)) return bewaard;
    } catch (e) {
      /* geen toegang tot localStorage */
    }
    const browser = (navigator.languages && navigator.languages[0]) || navigator.language || "nl";
    return /^nl\b/i.test(browser) ? "nl" : "en";
  }

  const TAAL = kiesTaal();
  document.documentElement.lang = TAAL;

  /* ---------- Vaste teksten ---------- */

  const WOORDEN = {
    nl: {
      // kop en voet
      "skip": "Naar de inhoud",
      "menu.label": "Hoofdmenu",
      "menu.projecten": "Projecten",
      "menu.over": "Over mij",
      "menu.contact": "Contact",
      "logo.label": (naam) => `${naam}, naar de startpagina`,
      "taal.ander": "EN",
      "taal.label": "Read this site in English",
      "voet.kop": "Zin om samen iets te maken?",
      "voet.cookies": "Cookievoorkeuren",
      "voet.nieuwsbrief": "Nieuwsbrief",
      "cv": "CV",
      "cv.downloaden": "CV downloaden",

      // paginatitels
      "titel.over": "Over mij | Annabel",
      "titel.projecten": "Projecten | Annabel",
      "titel.contact": "Contact | Annabel",

      // startpagina
      "home.cta": "Ontdek mijn werk",
      "home.foto": "Annabel lachend buiten in de zon",
      "home.overline": "Geselecteerd werk, 2025–2026",
      "home.projecten": "Projecten",
      "home.alle": "Alle projecten",
      "home.over": "Over mij",
      "home.meer": "Meer over mij",

      // projecten
      "projecten.kop": "Projecten",
      "projecten.filter": "Filter op soort project",
      "projecten.klein": "Kleiner werk",
      "filter.alles": "Alles",
      "teller": (n, cat) => `${n} ${n === 1 ? "project" : "projecten"}${cat ? ` in ${cat}` : ""}`,

      // één project
      "terug": "Alle projecten",
      "volgende": "Volgend project",
      "nietgevonden.titel": "Project niet gevonden",
      "nietgevonden.kop": "Dit project bestaat niet (meer)",
      "nietgevonden.link": "Bekijk alle projecten",
      "meta.rol": "Rol",
      "meta.context": "Context",
      "meta.jaar": "Jaar",
      "meta.tools": "Tools",
      "meta.team": "Team",
      "meta.individueel": "Individueel",
      "sectie.opdracht": "De opdracht",
      "sectie.aanpak": "Wat ik gedaan heb",
      "sectie.media": "Zo ziet het eruit",
      "sectie.prototype": "Klikbaar prototype",
      "sectie.presentatie": "Presentatie",
      "case.proces": "Bekijk het proces ↓",
      "case.groter": "Klik om te vergroten",
      "case.beeld": "Beeld",
      "case.alle": (n) => `Bekijk nog ${n} beelden`,
      "case.k.actie": "In actie",
      "case.k.opdracht": "Opdracht",
      "case.k.werkwijze": "Werkwijze",
      "case.k.beelden": "Beelden",
      "case.k.resultaat": "Resultaat",
      "case.k.geleerd": "Geleerd",
      "case.h.prototype": "Klik zelf door het prototype.",
      "case.h.video": "Bekijk het in actie.",
      "case.h.presentatie": "Blader door de presentatie.",
      "case.h.opdracht": "De vraag.",
      "case.h.werkwijze": "Zo pakte ik het aan.",
      "case.h.beelden": "Het proces in beeld.",
      "case.h.resultaat": "Wat het opleverde.",
      "case.h.geleerd": "Wat ik meeneem.",
      "presentatie.titel": (titel) => `Presentatie van ${titel}`,
      "sectie.resultaat": "Resultaat",
      "sectie.geleerd": "Wat ik geleerd heb",
      "prototype.titel": (titel) => `Klikbaar prototype van ${titel}`,
      "video.titel": (titel) => `Video over ${titel}`,

      // over mij en contact
      "over.kop": "Over mij",
      "persoon.titel": "De persoon achter alles",
      "contact.lead": "Heb je een vraag, een idee of wil je iets samen maken? Stuur me gerust een mailtje.",

      // vergrote afbeelding
      "vergroot.label": "Vergrote afbeelding",
      "vergroot.sluit": "Sluiten",
      "vergroot.afbeelding": (alt) => `Vergroot afbeelding: ${alt}`,

      // cookiebanner
      "cookie.label": "Cookievoorkeuren",
      "cookie.kop": "Mag ik meten hoe je deze site gebruikt?",
      "cookie.tekst":
        'Met cookies van Google Analytics en Microsoft Clarity zie ik welke pagina\'s bezocht worden en hoe bezoekers klikken en scrollen, zodat ik mijn portfolio kan verbeteren. Je kunt je keuze altijd aanpassen via "Cookievoorkeuren" onderaan de pagina.',
      "cookie.ja": "Accepteren",
      "cookie.nee": "Weigeren",

      // nieuwsbrief
      "nb.label": "Nieuwsbrief",
      "nb.kop": "Blijf op de hoogte",
      "nb.tekst": "Af en toe een mail met mijn nieuwste projecten en wat ik aan het leren ben. Geen spam, en je schrijft je met één klik weer uit.",
      "nb.email": "Je e-mailadres",
      "nb.knop": "Inschrijven",
      "nb.sluit": "Sluiten",
      "nb.bezig": "Even geduld…",
      "nb.bedankt": "Bedankt! Kijk in je mailbox en bevestig je inschrijving.",
      "nb.voorbeeld": "naam@voorbeeld.be",
      "nb.gelukt.kop": "Gelukt!",
      "nb.gelukt.tekst": "Bedankt voor je inschrijving. Kijk in je mailbox en klik op de link om te bevestigen, dan sta je op de lijst.",
      "nb.gelukt.spam": "Geen mail gekregen? Kijk ook even in je spam of promoties.",
      "nb.gelukt.knop": "Verder kijken",
      "nb.fout": "Dat lukte niet. Probeer het later opnieuw, of stuur me een mailtje.",
      "nb.privacy": "Ik gebruik je e-mailadres alleen voor deze nieuwsbrief. Het wordt bewaard bij MailerLite.",
    },

    en: {
      "skip": "Skip to content",
      "menu.label": "Main menu",
      "menu.projecten": "Projects",
      "menu.over": "About me",
      "menu.contact": "Contact",
      "logo.label": (naam) => `${naam}, to the home page`,
      "taal.ander": "NL",
      "taal.label": "Lees deze site in het Nederlands",
      "voet.kop": "Fancy making something together?",
      "voet.cookies": "Cookie preferences",
      "voet.nieuwsbrief": "Newsletter",
      "cv": "CV",
      "cv.downloaden": "Download CV",

      "titel.over": "About me | Annabel",
      "titel.projecten": "Projects | Annabel",
      "titel.contact": "Contact | Annabel",

      "home.cta": "Explore my work",
      "home.foto": "Annabel laughing outside in the sun",
      "home.overline": "Selected work, 2025–2026",
      "home.projecten": "Projects",
      "home.alle": "All projects",
      "home.over": "About me",
      "home.meer": "More about me",

      "projecten.kop": "Projects",
      "projecten.filter": "Filter by type of project",
      "projecten.klein": "Smaller work",
      "filter.alles": "All",
      "teller": (n, cat) => `${n} ${n === 1 ? "project" : "projects"}${cat ? ` in ${cat}` : ""}`,

      "terug": "All projects",
      "volgende": "Next project",
      "nietgevonden.titel": "Project not found",
      "nietgevonden.kop": "This project doesn't exist (anymore)",
      "nietgevonden.link": "See all projects",
      "meta.rol": "Role",
      "meta.context": "Context",
      "meta.jaar": "Year",
      "meta.tools": "Tools",
      "meta.team": "Team",
      "meta.individueel": "Individual",
      "sectie.opdracht": "The brief",
      "sectie.aanpak": "What I did",
      "sectie.media": "What it looks like",
      "sectie.prototype": "Clickable prototype",
      "sectie.presentatie": "Presentation",
      "case.proces": "See the process ↓",
      "case.groter": "Click to enlarge",
      "case.beeld": "Image",
      "case.alle": (n) => `See ${n} more images`,
      "case.k.actie": "In action",
      "case.k.opdracht": "Brief",
      "case.k.werkwijze": "Process",
      "case.k.beelden": "Images",
      "case.k.resultaat": "Result",
      "case.k.geleerd": "Learned",
      "case.h.prototype": "Click through the prototype.",
      "case.h.video": "See it in action.",
      "case.h.presentatie": "Flip through the presentation.",
      "case.h.opdracht": "The question.",
      "case.h.werkwijze": "How I approached it.",
      "case.h.beelden": "The process in images.",
      "case.h.resultaat": "What came out of it.",
      "case.h.geleerd": "What I take with me.",
      "presentatie.titel": (titel) => `Presentation of ${titel}`,
      "sectie.resultaat": "Result",
      "sectie.geleerd": "What I learned",
      "prototype.titel": (titel) => `Clickable prototype of ${titel}`,
      "video.titel": (titel) => `Video about ${titel}`,

      "over.kop": "About me",
      "persoon.titel": "The person behind it all",
      "contact.lead": "Got a question, an idea, or want to make something together? Feel free to send me an email.",

      "vergroot.label": "Enlarged image",
      "vergroot.sluit": "Close",
      "vergroot.afbeelding": (alt) => `Enlarge image: ${alt}`,

      "cookie.label": "Cookie preferences",
      "cookie.kop": "May I measure how you use this site?",
      "cookie.tekst":
        'With cookies from Google Analytics and Microsoft Clarity, I can see which pages are visited and how visitors click and scroll, so I can improve my portfolio. You can change your choice at any time via "Cookie preferences" at the bottom of the page.',
      "cookie.ja": "Accept",
      "cookie.nee": "Decline",

      "nb.label": "Newsletter",
      "nb.kop": "Stay in the loop",
      "nb.tekst": "Now and then an email with my latest projects and what I'm learning. No spam, and you can unsubscribe with one click.",
      "nb.email": "Your email address",
      "nb.knop": "Subscribe",
      "nb.sluit": "Close",
      "nb.bezig": "One moment…",
      "nb.bedankt": "Thank you! Check your inbox to confirm your subscription.",
      "nb.voorbeeld": "name@example.com",
      "nb.gelukt.kop": "You're in!",
      "nb.gelukt.tekst": "Thanks for subscribing. Check your inbox and click the link to confirm, and you're on the list.",
      "nb.gelukt.spam": "No email? Have a look in your spam or promotions folder too.",
      "nb.gelukt.knop": "Keep browsing",
      "nb.fout": "That didn't work. Please try again later, or send me an email.",
      "nb.privacy": "I only use your email address for this newsletter. It is stored with MailerLite.",
    },
  };

  // Geeft de tekst in de gekozen taal; ontbreekt hij, dan de Nederlandse.
  function T(sleutel, ...extra) {
    const w = sleutel in WOORDEN[TAAL] ? WOORDEN[TAAL][sleutel] : WOORDEN.nl[sleutel];
    if (typeof w === "function") return w(...extra);
    return w == null ? sleutel : w;
  }

  /* ---------- Engelse inhoud over de Nederlandse leggen ---------- */

  const isObject = (x) => x && typeof x === "object" && !Array.isArray(x);

  // Objecten: veld per veld. Lijsten met objecten (beelden, aanpak, links):
  // per positie, zodat paden en links uit content.js blijven staan.
  // Lijsten met tekst (alinea's, categorieën): de vertaling vervangt ze.
  function meng(basis, vertaling) {
    if (vertaling === undefined) return basis;
    if (Array.isArray(vertaling) && Array.isArray(basis) && basis.some(isObject)) {
      return basis.map((b, i) => (i < vertaling.length ? meng(b, vertaling[i]) : b));
    }
    if (isObject(vertaling) && isObject(basis)) {
      const uit = Object.assign({}, basis);
      Object.keys(vertaling).forEach((k) => {
        uit[k] = meng(basis[k], vertaling[k]);
      });
      return uit;
    }
    return vertaling;
  }

  if (TAAL === "en") {
    if (window.SITE && window.SITE_EN) window.SITE = meng(window.SITE, window.SITE_EN);
    if (window.PROJECTS && window.PROJECTS_EN) {
      window.PROJECTS = window.PROJECTS.map((p) => meng(p, window.PROJECTS_EN[p.slug]));
    }
  }

  /* ---------- Vaste teksten in de HTML ---------- */

  document.querySelectorAll("[data-t]").forEach((el) => {
    el.textContent = T(el.dataset.t);
  });
  document.querySelectorAll("[data-t-alt]").forEach((el) => {
    el.alt = T(el.dataset.tAlt);
  });
  document.querySelectorAll("[data-t-label]").forEach((el) => {
    el.setAttribute("aria-label", T(el.dataset.tLabel));
  });

  const pagina = document.body.dataset.pagina;
  if (WOORDEN.nl["titel." + pagina]) document.title = T("titel." + pagina);
  const desc = document.querySelector('meta[name="description"]');
  if (desc && window.SITE && window.SITE.beschrijving) desc.setAttribute("content", window.SITE.beschrijving);

  /* ---------- Wisselen ---------- */

  function wissel() {
    const nieuw = TAAL === "nl" ? "en" : "nl";
    bewaar(nieuw);
    // ?lang= in de link werkt ook als localStorage geblokkeerd is.
    // Zonder #anker, anders herlaadt de browser de pagina niet.
    const url = new URL(location.href);
    url.searchParams.set("lang", nieuw);
    url.hash = "";
    location.replace(url.toString());
  }

  window.TAAL = TAAL;
  window.T = T;
  window.wisselTaal = wissel;
})();
