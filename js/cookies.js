/* ==========================================================================
   COOKIES
   Toont een banner zolang de bezoeker nog geen keuze maakte. De keuze wordt
   bewaard in localStorage onder 'cookiekeuze' ('ja' of 'nee').
   Bij 'ja' krijgt Google Tag Manager het signaal dat analytics mag.
   Elke knop of link met data-cookievoorkeuren opent de banner opnieuw
   (in de voet staat er zo één).
   ========================================================================== */

(function () {
  "use strict";

  const SLEUTEL = "cookiekeuze";
  const T = window.T || ((k) => k); // teksten in de gekozen taal (js/taal.js)
  let toestemmingGegeven = false; // zodat het event maar één keer per pagina vertrekt
  let banner = null;

  /* ---------- Keuze lezen en bewaren ---------- */

  // localStorage kan geblokkeerd zijn (bv. strenge privacy-instellingen),
  // dan vragen we het gewoon elke keer opnieuw.
  function leesKeuze() {
    try {
      return localStorage.getItem(SLEUTEL);
    } catch (e) {
      return null;
    }
  }

  function bewaarKeuze(waarde) {
    try {
      localStorage.setItem(SLEUTEL, waarde);
    } catch (e) {
      /* niet erg: de keuze geldt dan alleen voor deze pagina */
    }
  }

  /* ---------- Signalen naar GTM ---------- */

  function geefToestemming() {
    if (toestemmingGegeven) return;
    toestemmingGegeven = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    if (window.abVariant) {
      try { localStorage.setItem("ab_variant", window.abVariant); } catch (e) {}
      dataLayer.push({ ab_variant: window.abVariant });
    }
    dataLayer.push({ event: "analytics_toegestaan" });
  }

  // Wist de cookies van Google Analytics (_ga) en, voor later, Clarity (_clck, _clsk).
  // Elke cookie wordt twee keer gewist: zonder en met domein, omdat ze op beide
  // manieren gezet kunnen zijn.
  function wisCookies() {
    const domein = location.hostname.replace(/^www\./, "");
    document.cookie.split("; ").forEach((c) => {
      const naam = c.split("=")[0];
      if (!/^(_ga|_clck|_clsk)/.test(naam)) return;
      document.cookie = `${naam}=; Max-Age=0; path=/`;
      document.cookie = `${naam}=; Max-Age=0; path=/; domain=.${domein}`;
    });
  }

  // Wie eerst 'ja' zei en daarna 'nee', trekt zijn toestemming meteen in.
  // GA4 is dan al geladen, dus: cookies wissen en de pagina herladen,
  // zodat er echt niets meer draait.
  function trekToestemmingIn() {
    if (!toestemmingGegeven) return;
    toestemmingGegeven = false;
    gtag("consent", "update", { analytics_storage: "denied" });
    wisCookies();
    try { localStorage.removeItem("ab_variant"); } catch (e) {}
    location.reload();
  }

  /* ---------- De banner ---------- */

  const esc = (x) =>
    String(x).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function maakBanner() {
    banner = document.createElement("section");
    banner.className = "cookiebanner";
    banner.setAttribute("aria-label", T("cookie.label"));
    banner.tabIndex = -1;
    banner.hidden = true;
    banner.innerHTML =
      `<p class="cookiebanner-tekst"><strong>${esc(T("cookie.kop"))}</strong> ${esc(T("cookie.tekst"))}</p>` +
      `<div class="cookiebanner-knoppen">` +
      `<button type="button" class="cookiebanner-knop" data-keuze="ja">${esc(T("cookie.ja"))}</button>` +
      `<button type="button" class="cookiebanner-knop" data-keuze="nee">${esc(T("cookie.nee"))}</button>` +
      `</div>`;

    banner.addEventListener("click", (e) => {
      const knop = e.target.closest("[data-keuze]");
      if (!knop) return;
      kies(knop.dataset.keuze);
    });

    document.body.append(banner);
  }

  function toonBanner(focus) {
    if (!banner) maakBanner();
    banner.hidden = false;
    if (focus) banner.focus();
  }

  function verbergBanner() {
    if (banner) banner.hidden = true;
  }

  function kies(keuze) {
    bewaarKeuze(keuze);
    verbergBanner();
    if (keuze === "ja") geefToestemming();
    else trekToestemmingIn();
  }

  /* ---------- Start ---------- */

  const keuze = leesKeuze();
  if (keuze === "ja") geefToestemming();
  else if (keuze !== "nee") toonBanner(false);

  // "Cookievoorkeuren" in de voet (of waar ook) opent de banner opnieuw.
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-cookievoorkeuren]");
    if (!link) return;
    e.preventDefault();
    toonBanner(true);
  });
})();
