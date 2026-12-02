/* Sestra Creative · parche 21: portafolio unido (galería con "ver más"), antes y después centrado (interiores/exteriores,
   con versión sin editar cuando exista), testimonios en su sección, carrusel interactivo, fotos en paquetes y en varias propiedades.
   Independiente del script principal: solo lee CONFIG, PHOTOS e I18N (globales) y el atributo lang de <html>. */
(function () {
  var D = document, H = D.documentElement, W = window;
  var IMG = "img/";
  var PH = W.PHOTOS || {};
  function L() { return H.lang === "en" ? "en" : "es"; }
  function $(id) { return D.getElementById(id); }
  function mk(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
  function safe(fn) { try { fn(); } catch (e) { if (W.console) console.error("site2", e); } }

  /* ---------- textos ---------- */
  var T = {
    es: {
      more: "Ver todas las fotos", less: "Ver menos fotos",
      adK: "Antes y después", adT: "Del HDR al estilo revista.",
      adL: "Desliza sobre la foto para comparar. Algunas incluyen también la versión original.",
      gIn: "Interiores", gEx: "Exteriores", pick: "Elegir foto",
      raw: "Original", hdr: "HDR", mag: "Estilo revista", only: "Ver solo", vs: "vs", cmpTo: "Versión de la izquierda",
      slider: "Mover el divisor", tmK: "Testimonios", tmT: "Lo que dicen nuestros clientes.",
      open: "Ver en grande", close: "Cerrar", prev: "Foto anterior", next: "Foto siguiente",
      bPrev: "Fotos anteriores", bNext: "Más fotos", bandL: "Detalles con estilo revista",
      mfAlt: "Sala con ventanales frente al mar, luz de atardecer",
      opAlt: ["Vista aérea de una casa de tejas entre los árboles", "Vista aérea de una piscina y su jardín"],
      opH3: "¿Prefieres una propuesta a tu medida?",
      mf: "Para un administrador, las fotos venden dos veces: a los huéspedes que reservan y a los dueños que te confían su propiedad. Por eso las hacemos con <em>luz real y cada espacio en orden</em>, con entrega en 1 a 3 días hábiles.",
      proof: "Según Airbnb, los anuncios con fotos profesionales reciben en promedio 19 % más reservas.", proofSrc: "Fuente: Airbnb, 2025",
      needK: "¿Qué necesitas?",
      need: [["Administro alquileres vacacionales", "Contenido constante para todas tus unidades, con precio por volumen.", "#operadores"],
             ["Tengo un hotel", "Fotos, drone y contenido para temporada y promociones.", "#operadores"],
             ["Soy agente inmobiliario", "Fotos y drone para tu listado, listas para publicar.", "#paquetes"],
             ["Tengo una propiedad", "Elige tu paquete, mira el total y reserva la fecha.", "#paquetes"]],
      abK: "Quiénes somos", abT: "Somos Cris y Domi.",
      abP: "Sestra Creative nace en Tamarindo de dos personas que se complementan: uno detrás de la cámara y la otra al lado del cliente. Trabajamos juntos cada sesión, de la primera conversación a la entrega.",
      abCris: "Fotografía, drone y edición. Ha fotografiado más de 100 propiedades en Costa Rica.",
      abDomi: "Clientes, redes y contenido. Tu contacto desde la primera conversación hasta la entrega.",
      abPromise: ["Más de 100 propiedades fotografiadas", "Fotos propias, tomadas por nosotros", "Precios claros, con IVA incluido"],
      abWa: "Escribirnos por WhatsApp", abMsg: "Hola Cris y Domi, vi la página de Sestra Creative y quiero información.",
      sample: "¿No sabes qué paquete elegir? Pídenos ejemplos de una propiedad como la tuya", sampleMsg: "Hola, ¿me pueden enviar ejemplos de fotos de una propiedad parecida a la mía? Es: ",
      incT: "Incluido en todos los paquetes", incFor: "Para", incPh: "Fotos editadas", incDl: "Entrega",
      incCommon: [["Entrega:", "en 1 a 3 días hábiles después de la sesión."], ["Archivos:", "alta resolución y versión liviana para web, en un enlace de Google Drive."], ["Traslado:", "incluido en Tamarindo y alrededores y en la GAM."], ["IVA:", "incluido en el precio."], ["Clima:", "si no ayuda, reprogramamos la sesión."]],
      priv: "Ver aviso de privacidad", privT: "Aviso de privacidad",
      privB: ["<b>Responsables:</b> Cristofer Segura y Dominique Estrada (Sestra Creative), Tamarindo, Guanacaste, Costa Rica.",
              "<b>Qué datos pedimos:</b> nombre, WhatsApp o teléfono y propiedad o ubicación (obligatorios); empresa, correo y notas (opcionales). Sin los obligatorios no podemos responder tu solicitud.",
              "<b>Para qué:</b> responder tu solicitud, coordinar la sesión, cotizar y facturar. No vendemos ni compartimos tus datos con terceros para publicidad.",
              "<b>Dónde se guardan:</b> en una hoja de cálculo de Google y en conversaciones de WhatsApp (Google y Meta actúan como proveedores). Si hay factura, los datos necesarios se reportan a Hacienda.",
              "<b>Cuánto tiempo:</b> mientras dure la relación y lo que exija la ley tributaria.",
              "<b>Tus derechos:</b> puedes pedir acceso, corrección o eliminación de tus datos (Ley 8968) escribiéndonos por WhatsApp. Respondemos en un máximo de 5 días hábiles."],
      privClose: "Cerrar"
    },
    en: {
      more: "See all photos", less: "Show fewer photos",
      adK: "Before and after", adT: "From HDR to the magazine look.",
      adL: "Drag across the photo to compare. Some also include the original version.",
      gIn: "Interiors", gEx: "Exteriors", pick: "Choose photo",
      raw: "Original", hdr: "HDR", mag: "Magazine style", only: "Show only", vs: "vs", cmpTo: "Left-hand version",
      slider: "Move the divider", tmK: "Testimonials", tmT: "What our clients say.",
      open: "View larger", close: "Close", prev: "Previous photo", next: "Next photo",
      bPrev: "Previous photos", bNext: "More photos", bandL: "Magazine-style details",
      mfAlt: "Living room with floor-to-ceiling windows facing the ocean, sunset light",
      opAlt: ["Aerial view of a tile-roof house among the trees", "Aerial view of a pool and garden"],
      opH3: "Prefer a tailored proposal?",
      mf: "For a property manager, photos sell twice: to the guests who book and to the owners who trust you with their homes. That's why we shoot with <em>real light and every space in order</em>, with delivery in 1 to 3 business days.",
      proof: "According to Airbnb, listings with professional photos get 19% more bookings on average.", proofSrc: "Source: Airbnb, 2025",
      needK: "What do you need?",
      need: [["I manage vacation rentals", "Steady content for all your units, with volume pricing.", "#operadores"],
             ["I run a hotel", "Photos, drone and content for the season and promotions.", "#operadores"],
             ["I'm a real estate agent", "Photos and drone for your listing, ready to publish.", "#paquetes"],
             ["I own a property", "Pick your package, see the total and book the date.", "#paquetes"]],
      abK: "About us", abT: "We are Cris and Domi.",
      abP: "Sestra Creative was born in Tamarindo from two people who complement each other: one behind the camera, the other by the client's side. We work every session together, from the first conversation to delivery.",
      abCris: "Photography, drone and editing. He has photographed more than 100 properties in Costa Rica.",
      abDomi: "Clients, social media and content. Your contact from the first conversation to delivery.",
      abPromise: ["100+ properties photographed", "Our own photos, taken by us", "Clear prices, VAT included"],
      abWa: "Message us on WhatsApp", abMsg: "Hi Cris and Domi, I saw the Sestra Creative website and I'd like more information.",
      sample: "Not sure which package? Ask us for examples of a property like yours", sampleMsg: "Hi, could you send me example photos of a property similar to mine? It is: ",
      incT: "Included in every package", incFor: "For", incPh: "Edited photos", incDl: "Delivery",
      incCommon: [["Delivery:", "in 1 to 3 business days after the shoot."], ["Files:", "high resolution and a lighter web version, in a Google Drive link."], ["Travel:", "included in Tamarindo and surroundings and in the San José metro area."], ["VAT:", "included in the price."], ["Weather:", "if it doesn't help, we reschedule the session."]],
      priv: "See privacy notice", privT: "Privacy notice",
      privB: ["<b>Responsible:</b> Cristofer Segura and Dominique Estrada (Sestra Creative), Tamarindo, Guanacaste, Costa Rica.",
              "<b>What we ask for:</b> name, WhatsApp or phone and property or location (required); company, email and notes (optional). Without the required details we can't answer your request.",
              "<b>Why:</b> to answer your request, schedule the session, quote and invoice. We don't sell or share your data with third parties for advertising.",
              "<b>Where it's kept:</b> in a Google spreadsheet and in WhatsApp conversations (Google and Meta act as providers). If we invoice, the required details are reported to the tax authority (Hacienda).",
              "<b>How long:</b> for as long as we work together and as required by tax law.",
              "<b>Your rights:</b> you can ask to access, correct or delete your data (Costa Rica Law 8968) by messaging us on WhatsApp. We reply within 5 business days."],
      privClose: "Close"
    }
  };
  /* textos del script principal que cambian */
  var OVR = {
    "nav.work": { es: "Portafolio", en: "Portfolio" },
    "wk.k": { es: "Portafolio", en: "Portfolio" },
    "ba.l0": { es: "Original", en: "Original" },
    "ba.t1": { es: "Original → Estándar", en: "Original → Standard" },
    "ba.pending": { es: "Pendiente: la misma foto original, estándar y estilo revista", en: "Pending: the same photo original, standard and magazine style" },
    "hero.cta1": { es: "Reservar sesión", en: "Book a session" },
    "ct.book": { es: "Reservar sesión", en: "Book a session" },
    "pl.cta": { es: "Pedir propuesta sin compromiso", en: "Get a free proposal" },
    "hero.f2s": { es: "propiedades fotografiadas en Costa Rica", en: "properties photographed in Costa Rica" },
    "hero.f3b": { es: "Foto + drone + redes", en: "Photo + drone + social" },
    "hero.f3s": { es: "en una sola visita", en: "in a single visit" },
    "op.k": { es: "Planes y volumen", en: "Plans and volume" },
    "s4.consent": { es: "He leído el aviso de privacidad y autorizo a Sestra Creative a usar mis datos para responder mi solicitud y coordinar el servicio (Ley 8968).", en: "I have read the privacy notice and authorize Sestra Creative to use my details to answer my request and coordinate the service (Costa Rica Law 8968)." },
    "op.lead": { es: "Para operadores y hoteles: contenido constante con un plan mensual, o una propuesta por volumen para todas tus unidades.", en: "For operators and hotels: steady content with a monthly plan, or a volume proposal for all your units." },
    "wk.lead": { es: "Interiores, exteriores y drone en Guanacaste. Toca una foto para verla en grande.", en: "Interiors, exteriors and drone in Guanacaste. Tap a photo to see it larger." }
  };
  function applyOvr() {
    var l = L();
    Object.keys(OVR).forEach(function (k) {
      if (W.I18N) { if (W.I18N.es) W.I18N.es[k] = OVR[k].es; if (W.I18N.en) W.I18N.en[k] = OVR[k].en; }
      Array.prototype.forEach.call(D.querySelectorAll('[data-i18n="' + k + '"]'), function (e) { e.textContent = OVR[k][l]; });
    });
    Array.prototype.forEach.call(D.querySelectorAll("[data-plan]"), function (a) { a.textContent = OVR["pl.cta"][l]; });
  }

  /* ---------- visor de fotos (uno para todo) ---------- */
  var lb = mk("dialog", "lb"); lb.id = "lb2";
  lb.innerHTML = '<button class="lb-x" type="button">&times;</button><button class="lb-p" type="button">&lsaquo;</button><img alt=""><p></p><button class="lb-n" type="button">&rsaquo;</button>';
  D.body.appendChild(lb);
  var lbList = [], lbI = 0;
  function lbShow() {
    var l = L(), it = lbList[lbI], im = lb.querySelector("img"), cap = lb.querySelector("p");
    im.srcset = SSV(it.src); im.sizes = "100vw"; im.src = it.src; im.alt = it.alt[l];
    cap.textContent = it.alt[l];
    if (lbList.length > 1) { var n = mk("span", "lb-cap-n"); n.textContent = (lbI + 1) + " / " + lbList.length; cap.appendChild(n); }
    lb.querySelector(".lb-p").hidden = lb.querySelector(".lb-n").hidden = lbList.length < 2;
    lb.querySelector(".lb-x").setAttribute("aria-label", T[l].close); lb.querySelector(".lb-p").setAttribute("aria-label", T[l].prev); lb.querySelector(".lb-n").setAttribute("aria-label", T[l].next);
  }
  function lbOpen(list, i) { lbList = list; lbI = i; lbShow(); if (lb.showModal) lb.showModal(); else lb.setAttribute("open", ""); }
  W.sestraZoom = function (src, es, en) { lbOpen([{ src: src, alt: { es: es, en: en } }], 0); };   /* para fotos que agregan otros scripts */
  function lbStep(k) { lbI = (lbI + k + lbList.length) % lbList.length; lbShow(); }
  function lbClose() { if (lb.close) lb.close(); else lb.removeAttribute("open"); }
  lb.querySelector(".lb-x").onclick = lbClose;
  lb.querySelector(".lb-p").onclick = function () { lbStep(-1); };
  lb.querySelector(".lb-n").onclick = function () { lbStep(1); };
  lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });
  lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") lbStep(-1); if (e.key === "ArrowRight") lbStep(1); });
  (function () { var x0 = null; lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) lbStep(dx < 0 ? 1 : -1); }, { passive: true }); })();

  /* ---------- 1. portafolio: una sola galería ---------- */
  function A(es, en) { return { es: es, en: en }; }
  var GAL = [
    ["@isabella", A("Piscina y patio al anochecer, desde el drone", "Pool and patio at dusk, from the drone")],
    ["@vista", A("La villa y la bahía desde el drone", "The villa and the bay from the drone")],
    ["@luna", A("Cocina abierta con la piscina iluminada al anochecer", "Open kitchen with the pool lit at dusk")],
    ["@t360", A("Piscina infinita con vista a la playa", "Infinity pool overlooking the beach")],
    ["@paz", A("Terraza techada con sala exterior junto a la piscina", "Covered terrace with outdoor lounge by the pool")],
    ["@malinche", A("Piscina larga entre árboles en una casa de estilo colonial", "Long pool among trees at a colonial-style house")],
    ["galK", A("Patio con pérgola, piscina y camas de sol", "Patio with pergola, pool and sun loungers")],
    ["@aventura", A("Patio interior con piscina y sala exterior", "Inner courtyard with pool and outdoor lounge")],
    ["galM", A("Vista de la bahía desde la propiedad", "Bay view from the property")],
    ["galC", A("Patio colonial con fuente larga entre dos alas de la casa", "Colonial courtyard with a long fountain between two wings of the house")],
    ["galD", A("Patio con piscina de azulejo turquesa y sala exterior", "Courtyard with turquoise-tile pool and outdoor lounge")],
    ["@amigos", A("Cocina con isla y techo de madera, abierta al jardín", "Kitchen with island and wood ceiling, open to the garden")],
    ["galA", A("Terraza techada con piscina infinita y vista al mar", "Covered terrace with infinity pool and ocean view")],
    ["galG", A("Piscina frente a una casa blanca con pérgola", "Pool in front of a white house with a pergola")],
    ["galR", A("Piscina en un jardín con árboles grandes", "Pool in a garden with large trees")],
    ["galE", A("Vista aérea de techos de teja entre jardines", "Aerial view of tile roofs among gardens")],
    ["galH", A("Sala luminosa con sofás y mesa de madera", "Bright living room with sofas and a wooden coffee table")],
    ["galF", A("Terraza con muebles junto a una piscina infinita al atardecer", "Terrace with loungers beside an infinity pool at sunset")],
    ["@refugio", A("Comedor y sala con techo de madera y ventanales en arco", "Dining and living room with wood ceiling and arched windows")],
    ["galB", A("Vista aérea de una piscina y su jardín", "Aerial view of a pool and garden")],
    ["galL", A("Piscina angosta con sala exterior techada", "Narrow pool with covered outdoor lounge")],
    ["galI", A("Cocina con techo de madera e isla", "Kitchen with wood ceiling and island")],
    ["galN", A("Habitación con cama blanca y puerta al jardín", "Bedroom with white bed and garden door")],
    ["galP", A("Habitación con espejo de piso y ropa de cama blanca", "Bedroom with floor mirror and white bedding")],
    ["galO", A("Baño con doble lavamanos y mueble de madera", "Bathroom with double sink and wood cabinet")],
    ["galS", A("Baño con tina frente a la ventana", "Bathroom with a tub by the window")],
    ["galJ", A("Terraza con persianas de madera y vista al mar", "Terrace with wood slats and ocean view")]
  ].map(function (g) {
    var src = g[0].charAt(0) === "@" ? PH[g[0].slice(1)] : IMG + g[0] + ".webp";
    return src ? { src: src, alt: g[1] } : null;
  }).filter(Boolean);
  var galOpen = false;
  function galVisible() {
    var g = $("galx"); if (!g) return 0;
    var cols = getComputedStyle(g).gridTemplateColumns.split(" ").filter(Boolean).length;
    return cols >= 4 ? 9 : cols === 3 ? 6 : 5;   /* 3 filas con la primera foto doble */
  }
  function galApply() {
    var g = $("galx"), b = $("gal-more"); if (!g || !b) return;
    var n = galVisible();
    Array.prototype.forEach.call(g.children, function (el, i) { el.hidden = !galOpen && i >= n; });
    b.hidden = GAL.length <= n;
    var t = T[L()];
    b.textContent = galOpen ? t.less : t.more + " (" + GAL.length + ")";
    b.setAttribute("aria-expanded", String(galOpen));
  }
  function buildPortfolio() {
    var sec = $("portafolio"); if (!sec) return;
    var wrap = sec.querySelector(".wrap");
    /* quitar lo que era por casa: tarjetas, notas, comparadores viejos */
    ["work", "batabs", "ba", "batabs2", "ba2"].forEach(function (id) { var e = $(id); if (e) e.hidden = true; });
    Array.prototype.forEach.call(sec.querySelectorAll('[data-i18n="ba.title"],[data-i18n="ba2.title"],[data-i18n="wk.note"]'), function (e) { e.hidden = true; });
    var grid = mk("div", "gal"); grid.id = "galx";
    var more = mk("button", "btn ghost gal-more"); more.type = "button"; more.id = "gal-more"; more.setAttribute("aria-controls", "galx");
    var head = sec.querySelector(".sec-head");
    head.parentNode.insertBefore(grid, head.nextSibling);
    var mw = mk("div", "gal-more-w"); mw.appendChild(more); grid.parentNode.insertBefore(mw, grid.nextSibling);
    more.onclick = function () {
      galOpen = !galOpen; galApply();
      if (!galOpen) { var r = grid.getBoundingClientRect(); if (r.top < 0) W.scrollTo({ top: W.scrollY + r.top - 90, behavior: "smooth" }); }
    };
    W.addEventListener("resize", galApply);
  }
  function drawPortfolio() {
    var g = $("galx"); if (!g) return;
    var l = L(), t = T[l];
    g.innerHTML = GAL.map(function (x, i) {
      return '<button type="button" class="gi' + (i === 0 ? " big" : "") + '" data-i="' + i + '" aria-label="' + esc(t.open + ": " + x.alt[l]) + '"><img src="' + x.src + '"' + SS(x.src) + ' alt="' + esc(x.alt[l]) + '"' + (i < 5 ? "" : ' loading="lazy"') + ' decoding="async"></button>';
    }).join("");
    Array.prototype.forEach.call(g.children, function (b) { b.onclick = function () { lbOpen(GAL, +b.dataset.i); }; });
    galApply();
  }

  /* ---------- 2. antes y después ---------- */
  function P(i, g, es, en) { return { g: g, name: A(es, en), raw: RAW[i] ? IMG + "raw-" + i + ".webp" : null, hdr: IMG + "rev-" + i + ".webp", mag: IMG + "est-" + i + ".webp", th: IMG + "th-" + i + ".webp" }; }
  var RAW = { "00": 1, "01": 1, "02": 1, "04": 1, "06": 1 };   /* parejas con foto sin editar: img/raw-XX.webp */
  var CMP = [];
  if (PH.baRaw && PH.baStd && PH.baEd) CMP.push({ g: "in", name: A("Sala", "Living room"), raw: PH.baRaw, hdr: PH.baStd, mag: PH.baEd, th: PH.baEd });
  CMP.push(P("00", "in", "Cocina y comedor", "Kitchen and dining"), P("02", "in", "Habitación con vista al mar", "Bedroom with ocean view"),
    P("06", "in", "Sala de billar frente al mar", "Billiards room by the ocean"), P("08", "in", "Cocina con techo de madera", "Kitchen with wood ceiling"),
    P("10", "in", "Sala amplia", "Spacious living room"), P("11", "in", "Habitación principal", "Main bedroom"),
    P("04", "ex", "Entrada con mármol verde", "Entry with green marble"));
  if (PH.baExStd && PH.baExEd) CMP.push({ g: "ex", name: A("Exterior y piscina", "Exterior and pool"), raw: null, hdr: PH.baExStd, mag: PH.baExEd, th: PH.baExEd });
  CMP.push(P("01", "ex", "Patio con piscina al atardecer", "Pool courtyard at dusk"));
  /* Para sumar la foto sin editar de otra pareja: poner raw: "img/raw-XX.webp" en su línea. */
  var cg = "in", ci = 0, mode = null, pos = 50;
  function items() { return CMP.filter(function (c) { return c.g === cg; }); }
  function modes(c) { return c.raw ? [["raw", "mag"], ["hdr", "mag"]] : [["hdr", "mag"]]; }
  function buildCompare() {
    var por = $("portafolio"); if (!por) return;
    var s = mk("section", "bfa"); s.id = "antes-despues"; s.setAttribute("aria-labelledby", "bfa-t");
    s.innerHTML = '<div class="wrap"><div class="sec-head bfa-head"><span class="eyebrow" id="bfa-k"></span><h2 id="bfa-t"></h2><p class="lead" id="bfa-l"></p></div>' +
      '<div class="bfa-box"><div class="bfa-groups batabs" id="bfa-g" role="group"></div><div class="cmp-th" id="bfa-th" role="group"></div>' +
      '<div class="ba ph has-img" id="bfa-ba"></div></div></div>';
    por.parentNode.insertBefore(s, por.nextSibling);
  }
  function setPos(v) {
    pos = Math.max(0, Math.min(100, +v)); var b = $("bfa-ba"); if (!b) return;
    b.style.setProperty("--p", pos + "%"); var r = b.querySelector("input"); if (r && +r.value !== pos) r.value = pos;
    var ab = $("bfa-ab"); if (ab && ab.children.length === 2) { ab.children[0].setAttribute("aria-pressed", String(pos >= 75)); ab.children[1].setAttribute("aria-pressed", String(pos <= 25)); }
  }
  function drawCompare() {
    if (!$("bfa-ba")) return;
    var l = L(), t = T[l], list = items(); if (ci >= list.length) ci = 0;
    var c = list[ci], ms = modes(c); if (!mode || !ms.some(function (m) { return m.join() === mode.join(); })) mode = ms[0];
    $("bfa-k").textContent = t.adK; $("bfa-t").textContent = t.adT; $("bfa-l").textContent = t.adL;
    var nIn = CMP.filter(function (x) { return x.g === "in"; }).length, nEx = CMP.length - nIn;
    $("bfa-g").innerHTML = '<button type="button" data-g="in" aria-pressed="' + (cg === "in") + '">' + t.gIn + '</button><button type="button" data-g="ex" aria-pressed="' + (cg === "ex") + '">' + t.gEx + "</button>";
    Array.prototype.forEach.call($("bfa-g").children, function (b) { b.onclick = function () { if (cg !== b.dataset.g) { cg = b.dataset.g; ci = 0; mode = null; drawCompare(); } }; });
    var th = $("bfa-th"); th.setAttribute("aria-label", t.pick);
    th.innerHTML = list.map(function (q, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === ci) + '" aria-label="' + esc(q.name[l]) + '"><img src="' + q.th + '"' + SS(q.th) + ' alt="' + esc(q.name[l]) + '" decoding="async"></button>'; }).join("");
    Array.prototype.forEach.call(th.children, function (b) { b.onclick = function () { ci = +b.dataset.i; mode = null; drawCompare(); }; });
    var a = mode[0], b = mode[1], ba = $("bfa-ba");
    ba.innerHTML = '<img alt="' + esc(c.name[l] + ": " + t[a]) + '" src="' + c[a] + '"' + SS(c[a]) + ' decoding="async"><div class="ba-top"><img alt="' + esc(c.name[l] + ": " + t[b]) + '" src="' + c[b] + '"' + SS(c[b]) + ' decoding="async"></div><div class="ba-bar"></div>' +
      (c.raw ? '<div class="l l1 bfa-left" role="group" aria-label="' + esc(t.cmpTo) + '"><button type="button" data-a="raw" aria-pressed="' + (a === "raw") + '">' + t.raw + '</button><button type="button" data-a="hdr" aria-pressed="' + (a === "hdr") + '">' + t.hdr + "</button></div>" : '<span class="l l1">' + t[a] + "</span>") +
      '<span class="l l2">' + t[b] + '</span><input type="range" min="0" max="100" value="' + pos + '" aria-label="' + esc(t.slider + ": " + t[a] + " / " + t[b]) + '">';
    ba.querySelector("input").addEventListener("input", function (e) { setPos(e.target.value); });
    Array.prototype.forEach.call(ba.querySelectorAll(".bfa-left button"), function (x) { x.onclick = function (e) { e.stopPropagation(); if (mode[0] !== x.dataset.a) { mode = [x.dataset.a, "mag"]; drawCompare(); } }; });
    setPos(pos);
  }

  /* ---------- 3. testimonios en su propia sección ---------- */
  function buildTestimonials() {
    var q = $("quotes"), ad = $("antes-despues") || $("portafolio"); if (!q || !ad) return;
    var s = mk("section", "tm"); s.id = "testimonios"; s.setAttribute("aria-labelledby", "tm-t");
    s.innerHTML = '<div class="wrap"><div class="sec-head"><span class="eyebrow" id="tm-k"></span><h2 id="tm-t"></h2></div></div>';
    var w = s.firstChild, note = D.querySelector('[data-i18n="tm.note"]'), cl = D.querySelector("#portafolio .clients");
    w.appendChild(q); if (cl) cl.remove(); if (note) note.remove();
    ad.parentNode.insertBefore(s, ad.nextSibling);
  }
  function drawTestimonials() { var t = T[L()]; if ($("tm-k")) { $("tm-k").textContent = t.tmK; $("tm-t").textContent = t.tmT; } }

  /* ---------- 4. manifiesto con foto ---------- */
  function buildManifesto() {
    var mf = D.querySelector(".manifesto .wrap"); if (!mf || mf.querySelector(".mf-grid")) return;
    var g1 = mk("div", "mf-grid"), txt = mk("div"); while (mf.firstChild) txt.appendChild(mf.firstChild);
    g1.appendChild(txt); g1.appendChild(mk("figure", "mf-pic", '<img src="' + IMG + 'est-07.webp"' + SS(IMG + "est-07.webp") + ' alt="" loading="lazy" decoding="async">')); mf.appendChild(g1);
  }

  /* ---------- 5. carrusel bajo servicios ---------- */
  var BAND = [
    ["est-03", A("Habitación con pared de madera y puertas al balcón", "Bedroom with a wood wall and balcony doors")],
    ["est-05", A("Baño con doble lavamanos y persianas de madera", "Bathroom with double sink and wood slat shutters")],
    ["est-09", A("Sala con techo de madera y sofá grande", "Living room with a wood ceiling and large sofa")],
    ["est-10", A("Sala amplia con arte textil y vista al jardín", "Spacious living room with textile art and garden view")],
    ["est-02", A("Habitación con ventanales hacia el mar al atardecer", "Bedroom with windows to the ocean at sunset")],
    ["est-06", A("Sala de billar con ventanales frente al mar", "Billiards room with windows facing the ocean")],
    ["est-08", A("Cocina con techo de madera e isla", "Kitchen with wood ceiling and island")]
  ].map(function (b) { return { src: IMG + b[0] + ".webp", alt: b[1] }; });
  function buildBand() {
    var proc = $("proceso"); if (!proc) return;
    var s = mk("section", "band"); s.id = "detalles";
    s.innerHTML = '<div class="wrap"><div class="band-wrap"><div class="band-grid" id="band" tabindex="-1"></div>' +
      '<button type="button" class="band-nav band-p" id="band-p">&lsaquo;</button><button type="button" class="band-nav band-n" id="band-n">&rsaquo;</button></div></div>';
    proc.parentNode.insertBefore(s, proc);
    function go(k) { var g = $("band"), f = g.firstElementChild; if (!f) return; var stepW = f.getBoundingClientRect().width + parseFloat(getComputedStyle(g).columnGap || 16); g.scrollBy({ left: k * stepW, behavior: "smooth" }); }
    $("band-p").onclick = function () { go(-1); }; $("band-n").onclick = function () { go(1); };
    $("band").addEventListener("scroll", bandEdges, { passive: true }); W.addEventListener("resize", bandEdges);
  }
  function bandEdges() {
    var g = $("band"); if (!g) return;
    $("band-p").disabled = g.scrollLeft < 4; $("band-n").disabled = g.scrollLeft + g.clientWidth > g.scrollWidth - 4;
  }
  function drawBand() {
    var g = $("band"); if (!g) return; var l = L(), t = T[l];
    g.setAttribute("role", "group"); g.setAttribute("aria-label", t.bandL);
    g.innerHTML = BAND.map(function (b, i) { return '<button type="button" class="bi" data-i="' + i + '" aria-label="' + esc(t.open + ": " + b.alt[l]) + '"><img src="' + b.src + '"' + SS(b.src) + ' alt="' + esc(b.alt[l]) + '" loading="lazy" decoding="async"></button>'; }).join("");
    Array.prototype.forEach.call(g.children, function (b) { b.onclick = function () { lbOpen(BAND, +b.dataset.i); }; });
    $("band-p").setAttribute("aria-label", t.bPrev); $("band-n").setAttribute("aria-label", t.bNext);
    bandEdges();
  }

  /* ---------- 6. fotos en paquetes ---------- */
  var PKG_PH = {
    f1: [IMG + "pkC.webp", A("Sala y cocina abiertas de un espacio moderno", "Open living room and kitchen in a modern space")],
    f2: [IMG + "pkH.webp", A("Patio de una casa blanca con sala exterior", "Courtyard of a white house with outdoor lounge")],
    f3: [IMG + "pkV.webp", A("Villa frente al mar al atardecer, desde el drone", "Oceanfront villa at sunset, from the drone")]
  };
  PKG_PH.v1 = [IMG + "est-02.webp", A("Habitación con vista al mar al atardecer", "Bedroom with sunset ocean view")];
  PKG_PH.v2 = [IMG + "vd0.webp", A("Playa de Guanacaste desde el drone", "Guanacaste beach from the drone")];
  PKG_PH.v3 = [IMG + "est-06.webp", A("Sala de billar con ventanales frente al mar", "Billiards room with windows facing the ocean")];
  PKG_PH.v4 = [IMG + "vd3.webp", A("Bahía y bosque seco desde el drone", "Bay and dry forest from the drone")];
  PKG_PH.m1 = PKG_PH.f1; PKG_PH.m2 = PKG_PH.f2; PKG_PH.m3 = PKG_PH.f3;
  /* misma escena en las dos ediciones: estilo revista (est-XX) y HDR clásico (rev-XX) */
  var PKG_HDR = {
    f1: [IMG + "rev-00.webp", A("Cocina y comedor abiertos, edición HDR clásica", "Open kitchen and dining area, classic HDR edit")],
    f2: [IMG + "rev-01.webp", A("Patio con piscina al atardecer, edición HDR clásica", "Pool courtyard at dusk, classic HDR edit")],
    f3: [IMG + "rev-06.webp", A("Sala de billar frente al mar, edición HDR clásica", "Billiards room facing the ocean, classic HDR edit")]
  };
  PKG_HDR.m1 = PKG_HDR.f1; PKG_HDR.m2 = PKG_HDR.f2; PKG_HDR.m3 = PKG_HDR.f3;
  var PKG_MAG = {
    f1: [IMG + "est-00.webp", A("Cocina y comedor abiertos, edición estilo revista", "Open kitchen and dining area, magazine-style edit")],
    f2: [IMG + "est-01.webp", A("Patio con piscina al atardecer, edición estilo revista", "Pool courtyard at dusk, magazine-style edit")],
    f3: [IMG + "est-06.webp", A("Sala de billar frente al mar, edición estilo revista", "Billiards room facing the ocean, magazine-style edit")]
  };
  PKG_MAG.m1 = PKG_MAG.f1; PKG_MAG.m2 = PKG_MAG.f2; PKG_MAG.m3 = PKG_MAG.f3;
  function pkgPhoto(v) {
    var st = D.querySelector('#pk-sty input[name="pksty"]:checked'), k = st ? st.value : "mag";
    return (k === "hdr" ? PKG_HDR[v] : PKG_MAG[v]) || PKG_PH[v];
  }
  function decoratePkgs() {
    var box = $("pkgs"); if (!box) return; var l = L();
    Array.prototype.forEach.call(box.querySelectorAll(".opt"), function (lab) {
      var inp = lab.querySelector("input"); if (!inp || lab.querySelector(".pk-ph")) return;
      var p = pkgPhoto(inp.value); if (!p) return;
      var f = mk("span", "pk-ph", '<img src="' + p[0] + '"' + SS(p[0]) + ' alt="' + esc(p[1][l]) + '" loading="lazy" decoding="async">');
      lab.insertBefore(f, inp.nextSibling);
    });
  }

  /* ---------- 7. fotos en varias propiedades ---------- */
  function buildOperators() {
    var s = $("operadores"); if (!s || s.querySelector(".op-grid")) return;
    var w = s.querySelector(".wrap"), form = $("opform"), calc = s.querySelector(".calc"), plans = $("plans"), head = s.querySelector(".sec-head"); if (!form) return;
    if (calc) calc.hidden = true;                                   /* calculadora de noches: quitada */
    var pl = $("planes"); if (pl) pl.hidden = true;                 /* Planes se une a esta sección */
    if (plans && head) { head.parentNode.insertBefore(plans, head.nextSibling); }
    var g = mk("div", "op-grid"), left = mk("div", "op-left"), fig = mk("figure", "op-pics");
    var h3 = mk("h3", "op-h3"); h3.id = "op-h3"; left.appendChild(h3);
    /* video del drone en la marina (DJI_0292 de 7,5 a 16,5 s, cuadros reales a 30 fps, fundido de 1 s para que el bucle no salte); se reproduce solo cuando se ve */
    fig.classList.add("op-vid");
    fig.innerHTML = '<video class="a" muted loop playsinline preload="none" poster="assets/op-marina-poster.webp?v=2" aria-hidden="true"><source src="assets/op-marina.mp4?v=2" type="video/mp4"></video>';
    var v = fig.querySelector("video");
    if ("IntersectionObserver" in W) {
      new IntersectionObserver(function (en) { if (en[0].isIntersecting) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); }, { threshold: 0.25 }).observe(fig);
    }
    w.insertBefore(g, form); left.appendChild(form); g.appendChild(left); g.appendChild(fig);
    Array.prototype.forEach.call(D.querySelectorAll('a[href="#planes"]'), function (a) { a.setAttribute("href", "#operadores"); });
  }
  function drawOperators() {
    var t = T[L()], f = D.querySelector(".op-pics img.a"); if (f) f.alt = t.opAlt[0];
    if ($("op-h3")) $("op-h3").textContent = t.opH3;
  }

  /* ---------- 8. redes con íconos ---------- */
  var ICO = {
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" class="f"/></svg>',
    tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3.5v11a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3.5c.4 2.6 2.3 4.4 5 4.6"/></svg>',
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5z"/></svg>'
  };
  function buildSocial() {
    var box = D.querySelector(".contact .links"); if (!box || box.dataset.ico) return; box.dataset.ico = "1";
    Array.prototype.slice.call(box.children).forEach(function (row) {
      var first = row.firstChild, label = first && first.nodeType === 3 ? first.textContent.trim() : "";
      var k = /insta/i.test(label) ? "ig" : /tiktok/i.test(label) ? "tt" : "web";
      if (first && first.nodeType === 3) row.removeChild(first);
      var ic = mk("span", "soc-ic", ICO[k]); var sr = mk("span", "sr-only"); sr.textContent = label + ": ";
      row.insertBefore(sr, row.firstChild); row.insertBefore(ic, row.firstChild);
      row.classList.add("soc");
      if (k === "web" && row.tagName !== "A") {
        var a = mk("a", row.className); a.href = L() === "en" ? "/en" : "/";
        while (row.firstChild) a.appendChild(row.firstChild); a.removeAttribute("style"); row.parentNode.replaceChild(a, row);
      }
    });
    /* mover las redes a la columna izquierda, debajo de los botones, y poner una foto a la derecha */
    var grid = D.querySelector(".contact .grid"), left = grid && grid.firstElementChild;
    if (grid && left && left !== box) {
      left.classList.add("ct-left"); box.classList.add("soc-row"); left.appendChild(box);
      grid.appendChild(mk("figure", "ct-pic", '<img src="' + IMG + 'est-01.webp"' + SS(IMG + "est-01.webp") + ' alt="" loading="lazy" decoding="async">'));
    }
  }

  /* ---------- 9. extras elegidos resaltados ---------- */
  function syncExtras() {
    var x = $("extras"); if (!x) return;
    Array.prototype.forEach.call(x.querySelectorAll(".xrow"), function (r) {
      var cb = r.querySelector('input[type="checkbox"]'), out = r.querySelector("output");
      r.classList.toggle("on", cb ? cb.checked : out ? (+out.textContent || 0) > 0 : false);
    });
  }
  function bindExtras() {
    var x = $("extras"); if (!x) return;
    x.addEventListener("change", function () { setTimeout(syncExtras, 0); });
    x.addEventListener("click", function () { setTimeout(syncExtras, 0); });
    new MutationObserver(function () { syncExtras(); }).observe(x, { childList: true });
    syncExtras();
  }

  /* ---------- 10. antes y después: pase automático del divisor ---------- */
  var adPauseUntil = 0;
  function adPause() { adPauseUntil = performance.now() + 8000; }
  function autoCompare() {
    if (!W.requestAnimationFrame) return;
    var box = $("antes-despues"); if (!box) return;
    var ba = $("bfa-ba");   /* solo se pausa si se toca el deslizador, no al cambiar de foto */
    ["pointerdown", "touchstart", "keydown", "input"].forEach(function (ev) { ba.addEventListener(ev, function (e) { if (!(e.target.closest && e.target.closest(".bfa-left"))) adPause(); }, { passive: true }); });
    var vis = false;
    if ("IntersectionObserver" in W) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }, { threshold: 0.35 }).observe($("bfa-ba"));
    var segs = [[90, 1700], [90, 1100], [10, 2300], [10, 1400], [50, 1300], [50, 900]]   /* solo el 80 % central */, si = 0, t0 = 0, from = pos;
    function tick(now) {
      if (!t0) t0 = now;
      if (now < adPauseUntil || !vis || D.hidden) { t0 = now; from = pos; W.requestAnimationFrame(tick); return; }
      var sg = segs[si], k = Math.min(1, (now - t0) / sg[1]), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      setPos(from + (sg[0] - from) * e);
      if (k >= 1) { si = (si + 1) % segs.length; t0 = now; from = pos; }
      W.requestAnimationFrame(tick);
    }
    W.requestAnimationFrame(tick);
  }

  /* ---------- 11. todas las imágenes se abren en grande ---------- */
  function zoomable(el, getList, label) {
    if (!el || el.dataset.zoom) return; el.dataset.zoom = "1";
    el.classList.add("zoomable"); el.setAttribute("role", "button"); el.setAttribute("tabindex", "0");
    function go(e) { var im = el.querySelector("img"); if (!im || !im.getAttribute("src")) return; e.preventDefault(); e.stopPropagation(); var r = getList(im); lbOpen(r.list, r.i || 0); }
    el.addEventListener("click", go);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") go(e); });
    el.setAttribute("aria-label", label);
  }
  function single(im) { var l = L(); return { list: [{ src: im.getAttribute("src"), alt: { es: im.alt || T.es.open, en: im.alt || T.en.open } }], i: 0 }; }
  function bindZoomAll() {
    var t = T[L()];
    zoomable($("ph-hero"), single, t.open);
    zoomable(D.querySelector(".mf-pic"), single, t.open);
    zoomable(D.querySelector(".ct-pic"), single, t.open);
    Array.prototype.forEach.call(D.querySelectorAll(".pk-ph:not(.mock)"), function (f) {
      /* dentro de una tarjeta de paquete: botón aparte para no elegir el paquete al abrir la foto */
      if (f.querySelector(".pk-zoom")) return;
      var b = mk("button", "pk-zoom", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'); b.type = "button";
      b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); var im = f.querySelector("img"); lbOpen(single(im).list, 0); });
      f.appendChild(b);
    });
    Array.prototype.forEach.call(D.querySelectorAll(".pk-zoom"), function (b) { b.setAttribute("aria-label", T[L()].open); });
    var ba = $("bfa-ba");
    if (ba && !ba.querySelector(".bfa-zoom")) {   /* el comparador ya recibe el arrastre: lleva su propio botón */
      var z = mk("button", "bfa-zoom", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'); z.type = "button";
      ba.appendChild(z);
    }
    var z2 = ba && ba.querySelector(".bfa-zoom");
    if (z2) {
      z2.setAttribute("aria-label", t.open);
      z2.onclick = function (e) { e.preventDefault(); e.stopPropagation(); var l = L(), c = items()[ci], ms = mode || ["hdr", "mag"], tt = T[l];
        lbOpen([{ src: c[ms[0]], alt: { es: c.name.es + ": " + T.es[ms[0]], en: c.name.en + ": " + T.en[ms[0]] } }, { src: c[ms[1]], alt: { es: c.name.es + ": " + T.es[ms[1]], en: c.name.en + ": " + T.en[ms[1]] } }], 0); };
      z2.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    }
  }

  /* ---------- 12. textos de portada y manifiesto, prueba de Airbnb ---------- */
  function drawHeroText() {
    var t = T[L()]; var mf = $("mf-t"); if (mf) mf.innerHTML = t.mf;
    var facts = D.querySelector(".hero .facts"); if (!facts) return;
    var pr = $("hero-proof");
    if (!pr) { pr = mk("p", "hero-proof"); pr.id = "hero-proof"; facts.parentNode.insertBefore(pr, facts.nextSibling); }
    pr.innerHTML = esc(t.proof) + ' <a href="https://www.airbnb.com/photography" target="_blank" rel="noopener">' + esc(t.proofSrc) + "</a>";
  }

  /* ---------- 13. rutas por tipo de cliente, justo después de la portada ---------- */
  var NEED_IC = [
    '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 21V5h10v16"/><path d="M14 9h6v12"/><path d="M7 8h4M7 12h4M7 16h4M17 13h0M17 17h0"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><circle cx="12" cy="10" r="1.5"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M14 8a4 4 0 1 0-4 4"/><path d="M10 12l9 9M16 18l2-2M18 20l2-2"/></svg>'
  ];
  function buildNeeds() {
    var hero = $("inicio"); if (!hero || $("necesitas")) return;
    var s = mk("section", "needs"); s.id = "necesitas"; s.setAttribute("aria-labelledby", "need-k");
    s.innerHTML = '<div class="wrap"><span class="eyebrow" id="need-k"></span><div class="need-grid" id="need-grid"></div></div>';
    hero.parentNode.insertBefore(s, hero.nextSibling);
  }
  function drawNeeds() {
    var g = $("need-grid"); if (!g) return; var t = T[L()];
    $("need-k").textContent = t.needK;
    g.innerHTML = t.need.map(function (n, i) { return '<a class="need" href="' + n[2] + '"><span class="need-ic" aria-hidden="true">' + NEED_IC[i] + '</span><span class="need-t"><b>' + esc(n[0]) + "</b><span>" + esc(n[1]) + '</span></span></a>'; }).join("");
  }

  /* ---------- 14. quiénes somos ---------- */
  function waLink(msg) { var n = (W.CONFIG && CONFIG.whatsapp) || ""; return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg); }
  function buildAbout() {
    var tm = $("testimonios"); if (!tm || $("nosotros")) return;
    var s = mk("section", "about"); s.id = "nosotros"; s.setAttribute("aria-labelledby", "ab-t");
    s.innerHTML = '<div class="wrap"><div class="ab-grid"><div class="ab-copy"><span class="eyebrow" id="ab-k"></span><h2 id="ab-t"></h2><p class="lead" id="ab-p"></p><ul class="ab-prom" id="ab-prom"></ul><a class="btn ghost" id="ab-wa" target="_blank" rel="noopener"></a></div>' +
      '<div class="ab-people"><figure class="person"><div class="ph-person" data-person="cris"><span>C</span></div><figcaption><b>Cristofer Segura</b><span id="ab-cris"></span></figcaption></figure>' +
      '<figure class="person"><div class="ph-person" data-person="domi"><span>D</span></div><figcaption><b>Dominique Estrada</b><span id="ab-domi"></span></figcaption></figure></div></div></div>';
    tm.parentNode.insertBefore(s, tm.nextSibling);
  }
  /* Para poner las fotos de Cris y Domi: subir img/cris.webp e img/domi.webp y escribir aquí sus rutas. */
  var PEOPLE = { cris: "", domi: "" };
  function drawAbout() {
    if (!$("ab-t")) return; var t = T[L()];
    $("ab-k").textContent = t.abK; $("ab-t").textContent = t.abT; $("ab-p").textContent = t.abP;
    $("ab-cris").textContent = t.abCris; $("ab-domi").textContent = t.abDomi;
    $("ab-prom").innerHTML = t.abPromise.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    var a = $("ab-wa"); a.textContent = t.abWa; a.href = waLink(t.abMsg);
    Array.prototype.forEach.call(D.querySelectorAll(".ph-person"), function (el) {
      var src = PEOPLE[el.dataset.person]; if (src && !el.querySelector("img")) el.innerHTML = '<img src="' + src + '"' + SS(src) + ' alt="" loading="lazy" decoding="async">';
    });
  }

  /* ---------- 15. qué incluye cada paquete (plegado) y muestra sin compromiso ---------- */
  var INC_IC = [
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 7.5h6l2 2h8v9.5H4z"/><path d="M12 12.5v4M10 14.5l2 2 2-2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 15.5l1.6-5A2 2 0 0 1 7.5 9h9a2 2 0 0 1 1.9 1.5l1.6 5v3H4z"/><path d="M4 15.5h16"/><circle cx="7.5" cy="18.5" r="1.4"/><circle cx="16.5" cy="18.5" r="1.4"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9 8.5h6M9 12h6"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3"/><path d="M9 3v1.5M3 9h1.5M4.8 4.8l1 1M13.2 4.8l-1 1"/><path d="M10 19.5h8a3 3 0 0 0 0-6 4.5 4.5 0 0 0-8.6 1.4A2.4 2.4 0 0 0 10 19.5z"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12 3l2.3 1.6 2.8-.1.9 2.7 2.2 1.7-.9 2.6.9 2.6-2.2 1.7-.9 2.7-2.8-.1L12 21l-2.3-1.6-2.8.1-.9-2.7-2.2-1.7.9-2.6-.9-2.6 2.2-1.7.9-2.7 2.8.1z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/></svg>'
  ];
  function drawIncludes() {
    var box = $("pkgs"); if (!box) return; var t = T[L()];
    var old = D.querySelector("details#pk-inc"); if (old) old.remove();
    var d = $("pk-inc"); if (!d) { d = mk("div", "pk-inc2"); d.id = "pk-inc"; }
    var after = $("pk-more") || box; if (after.nextSibling !== d) after.parentNode.insertBefore(d, after.nextSibling);
    d.hidden = box.classList.contains("none");
    d.innerHTML = '<span class="lbl"><span class="inc-seal" aria-hidden="true">' + INC_IC[5] + "</span>" + esc(t.incT) + "</span><ul>" + t.incCommon.map(function (c, i) { return '<li><span class="inc-ic" aria-hidden="true">' + INC_IC[i] + "</span><span><b>" + esc(c[0].replace(/:$/, "")) + "</b>" + esc(c[1]) + "</span></li>"; }).join("") + "</ul>";
    var sum = $("sum"), sm = $("pk-sample");
    if (sum && !sm) { sm = mk("a", "pk-sample"); sm.id = "pk-sample"; sm.target = "_blank"; sm.rel = "noopener"; sum.appendChild(sm); }
    if (sm) { sm.textContent = t.sample; sm.href = waLink(t.sampleMsg); }
  }

  /* ---------- 16. aviso de privacidad ---------- */
  var pv = mk("dialog", "pv"); pv.id = "pv";
  pv.innerHTML = '<div class="pv-in"><h3 id="pv-t"></h3><div id="pv-b"></div><p class="small pv-v">Oct. 2026</p><button type="button" class="btn small" id="pv-x"></button></div>';
  D.body.appendChild(pv);
  pv.querySelector("#pv-x").onclick = function () { pv.close ? pv.close() : pv.removeAttribute("open"); };
  pv.addEventListener("click", function (e) { if (e.target === pv) pv.close(); });
  function drawPrivacy() {
    var t = T[L()];
    $("pv-t").textContent = t.privT; $("pv-b").innerHTML = t.privB.map(function (x) { return "<p>" + x + "</p>"; }).join(""); $("pv-x").textContent = t.privClose;
    var c = $("f-consent"), lab = c && c.closest("label"); if (!lab) return;
    var a = $("pv-link"); if (!a) { a = mk("button", "pv-link"); a.type = "button"; a.id = "pv-link"; lab.parentNode.insertBefore(a, lab.nextSibling); a.onclick = function () { pv.showModal ? pv.showModal() : pv.setAttribute("open", ""); }; }
    a.textContent = t.priv;
  }

  /* ---------- 17. menos capas fijas en el celular: WhatsApp se esconde cuando está la barra del total ---------- */
  function watchFloat() {
    var wa = $("wa-float"), sb = $("stickybar"); if (!wa || !sb) return;
    var tick = false;
    function check() { tick = false; var vis = !sb.hidden && getComputedStyle(sb).display !== "none" && sb.getBoundingClientRect().top < innerHeight - 4 && sb.getBoundingClientRect().height > 0; wa.classList.toggle("wa-off", vis); }
    W.addEventListener("scroll", function () { if (!tick) { tick = true; W.requestAnimationFrame(check); } }, { passive: true });
    W.addEventListener("resize", check); new MutationObserver(check).observe(sb, { attributes: true }); check();
  }

  /* ---------- 18. encabezados divididos (título a la izquierda, texto a la derecha) en algunas secciones ---------- */
  function splitHeads() {
    ["portafolio", "servicios", "paquetes", "operadores"].forEach(function (id) {
      var h = D.querySelector("#" + id + " .sec-head"); if (!h || h.classList.contains("split")) return;
      var k = h.querySelector(".eyebrow"), t2 = h.querySelector("h2"); if (!k || !t2) return;
      var l = mk("div", "sh-l"); h.insertBefore(l, k); l.appendChild(k); l.appendChild(t2); h.classList.add("split");
    });
  }

  /* ---------- arranque ---------- */
  safe(applyOvr);
  safe(buildManifesto); safe(buildPortfolio); safe(buildCompare); safe(buildTestimonials); safe(buildBand); safe(buildOperators); safe(buildSocial); safe(bindExtras); safe(buildNeeds); safe(buildAbout); safe(watchFloat); safe(splitHeads);
  function drawAll() {
    safe(applyOvr); safe(drawPortfolio); safe(drawCompare); safe(drawTestimonials); safe(drawBand); safe(drawOperators); safe(decoratePkgs);
    var im = D.querySelector(".mf-pic img"); if (im) im.alt = T[L()].mfAlt;
    var ci2 = D.querySelector(".ct-pic img"); if (ci2) ci2.alt = L() === "en" ? "Pool courtyard with outdoor lounge at dusk" : "Patio con piscina y sala exterior al atardecer";
    safe(drawHeroText); safe(drawNeeds); safe(drawAbout); safe(drawIncludes); safe(drawPrivacy);
    safe(bindZoomAll);
    if (lb.open) safe(lbShow);
  }
  drawAll();
  new MutationObserver(function () { drawAll(); }).observe(H, { attributes: true, attributeFilter: ["lang"] });
  safe(autoCompare);
  var pk = $("pkgs"); if (pk) new MutationObserver(function () { safe(decoratePkgs); safe(drawIncludes); safe(bindZoomAll); }).observe(pk, { childList: true });
})();
