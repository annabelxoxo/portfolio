/* ==========================================================================
   NIEUWSBRIEF  —  pop-up om in te schrijven via MailerLite
   - Werkt pas als 'nieuwsbrief' in content.js ingevuld is (de action-link
     van je MailerLite-formulier). Leeg = geen pop-up en geen knop.
   - Verschijnt één keer per bezoeker, als die een halve pagina gescrold heeft,
     en nooit terwijl de cookiebanner nog openstaat.
   - Knoppen met data-nieuwsbrief (in de voet) openen hem altijd.
   - Na een inschrijving gaat het event 'nieuwsbrief_inschrijving' naar GTM.
   ========================================================================== */

(function () {
  "use strict";

  const S = window.SITE || {};
  const ACTIE = S.nieuwsbrief;
  if (!ACTIE) return;

  const T = window.T || ((k) => k);
  const SLEUTEL = "nieuwsbrief"; // 'gezien' of 'ingeschreven'
  const DREMPEL = 0.5; // half gescrold

  const esc = (x) =>
    String(x).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function leesStatus() {
    try {
      return localStorage.getItem(SLEUTEL);
    } catch (e) {
      return "gezien"; // geen opslag: liever niet op elke pagina opnieuw tonen
    }
  }

  function bewaarStatus(waarde) {
    try {
      localStorage.setItem(SLEUTEL, waarde);
    } catch (e) {
      /* niet erg */
    }
  }

  /* ---------- De pop-up ---------- */

  const doos = document.createElement("dialog");
  doos.className = "nieuwsbrief";
  doos.setAttribute("aria-labelledby", "nb-kop");
  doos.innerHTML =
    `<button type="button" class="nieuwsbrief-sluit" aria-label="${esc(T("nb.sluit"))}">&times;</button>` +
    // Stap 1: het formulier
    `<div class="nb-stap" data-stap="form">` +
    `<div class="nb-band">` +
    `<p class="nb-label">${esc(T("nb.label"))}</p>` +
    `<h2 id="nb-kop">${esc(T("nb.kop"))}</h2>` +
    `</div>` +
    `<div class="nb-inhoud">` +
    `<p>${esc(T("nb.tekst"))}</p>` +
    `<form class="nieuwsbrief-form" novalidate>` +
    `<label for="nb-email">${esc(T("nb.email"))}</label>` +
    `<div class="nieuwsbrief-rij">` +
    `<input id="nb-email" name="fields[email]" type="email" autocomplete="email" placeholder="${esc(T("nb.voorbeeld"))}" required>` +
    `<button type="submit" class="knop">${esc(T("nb.knop"))}</button>` +
    `</div>` +
    `<p class="nieuwsbrief-melding" role="status" aria-live="polite"></p>` +
    `</form>` +
    `<p class="nieuwsbrief-klein">${esc(T("nb.privacy"))}</p>` +
    `</div>` +
    `</div>` +
    // Stap 2: gelukt
    `<div class="nb-stap nb-klaar" data-stap="klaar" hidden>` +
    `<div class="nb-band">` +
    `<svg class="nb-vink" viewBox="0 0 52 52" aria-hidden="true">` +
    `<circle cx="26" cy="26" r="24"/><path d="M15 27 l8 8 l15 -17"/></svg>` +
    `<p class="nb-label">${esc(T("nb.label"))}</p>` +
    `<h2 id="nb-kop-klaar" tabindex="-1">${esc(T("nb.gelukt.kop"))}</h2>` +
    `</div>` +
    `<div class="nb-inhoud">` +
    `<p>${esc(T("nb.gelukt.tekst"))}</p>` +
    `<p class="nieuwsbrief-klein">${esc(T("nb.gelukt.spam"))}</p>` +
    `<div class="knoppen"><button type="button" class="knop nb-klaar-knop">${esc(T("nb.gelukt.knop"))}</button></div>` +
    `</div>` +
    `</div>`;
  document.body.append(doos);

  const form = doos.querySelector("form");
  const veld = doos.querySelector("input");
  const knop = doos.querySelector("button[type=submit]");
  const melding = doos.querySelector(".nieuwsbrief-melding");
  const stapForm = doos.querySelector('[data-stap="form"]');
  const stapKlaar = doos.querySelector('[data-stap="klaar"]');

  function toonStap(klaar) {
    stapForm.hidden = klaar;
    stapKlaar.hidden = !klaar;
    doos.classList.toggle("is-klaar", klaar);
    doos.setAttribute("aria-labelledby", klaar ? "nb-kop-klaar" : "nb-kop");
  }

  function open() {
    if (doos.open) return;
    melding.textContent = "";
    toonStap(false);
    doos.showModal();
  }

  doos.querySelector(".nieuwsbrief-sluit").addEventListener("click", () => doos.close());
  doos.querySelector(".nb-klaar-knop").addEventListener("click", () => doos.close());
  // Klik naast de pop-up (op de donkere achtergrond) sluit hem ook
  doos.addEventListener("click", (e) => {
    if (e.target === doos) doos.close();
  });

  /* ---------- Inschrijven ---------- */

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!veld.checkValidity()) {
      veld.reportValidity();
      return;
    }

    const data = new FormData();
    data.append("fields[email]", veld.value.trim());
    data.append("ml-submit", "1");
    data.append("anticsrf", "true");

    knop.disabled = true;
    melding.textContent = T("nb.bezig");

    try {
      // MailerLite stuurt geen leesbaar antwoord naar andere sites terug
      // ('no-cors'). Lukt het versturen, dan is de inschrijving binnen;
      // MailerLite stuurt daarna zelf de bevestigingsmail.
      await fetch(ACTIE, { method: "POST", body: data, mode: "no-cors" });
      bewaarStatus("ingeschreven");
      form.reset();
      melding.textContent = "";
      // Formulier weg, "Gelukt!" in de plaats
      toonStap(true);
      doos.querySelector("#nb-kop-klaar").focus();
      if (window.dataLayer) window.dataLayer.push({ event: "nieuwsbrief_inschrijving" });
    } catch (err) {
      melding.textContent = T("nb.fout");
    } finally {
      knop.disabled = false;
    }
  });

  /* ---------- Wanneer tonen ---------- */

  function cookiebannerOpen() {
    const banner = document.querySelector(".cookiebanner");
    return banner && !banner.hidden;
  }

  function bijScrollen() {
    if (leesStatus()) {
      window.removeEventListener("scroll", bijScrollen);
      return;
    }
    if (cookiebannerOpen()) return; // eerst de cookiekeuze, dan pas dit
    const hoogte = document.documentElement.scrollHeight - window.innerHeight;
    if (hoogte <= 0 || window.scrollY / hoogte < DREMPEL) return;
    window.removeEventListener("scroll", bijScrollen);
    bewaarStatus("gezien");
    open();
  }

  if (!leesStatus()) window.addEventListener("scroll", bijScrollen, { passive: true });

  // "Nieuwsbrief" in de voet
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-nieuwsbrief]")) return;
    e.preventDefault();
    open();
  });
})();
