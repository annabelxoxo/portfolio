/* ==========================================================================
   APP.JS bouwt de pagina's op uit de gegevens in data.js.
   Voor nieuwe projecten of teksten hoef je dit bestand NIET aan te passen.
   Wil je iets aan de opbouw veranderen? Zoek dan de functie met de naam
   van de pagina: home(), overzicht(), detail(), over() of contact().
   ========================================================================== */

(function () {
  "use strict";

  const S = window.SITE;
  const T = window.T; // vaste teksten in de gekozen taal (zie js/taal.js)
  const ALLE = window.PROJECTS.filter((p) => !p.verborgen);
  const PROJECTEN = ALLE.filter((p) => !p.klein);
  const KLEIN = ALLE.filter((p) => p.klein);
  const PAGINA = document.body.dataset.pagina;

  const $ = (sel, root) => (root || document).querySelector(sel);

  // Tekst veilig in HTML zetten
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Lege lijnen in een tekst worden nieuwe alinea's
  const alineas = (t) =>
    String(t)
      .split(/\n\s*\n/)
      .map((x) => `<p>${esc(x)}</p>`)
      .join("");

  const zet = (sel, tekst) => {
    const el = $(sel);
    if (el) el.textContent = tekst;
  };

  /* ---------- Covers: echte afbeelding of een getekende cover ---------- */

  const PAL = { blauw: "#3a2cf0", roze: "#ff9ad5", geel: "#ffd84a", mint: "#7fe0c0", oranje: "#ff6a3d" };
  const INKT = "#1c1240";
  const PAPIER = "#f2f0ff";
  // kleuren voor de vormen op elke achtergrond (allemaal goed leesbaar)
  const COMBO = {
    blauw: ["#ffd84a", "#ff9ad5", PAPIER],
    roze: [INKT, "#3a2cf0", "#ffd84a"],
    geel: [INKT, "#3a2cf0", "#ff6a3d"],
    mint: [INKT, "#3a2cf0", PAPIER],
    oranje: [INKT, "#ffd84a", PAPIER],
  };

  const PATRONEN = {
    cirkels: ([a, b, c]) =>
      `<circle cx="140" cy="160" r="110" fill="${a}"/><circle cx="250" cy="120" r="80" fill="${b}"/><circle cx="300" cy="215" r="46" fill="none" stroke="${c}" stroke-width="14"/>`,

    blokken: ([a, b, c]) => {
      let s = "";
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 4; j++) {
          const k = (i * 3 + j * 2) % 5;
          const kleur = k === 0 ? a : k === 1 ? b : k === 2 ? c : null;
          if (kleur) s += `<rect x="${20 + i * 76}" y="${14 + j * 70}" width="62" height="56" rx="14" fill="${kleur}"/>`;
        }
      }
      return s;
    },

    strepen: ([a, b]) => {
      let s = '<g transform="rotate(-25 200 150)">';
      for (let i = -2; i < 12; i++) s += `<rect x="${i * 56 - 40}" y="-100" width="26" height="500" fill="${i % 2 ? a : b}"/>`;
      return s + "</g>";
    },

    golven: ([a, b, c]) =>
      [a, b, c, a, b]
        .map(
          (kleur, i) =>
            `<path d="M-20 ${70 + i * 44} q 40 -40 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0" fill="none" stroke="${kleur}" stroke-width="14" stroke-linecap="round"/>`
        )
        .join(""),

    stippen: ([a, b]) => {
      let s = `<circle cx="320" cy="70" r="90" fill="${b}"/>`;
      for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) s += `<circle cx="${22 + i * 32}" cy="${24 + j * 32}" r="6" fill="${a}"/>`;
      return s;
    },

    bogen: ([a, b, c]) =>
      [[190, a], [145, b], [100, c], [55, a]]
        .map(([r, kleur]) => `<path d="M${200 - r} 300 a ${r} ${r} 0 0 1 ${2 * r} 0 z" fill="${kleur}"/>`)
        .join(""),
  };

  function cover(p, decoratief) {
    if (p.cover) {
      return `<img src="${esc(p.cover)}" alt="${decoratief ? "" : esc(p.coverAlt || "")}" loading="lazy">`;
    }
    const kleuren = COMBO[p.kleur] || COMBO.blauw;
    const tekenen = PATRONEN[p.patroon] || PATRONEN.cirkels;
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="300" fill="${PAL[p.kleur] || PAL.blauw}"/>${tekenen(kleuren)}</svg>`;
  }

  /* ---------- Kop en voet op elke pagina ---------- */

  function chrome() {
    const menu = [
      [T("menu.projecten"), "projecten.html", "projecten"],
      [T("menu.over"), "over-mij.html", "over"],
      [T("menu.contact"), "contact.html", "contact"],
    ];

    const skip = document.createElement("a");
    skip.className = "skip";
    skip.href = "#main";
    skip.textContent = T("skip");

    const kop = document.createElement("header");
    kop.className = "kop wrap";
    kop.innerHTML =
      `<a class="logo" href="index.html" aria-label="${esc(T("logo.label", S.volledigeNaam || S.naam))}">` +
      (S.logo ? `<img src="${esc(S.logo)}" alt="" width="364" height="210">` : "") +
      `<span>${esc((S.volledigeNaam || S.naam).toLowerCase())}</span></a>` +
      `<nav class="menu" aria-label="${esc(T("menu.label"))}">` +
      menu
        .map(([tekst, href, sleutel]) => {
          const actief = PAGINA === sleutel || (PAGINA === "project" && sleutel === "projecten");
          return `<a href="${href}"${actief ? ' aria-current="page"' : ""}>${tekst}</a>`;
        })
        .join("") +
      `<button type="button" class="taalknop" lang="${T("taal.ander").toLowerCase()}" aria-label="${esc(T("taal.label"))}" data-taalwissel>${T("taal.ander")}</button>` +
      `</nav>`;

    $("[data-taalwissel]", kop).addEventListener("click", () => window.wisselTaal());
    document.body.prepend(kop);
    document.body.prepend(skip);

    const links = S.links.filter((l) => l.url);
    if (S.cv) links.push({ label: T("cv"), url: S.cv });

    const voet = document.createElement("footer");
    voet.className = "voet";
    voet.innerHTML =
      `<div class="wrap">` +
      `<h2>${esc(T("voet.kop"))}</h2>` +
      `<a class="voet-mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a>` +
      `<div class="voet-onder"><span>${esc(S.naam)}, ${new Date().getFullYear()}` +
      ` · <button type="button" class="voet-cookies" data-cookievoorkeuren>${esc(T("voet.cookies"))}</button>` +
      (S.nieuwsbrief ? ` · <button type="button" class="voet-cookies" data-nieuwsbrief>${esc(T("voet.nieuwsbrief"))}</button>` : "") +
      `</span>` +
      (links.length
        ? `<ul>${links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul>`
        : "") +
      `</div></div>`;
    document.body.append(voet);
  }

  /* ---------- Een rij in de projectenlijst ---------- */

  function rij(p) {
    return (
      `<li><a class="rij" href="project.html?p=${encodeURIComponent(p.slug)}" data-slug="${esc(p.slug)}">` +
      `<span class="rij-titel">${esc(p.titel)}</span>` +
      `<span class="rij-info"><span>${esc(p.categorie.join(", "))}</span>${p.jaar ? `<span>${esc(p.jaar)}</span>` : ""}</span>` +
      `<span class="rij-thumb" aria-hidden="true">${cover(p, true)}</span>` +
      `</a></li>`
    );
  }

  // De kop van de startpagina: woorden schuiven één keer omhoog
  function woorden(h1) {
    // Een \n in de tekst wordt een nieuwe regel.
    const tekst = h1.textContent.trim();
    h1.setAttribute("aria-label", tekst.replace(/\s+/g, " "));
    let i = 0;
    h1.innerHTML = tekst
      .split("\n")
      .map((regel) =>
        regel
          .trim()
          .split(" ")
          .map((w) => `<span class="w" aria-hidden="true"><span style="--i:${i++}">${esc(w)}</span></span>`)
          .join(" ")
      )
      .join("<br>");
  }

  /* ---------- Startpagina ---------- */

  function home() {
    zet("#kop", S.kop);
    woorden($("#kop"));
    zet("#intro", S.intro);

    const rollen = $("#rollen");
    if (rollen) {
      if (S.rollen && S.rollen.length) {
        rollen.innerHTML = S.rollen.map((r, i) => `<li class="sticker s${i % 4}">${esc(r)}</li>`).join("");
      } else {
        rollen.remove();
      }
    }

    const lijst = $("#uitgelicht");
    lijst.innerHTML = PROJECTEN.filter((p) => p.uitgelicht).map(rij).join("");
    zet("#over-tekst", S.over.tekst[0]);
  }

  /* ---------- Alle projecten met filter ---------- */

  function overzicht() {
    const cats = [];
    PROJECTEN.forEach((p) => p.categorie.forEach((c) => cats.includes(c) || cats.push(c)));

    const start = new URLSearchParams(location.search).get("cat");
    let actief = cats.includes(start) ? start : null;

    const filters = $("#filters");
    const lijst = $("#projectlijst");
    const teller = $("#teller");

    filters.innerHTML = [["", T("filter.alles")], ...cats.map((c) => [c, c])]
      .map(([waarde, tekst]) => `<button type="button" class="chip" data-cat="${esc(waarde)}" aria-pressed="false">${esc(tekst)}</button>`)
      .join("");

    function teken() {
      const zichtbaar = PROJECTEN.filter((p) => !actief || p.categorie.includes(actief));
      lijst.innerHTML = zichtbaar.map(rij).join("");
      teller.textContent = T("teller", zichtbaar.length, actief);
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.cat || null) === actief)));
    }

    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      actief = b.dataset.cat || null;
      teken();
    });

    teken();

    // Kleiner werk onderaan
    const klein = $("#klein");
    if (KLEIN.length) {
      $("#klein-lijst").innerHTML = KLEIN.map((p) => {
        const link = p.links && p.links.find((l) => l.url);
        const titel = link ? `<a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(p.titel)}</a>` : esc(p.titel);
        return `<li class="klein-rij"><strong>${titel}</strong><span>${esc(p.lijn)}</span><span>${esc((p.tools || []).join(", "))}</span></li>`;
      }).join("");
    } else if (klein) {
      klein.remove();
    }
  }

  /* ---------- Eén project ---------- */

  function detail() {
    const slug = new URLSearchParams(location.search).get("p");
    const i = PROJECTEN.findIndex((p) => p.slug === slug);
    const root = $("#project");

    if (i < 0) {
      document.title = `${T("nietgevonden.titel")} | ${S.naam}`;
      root.innerHTML =
        `<h1>${esc(T("nietgevonden.kop"))}</h1>` +
        `<p class="lead"><a href="projecten.html">${esc(T("nietgevonden.link"))}</a></p>`;
      return;
    }

    const p = PROJECTEN[i];
    document.title = `${p.titel} | ${S.naam}`;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", p.lijn);

    // Team: elke teamgenoot is een naam, of { naam, url } met een link naar hun portfolio.
    // Geen team = "Individueel".
    const team = (p.team || []).length
      ? p.team
          .map((lid) => {
            const naam = typeof lid === "string" ? lid : lid.naam;
            const url = typeof lid === "string" ? "" : lid.url;
            return url ? `<a class="meta-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(naam)}</a>` : esc(naam);
          })
          .join(", ")
      : esc(T("meta.individueel"));

    const meta = [
      [T("meta.rol"), esc(p.rol || "")],
      [T("meta.context"), esc(p.context || "")],
      [T("meta.jaar"), esc(p.jaar || "")],
      [T("meta.tools"), esc((p.tools || []).join(", "))],
      [T("meta.team"), team],
    ].filter(([, waarde]) => waarde);

    const links = (p.links || []).filter((l) => l.url);

    const sectie = (titel, inhoud) => (inhoud ? `<section class="sectie"><h2>${titel}</h2><div class="tekst">${inhoud}</div></section>` : "");

    const aanpak = (p.aanpak || []).map((s) => `<div class="stap"><h3>${esc(s.titel)}</h3><p>${esc(s.tekst)}</p></div>`).join("");

    const beelden = (p.beelden || [])
      .map(
        (b) =>
          `<figure><img src="${esc(b.src)}" alt="${esc(b.alt || "")}" loading="lazy">${b.bijschrift ? `<figcaption>${esc(b.bijschrift)}</figcaption>` : ""}</figure>`
      )
      .join("");
    // Video: een eigen bestand (.mp4/.webm) of een embed-link (YouTube, Vimeo)
    const eigenVideo = p.video && /\.(mp4|webm|mov)$/i.test(p.video);
    const video = !p.video
      ? ""
      : eigenVideo
        ? `<div class="video"><video src="${esc(p.video)}"${p.videoPoster ? ` poster="${esc(p.videoPoster)}"` : ""} controls playsinline preload="metadata" aria-label="${esc(T("video.titel", p.titel))}"></video></div>`
        : `<div class="video"><iframe src="${esc(p.video)}" title="${esc(T("video.titel", p.titel))}" loading="lazy" allowfullscreen></iframe></div>`;
    const media = video || beelden ? `<section class="sectie"><h2>${esc(T("sectie.media"))}</h2><div class="media${p.beeldenGroot ? " media-groot" : ""}">${video}${beelden}</div></section>` : "";

    // Klikbaar Figma-prototype. Standaard in gsm-formaat; met prototypeSoort: "website" op volle breedte.
    const prototype = p.prototype
      ? `<section class="sectie"><h2>${esc(T("sectie.prototype"))}</h2><div class="prototype${p.prototypeSoort === "website" ? " prototype-website" : ""}"><iframe src="${esc(p.prototype)}" title="${esc(T("prototype.titel", p.titel))}" loading="lazy" allowfullscreen></iframe></div></section>`
      : "";

    // Figma Slides-presentatie (bv. met video erin), in breedbeeld
    const presentatie = p.presentatie
      ? `<section class="sectie"><h2>${esc(T("sectie.presentatie"))}</h2><div class="presentatie"><iframe src="${esc(p.presentatie)}" title="${esc(T("presentatie.titel", p.titel))}" loading="lazy" allowfullscreen></iframe></div></section>`
      : "";

    const volgende = PROJECTEN.length > 1 ? PROJECTEN[(i + 1) % PROJECTEN.length] : null;

    // A/B-test: versie B krijgt de nieuwe case-layout met scrolleffect
    if (window.abVariant === "B") {
      root.classList.add("case");
      root.innerHTML = caseLayout(p, { meta, links, video, volgende });
      scrolIn(root);
      return;
    }

    root.innerHTML =
      `<a class="terug" href="projecten.html">${esc(T("terug"))}</a>` +
      `<h1>${esc(p.titel)}</h1>` +
      `<p class="lead">${esc(p.lijn)}</p>` +
      (links.length ? `<div class="knoppen">${links.map((l) => `<a class="knop" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : "") +
      (meta.length ? `<dl class="meta">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : "") +
      `<div class="cover">${cover(p, false)}</div>` +
      prototype +
      presentatie +
      sectie(T("sectie.opdracht"), p.opdracht ? alineas(p.opdracht) : "") +
      sectie(T("sectie.aanpak"), aanpak) +
      media +
      sectie(T("sectie.resultaat"), p.resultaat ? alineas(p.resultaat) : "") +
      sectie(T("sectie.geleerd"), p.leerpunten && p.leerpunten.length ? `<ul>${p.leerpunten.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : "") +
      (volgende ? `<aside class="volgende"><p>${esc(T("volgende"))}</p><ul class="lijst" id="volgende">${rij(volgende)}</ul></aside>` : "");
  }

  /* ---------- Versie B: case-layout ----------
     Opbouw: label + grote titel, groot beeld, intro met gegevens,
     "In actie" (prototype, video of presentatie), dan secties met
     links een label en kop en rechts de tekst. De werkwijze staat in
     genummerde blokken; van de beelden staan de eerste 3 groot. */

  function caseLayout(p, { meta, links, video, volgende }) {
    const kop = (kicker, titel, inhoud, id) =>
      `<section class="case-sectie"${id ? ` id="${id}"` : ""}>` +
      `<div class="case-head scrol-in"><div><p class="case-kicker">${esc(kicker)}</p><h2>${esc(titel)}</h2></div>` +
      (inhoud ? `<div class="case-tekst">${inhoud}</div>` : "") +
      `</div>`;

    const eersteLink = links[0];
    const knoppen =
      links.map((l) => `<a class="knop" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("") +
      ((p.aanpak || []).length ? `<a class="knop knop-licht" href="#werkwijze">${esc(T("case.proces"))}</a>` : "");

    // 1. Titel, beeld en intro
    let html =
      `<a class="terug" href="projecten.html">${esc(T("terug"))}</a>` +
      `<header class="case-kop scrol-in"><p class="case-kicker">${esc([p.context, ...(p.categorie || [])].filter(Boolean).join(" / "))}</p><h1>${esc(p.titel)}</h1></header>` +
      `<figure class="case-beeld case-held scrol-in">${cover(p, false)}` +
      `<figcaption><span>${esc((p.categorie || []).join(" · "))}</span>` +
      (eersteLink ? `<a href="${esc(eersteLink.url)}" target="_blank" rel="noopener">${esc(eersteLink.label)} ↗</a>` : p.jaar ? `<span>${esc(p.jaar)}</span>` : "") +
      `</figcaption></figure>` +
      `<div class="case-intro scrol-in"><div><p class="case-lead">${esc(p.lijn)}</p>${knoppen ? `<div class="knoppen">${knoppen}</div>` : ""}</div>` +
      (meta.length ? `<dl class="case-feiten">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : "") +
      `</div>`;

    // 2. In actie: prototype, video en/of presentatie groot in beeld
    const demo = [];
    if (p.prototype) {
      const app = p.prototypeSoort !== "website";
      demo.push({
        kop: T("case.h.prototype"),
        html: `<div class="case-demo ${app ? "case-demo-app" : "case-demo-site"}"><iframe src="${esc(p.prototype)}" title="${esc(T("prototype.titel", p.titel))}" loading="lazy" allowfullscreen></iframe></div>`,
      });
    }
    if (video) demo.push({ kop: T("case.h.video"), html: `<div class="case-demo">${video}</div>` });
    if (p.presentatie) {
      demo.push({
        kop: T("case.h.presentatie"),
        html: `<div class="case-demo presentatie"><iframe src="${esc(p.presentatie)}" title="${esc(T("presentatie.titel", p.titel))}" loading="lazy" allowfullscreen></iframe></div>`,
      });
    }
    demo.forEach((d) => {
      html += kop(T("case.k.actie"), d.kop, "") + `<div class="scrol-in">${d.html}</div></section>`;
    });

    // 3. Opdracht
    if (p.opdracht) html += kop(T("case.k.opdracht"), T("case.h.opdracht"), alineas(p.opdracht)) + `</section>`;

    // 4. Werkwijze in genummerde blokken
    const stappen = p.aanpak || [];
    if (stappen.length) {
      const kolommen = stappen.length % 3 === 0 || stappen.length > 4 ? 3 : 2;
      html +=
        kop(T("case.k.werkwijze"), T("case.h.werkwijze"), "", "werkwijze") +
        `<ol class="case-stappen case-stappen-${kolommen}">` +
        stappen
          .map((s, n) => `<li class="scrol-in${n === stappen.length - 1 && stappen.length % kolommen ? ` breed-${kolommen - (stappen.length % kolommen) + 1}` : ""}"><span>${String(n + 1).padStart(2, "0")}</span><h3>${esc(s.titel)}</h3><p>${esc(s.tekst)}</p></li>`)
          .join("") +
        `</ol></section>`;
    }

    // 5. Beelden: de eerste 3 groot, de rest achter een knop
    const beelden = p.beelden || [];
    if (beelden.length) {
      const figuur = (b, groot) =>
        `<figure class="case-beeld${groot ? " scrol-in" : ""}"><img src="${esc(b.src)}" alt="${esc(b.alt || "")}" loading="lazy">` +
        (groot ? `<figcaption><span>${esc(b.bijschrift || T("case.beeld"))}</span><span aria-hidden="true">${esc(T("case.groter"))}</span></figcaption>` : b.bijschrift ? `<figcaption>${esc(b.bijschrift)}</figcaption>` : "") +
        `</figure>`;
      const groot = beelden.slice(0, 3);
      const rest = beelden.slice(3);
      html +=
        kop(T("case.k.beelden"), T("case.h.beelden"), "") +
        `<div class="media case-beelden">${groot.map((b) => figuur(b, true)).join("")}</div>` +
        (rest.length
          ? `<details class="case-meer scrol-in"><summary>${esc(T("case.alle", rest.length))}</summary><div class="media case-raster">${rest.map((b) => figuur(b, false)).join("")}</div></details>`
          : "") +
        `</section>`;
    }

    // 6. Resultaat en leerpunten
    if (p.resultaat) {
      const link = eersteLink ? `<p><a class="case-link" href="${esc(eersteLink.url)}" target="_blank" rel="noopener">${esc(eersteLink.label)} →</a></p>` : "";
      html += kop(T("case.k.resultaat"), T("case.h.resultaat"), alineas(p.resultaat) + link) + `</section>`;
    }
    if (p.leerpunten && p.leerpunten.length) {
      html += kop(T("case.k.geleerd"), T("case.h.geleerd"), `<ul>${p.leerpunten.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`) + `</section>`;
    }

    if (volgende) html += `<aside class="volgende scrol-in"><p>${esc(T("volgende"))}</p><ul class="lijst" id="volgende">${rij(volgende)}</ul></aside>`;
    return html;
  }

  // Scrolleffect van versie B: blokken schuiven mee omhoog in beeld terwijl je scrolt.
  // Browsers met scroll-gestuurde animaties (CSS animation-timeline) doen dat volledig
  // in CSS; andere browsers krijgen een korte inschuif-animatie zodra het blok in beeld komt.
  function scrolIn(root) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (CSS.supports && CSS.supports("animation-timeline: view()")) {
      root.classList.add("scrol-css");
      return;
    }
    if (!("IntersectionObserver" in window)) return;
    root.classList.add("scrol-js");
    const kijker = new IntersectionObserver(
      (items) => {
        items.forEach((item) => {
          if (!item.isIntersecting) return;
          item.target.classList.add("in-beeld");
          kijker.unobserve(item.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    root.querySelectorAll(".scrol-in").forEach((el) => kijker.observe(el));
  }

  /* ---------- Over mij ---------- */

  function over() {
    const o = S.over;
    $("#over-tekst").innerHTML =
      (o.foto ? `<img class="over-foto" src="${esc(o.foto)}" alt="${esc(o.fotoAlt || "")}">` : "") + o.tekst.map((t) => `<p>${esc(t)}</p>`).join("");
    // Skills met een icoon (S.over.iconen) als icoontegel, de rest als tekst
    const iconen = o.iconen || {};
    $("#vaardigheden").innerHTML = o.vaardigheden
      .map((g) => {
        const metIcoon = g.items.filter((x) => iconen[x]);
        const tekst = g.items.filter((x) => !iconen[x]);
        return (
          `<div class="groep"><h2>${esc(g.groep)}</h2>` +
          (metIcoon.length
            ? `<ul class="iconen">${metIcoon
                .map((x) => `<li data-naam="${esc(x)}"><img src="${esc(iconen[x])}" alt="" width="40" height="40" loading="lazy"><span class="sr-only">${esc(x)}</span></li>`)
                .join("")}</ul>`
            : "") +
          (tekst.length ? `<ul class="tags">${tekst.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "") +
          `</div>`
        );
      })
      .join("");

    // "De persoon achter alles"
    const p = o.persoon;
    const sectie = $("#persoon");
    if (!p || !p.blokken || !p.blokken.length) {
      if (sectie) sectie.remove();
      return;
    }
    $("#persoon-kop").textContent = p.titel || T("persoon.titel");
    if (p.intro) $("#persoon-intro").textContent = p.intro;
    else $("#persoon-intro").remove();
    $("#persoon-blokken").innerHTML = p.blokken
      .map(
        (b) =>
          `<article class="persoon-blok">` +
          (b.foto ? `<img src="${esc(b.foto)}" alt="${esc(b.fotoAlt || "")}" loading="lazy">` : "") +
          `<div class="tekst"><h3>${esc(b.titel)}</h3>${b.tekst.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` +
          `</article>`
      )
      .join("");
  }

  /* ---------- Contact ---------- */

  function contact() {
    const mail = $("#contact-mail");
    mail.href = `mailto:${S.email}`;
    mail.textContent = S.email;
    const links = S.links.filter((l) => l.url);
    if (S.cv) links.push({ label: T("cv.downloaden"), url: S.cv });
    $("#contact-links").innerHTML = links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("");
  }

  /* ---------- Afbeeldingen vergroten ---------- */

  function vergroten() {
    const beelden = document.querySelectorAll(".media img, .cover img, .case-held img, .over-foto, .persoon-blok img, .hero-foto");
    if (!beelden.length) return;

    const doos = document.createElement("dialog");
    doos.className = "vergroot";
    doos.setAttribute("aria-label", T("vergroot.label"));
    doos.innerHTML = `<button type="button" class="vergroot-sluit" aria-label="${esc(T("vergroot.sluit"))}">&times;</button><img alt=""><p></p>`;
    document.body.append(doos);
    const groot = $("img", doos);
    const bijschrift = $("p", doos);

    const open = (img) => {
      const figuur = img.closest("figure");
      const tekst = figuur && $("figcaption", figuur);
      groot.src = img.currentSrc || img.src;
      groot.alt = img.alt;
      bijschrift.textContent = tekst ? tekst.textContent : "";
      doos.showModal();
    };

    beelden.forEach((img) => {
      img.classList.add("vergrootbaar");
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", T("vergroot.afbeelding", img.alt));
      img.addEventListener("click", () => open(img));
      img.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        open(img);
      });
    });

    // Overal klikken sluit de vergroting weer; Esc doet de browser zelf
    doos.addEventListener("click", () => doos.close());
  }

  /* ---------- Starten ---------- */

  chrome();
  if (PAGINA === "home") home();
  else if (PAGINA === "projecten") overzicht();
  else if (PAGINA === "project") detail();
  else if (PAGINA === "over") over();
  else if (PAGINA === "contact") contact();
  vergroten();
})();
