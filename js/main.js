/* main.js: starts the app once every other file has loaded. */
(function (P) {
  "use strict";

  // Show the right page now, and whenever the address after # changes.
  window.addEventListener("hashchange", P.render);
  P.render();
  P.updateBadge();

  // Refresh the "cards due" number every minute (cards marked "Again" come back after 10 min).
  setInterval(P.updateBadge, 60 * 1000);

  // Offline support: only possible when the app is served from a web address
  // (http/https), not when opened as a file. See sw.js.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch((e) => console.warn("Offline mode unavailable", e));
  }
})(window.PSY);
