/* Al recargar, volver exactamente al mismo punto (las secciones que arma site2.js mueven la página después de que el navegador restaura). */
(function () {
  var K = "sc-pos:" + (document.documentElement.lang || "x");
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  function anchor() {
    var els = document.querySelectorAll("section[id], header[id], footer[id], [id].band, [id].bfa");
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.bottom > 0) return { id: els[i].id, off: -r.top, y: scrollY };
    }
    return { y: scrollY };
  }
  var ready = false, tm;
  function save() { if (!ready) return; try { sessionStorage.setItem(K, JSON.stringify(anchor())); } catch (e) {} }
  addEventListener("scroll", function () { clearTimeout(tm); tm = setTimeout(save, 150); }, { passive: true });
  addEventListener("pagehide", save);
  setTimeout(function () { ready = true; }, 1600);
  var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (!nav || nav.type !== "reload") { ready = true; return; }
  var s; try { s = JSON.parse(sessionStorage.getItem(K) || "null"); } catch (e) {}
  if (!s) return;
  var stop = false;
  function go() {
    if (stop) return;
    var el = s.id && document.getElementById(s.id);
    var y = el ? el.getBoundingClientRect().top + scrollY + s.off : s.y;
    if (Math.abs(scrollY - y) > 1) scrollTo(0, y);
  }
  ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (ev) { addEventListener(ev, function () { stop = true; ready = true; }, { once: true, passive: true }); });
  document.addEventListener("DOMContentLoaded", go);
  addEventListener("load", go);
  [50, 150, 300, 600, 1000, 1500].forEach(function (t) { setTimeout(go, t); });
})();
