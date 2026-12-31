(function () {
  "use strict";
  let variant = null;
  try { variant = localStorage.getItem("ab_variant"); } catch (e) {}

  // Nog geen groep? Dan kiest het toeval: 50/50.
  if (variant !== "A" && variant !== "B") {
    variant = Math.random() < 0.5 ? "A" : "B";
  }

  // Om zelf te testen: zet &variant=A of &variant=B achter de link.
  const test = new URLSearchParams(location.search).get("variant");
  if (test === "A" || test === "B") variant = test;

  window.abVariant = variant;
})();
