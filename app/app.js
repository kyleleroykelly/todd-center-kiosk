/* =========================================================
   ANDROID APP LAYER
   Loaded at the end of index.html, and only inside the Android app
   (window.IN_APP). The kiosk board and web browsers never run it.
   It changes the kiosk for a phone or tablet:
   - no start screen, idle reset or full-screen requests
   - a "Getting there" card on each place: how far away it is, and a
     Directions button that opens Google Maps to the building's entrance
     (APP_ENTRANCES in app/app-data.js). The kiosk's own directions then
     take over inside the building.
   - a blue dot for your location on the campus map
   - the phone's own keyboard for searching, tappable phone numbers,
     email addresses and links instead of QR codes
   - the Android Back button steps back through the kiosk's screens
   It works by wrapping a few of the kiosk's own functions (renderDetail,
   renderMap, renderSearch, renderEvents...). If one of those is renamed in
   index.html, update the matching line here.
   ========================================================= */
(function(){
"use strict";

/* ---------- Wording (the first app release is English only) ---------- */
const WORDS = {
  en: {
    "app.dir.title": "Getting there",
    "app.dir.walk": "Walking directions from where you are to the {building} {door}.",
    "app.dir.drive": "Driving directions to the {building}, {address}.",
    "app.dir.insideTodd": "Inside, the directions above start from the main lobby.",
    "app.dir.inside": "Inside, the map shows where to go.",
    "app.dir.button": "Directions",
    "app.dir.opens": "Opens Google Maps",
    "app.dir.away": "About {dist} away",
    "app.dir.walkTime": "{min} min walk",
    "app.dir.here": "You're at the {building}.",
    "app.dir.finding": "Finding your location…",
    "app.dir.noLocation": "Location is off, so the distance isn't shown.",
    "app.dir.turnOn": "Turn on location",
    "app.map.you": "You",
    "app.map.offMap": "You're outside this map",
    "app.search.label": "Search",
    /* The kiosk's own wording that reads differently on a phone */
    "map.youAreHere": "Lobby",
    "dir.thisFloor": "{floor} (the entrance floor).",
    "mapinfo.campus": `<div class="dir">The blue dot shows where you are, when your phone's location is on.</div></div>`,
    "promo.scan": "Tap here to request a space.",
    /* The app lists everyone at LMC and events at every campus */
    "tile.people.sub": "Faculty and staff anywhere at LMC",
    "events.none": "No events are scheduled at LMC today.",
    "cal.sub": "Events at every LMC campus from the public LMC calendar. Tap a day to see what's on.",
    "cal.dayEmpty": "No events are scheduled at LMC on this day."
  }
};
Object.entries(WORDS).forEach(([lang, w]) => { if (STRINGS[lang]) Object.assign(STRINGS[lang], w); });
applyStatic();   // the page's fixed wording, again with the app's changes

/* On the Todd Center plans the star is where the kiosk's directions start: the lobby. */
YOU_ARE_HERE.label = "Main lobby";
/* BUILDING_DIRECTIONS describe the walk from the Todd Center; the app gives directions from where you are instead. */
Object.values(BDIR).forEach(d => { if (d) d.text = ""; });
const ENTR = typeof APP_ENTRANCES === "object" && APP_ENTRANCES ? APP_ENTRANCES : {};
const WALK_LIMIT = typeof APP_WALK_LIMIT === "number" ? APP_WALK_LIMIT : 2000;

/* ---------- No start screen, idle reset or video ---------- */
$("#attract").classList.add("hidden");
try { vid.pause(); vid.removeAttribute("src"); vid.load(); } catch (_){}
const build = window.APP_BUILD || {};
if (build.version) $("#kiosk-version").textContent += " · app " + build.version;

/* ---------- Location ---------- */
let pos = null;          // {lat, lng, acc}
let locState = "off";    // off | finding | on | denied | unavailable
let watchId = null, wanted = false;
function startLocation(force){
  wanted = true;
  if (watchId != null || !navigator.geolocation) return;
  if (locState === "denied" && !force) return;   // don't ask again until they tap "Turn on location"
  if (!pos) locState = "finding";
  watchId = navigator.geolocation.watchPosition(p => {
    pos = {lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy};
    locState = "on"; updateLocation();
  }, err => {
    locState = err.code === 1 ? "denied" : (pos ? "on" : "unavailable");
    if (err.code === 1) stopLocation();
    updateLocation();
  }, {enableHighAccuracy: true, maximumAge: 15000, timeout: 30000});
}
function stopLocation(){ if (watchId != null){ navigator.geolocation.clearWatch(watchId); watchId = null; } }
/* Location is used only while the app is on screen. */
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopLocation(); else if (wanted) startLocation();
});
function meters(a, b){
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function distText(m){
  const ft = m * 3.28084, mi = m / 1609.344;
  if (ft < 500) return Math.max(50, Math.round(ft / 50) * 50) + " ft";
  if (mi < 10) return mi.toFixed(1) + " mi";
  return Math.round(mi) + " mi";
}

/* ---------- "Getting there" card ---------- */
function dirURL(E, drive){
  return `https://www.google.com/maps/dir/?api=1&destination=${E.lat},${E.lng}&travelmode=${drive ? "driving" : "walking"}`;
}
function cardHTML(bkey, hasInside){
  const E = ENTR[bkey]; if (!E) return "";
  const building = esc(dx(BUILDING_NAME[bkey] || ""));
  const how = E.drive ? t("app.dir.drive", {building, address: esc(E.address || "")})
    : t("app.dir.walk", {building, door: esc(E.door)});
  const inside = hasInside ? " " + (bkey === "todd" ? t("app.dir.insideTodd") : t("app.dir.inside")) : "";
  return `<div class="appdir" data-b="${bkey}">
    <div class="appdir-head"><b>${t("app.dir.title")}</b><span class="appdir-dist" aria-live="polite"></span></div>
    <p>${how}${inside}</p>
    <div class="appdir-btns"><a class="appdir-go" href="${dirURL(E, E.drive)}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 21 3l-8 18-2-8z"/></svg>
      <span>${t("app.dir.button")}</span></a><small>${t("app.dir.opens")}</small>
      <button class="appdir-loc hidden" type="button">${t("app.dir.turnOn")}</button></div>
  </div>`;
}
/* Fills in each card's distance, and picks walking or driving, from the latest location. */
function updateCards(){
  document.querySelectorAll(".appdir[data-b]").forEach(card => {
    const E = ENTR[card.dataset.b]; if (!E) return;
    const out = card.querySelector(".appdir-dist"), go = card.querySelector(".appdir-go"), on = card.querySelector(".appdir-loc");
    on.classList.toggle("hidden", locState !== "denied");
    if (!pos){
      out.textContent = locState === "finding" ? t("app.dir.finding") : locState === "denied" ? t("app.dir.noLocation") : "";
      return;
    }
    const m = meters(pos, E), drive = !!E.drive || m > WALK_LIMIT;
    go.href = dirURL(E, drive);
    if (m < 75 && !E.drive) out.textContent = t("app.dir.here", {building: dx(BUILDING_NAME[card.dataset.b] || "")});
    else out.textContent = t("app.dir.away", {dist: distText(m)}) + (drive ? "" : " · " + t("app.dir.walkTime", {min: Math.max(1, Math.round(m / 80))}));
  });
}
document.addEventListener("click", e => {
  if (e.target.closest(".appdir-loc")){ locState = "finding"; updateCards(); startLocation(true); }
});

/* ---------- Your location on the campus map ---------- */
const GEO = typeof APP_CAMPUS_GEO === "object" && APP_CAMPUS_GEO ? APP_CAMPUS_GEO : null;
function onCampusMap(p){
  if (!GEO || !p) return null;
  const x = p.lng * GEO.X[0] + p.lat * GEO.X[1] + GEO.X[2], y = p.lng * GEO.Y[0] + p.lat * GEO.Y[1] + GEO.Y[2];
  return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? {x, y} : null;
}
const DOT = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="#1F6FD1" stroke="#fff" stroke-width="3"/></svg>';
function updateCampusDot(){
  document.querySelectorAll(".mapcard").forEach(card => {
    const img = card.querySelector(".mapzoom img");
    if (!img || !/campus-bh\.jpg$/.test(img.getAttribute("src") || "")) return;
    card.querySelectorAll(".pin.yah").forEach(p => p.remove());   // the kiosk's star (the Todd Center)
    const zoom = card.querySelector(".mapzoom");
    let dot = zoom.querySelector(".pin.me");
    const q = onCampusMap(pos);
    if (q){
      if (!dot){ zoom.insertAdjacentHTML("beforeend", `<div class="pin me"><span class="ring"></span>${DOT}</div>`); dot = zoom.querySelector(".pin.me"); }
      dot.style.left = (q.x * 100).toFixed(2) + "%"; dot.style.top = (q.y * 100).toFixed(2) + "%";
    } else if (dot) dot.remove();
    const key = card.querySelector(".maplegend .yahkey");
    if (key){
      key.classList.toggle("hidden", !pos);
      key.innerHTML = pos ? (q ? `${DOT}${t("app.map.you")}` : esc(t("app.map.offMap"))) : "";
    }
  });
}
function updateLocation(){ updateCards(); updateCampusDot(); }

/* Held upright, the map frame takes the map's own shape instead of a fixed height, so a
   wide map doesn't sit in a band of empty space. */
function sizeMaps(){
  const upright = window.matchMedia("(orientation: portrait)").matches;
  document.querySelectorAll(".mapcard:not(.full) .mapstage").forEach(st => {
    const ar = +(st.querySelector(".mapbox") || {dataset: {}}).dataset.ar || 0;
    st.style.height = upright && ar ? Math.round(Math.min(st.clientWidth / ar, window.innerHeight * 0.75)) + "px" : "";
  });
  fitMaps();
}
window.addEventListener("resize", () => requestAnimationFrame(sizeMaps));

/* ---------- Wrapping the kiosk's screens ---------- */
function addCard(bkey){
  const left = $("#detail .dleft"); if (!left || !ENTR[bkey]) return;
  const plate = left.querySelector(".plate");
  const hasInside = !!(plate && plate.querySelector(".dir")) || !!document.querySelector("#detail .mapcard");
  (plate || left.firstElementChild).insertAdjacentHTML("afterend", cardHTML(bkey, hasInside));
}
/* Phone numbers and email addresses open the phone's dialer or mail app. */
function linkContacts(item){
  document.querySelectorAll("#detail .info dd").forEach(dd => {
    const v = dd.textContent.trim();
    if (item.phone && v === item.phone) dd.innerHTML = `<a href="tel:${esc(v.replace(/[^\d+]/g, ""))}">${esc(v)}</a>`;
    else if (item.email && v === item.email) dd.innerHTML = `<a href="mailto:${esc(v)}">${esc(v)}</a>`;
  });
}
phoneCard = () => "";   // the kiosk's QR code card; the app's card replaces it

const kioskRenderDetail = renderDetail;
renderDetail = function(item){
  kioskRenderDetail(item);
  addCard(item.bkey || "todd");
  linkContacts(item);
  sizeMaps();
  startLocation();
  updateLocation();
};
const kioskRenderMap = renderMap;
renderMap = function(){
  kioskRenderMap();
  const bkey = current.bkey && BUILDINGS[current.bkey] ? current.bkey : "todd";
  addCard(bkey);
  sizeMaps();
  startLocation();
  updateLocation();
};

/* "Host your event here": a link instead of a QR code. */
const kioskRenderEvents = renderEvents;
renderEvents = function(){
  kioskRenderEvents();
  document.querySelectorAll("div.ev-promo").forEach(p => {
    const a = document.createElement("a");
    a.className = "ev-promo"; a.href = typeof APP_SPACE_USE === "string" ? APP_SPACE_USE : "#";
    a.innerHTML = p.innerHTML;
    p.replaceWith(a);
  });
};

/* ---------- Search with the phone's own keyboard ---------- */
$("#v-search .searchbox").insertAdjacentHTML("afterbegin",
  `<input id="appq" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40" aria-label="${esc(t("app.search.label"))}">`);
const qin = $("#appq");
qin.addEventListener("input", () => { query = qin.value.toLowerCase(); renderSearch(); });
qin.addEventListener("keydown", e => {
  e.stopPropagation();   // the kiosk's own laptop-keyboard typing would add each letter twice
  if (e.key === "Enter") qin.blur();
});
let searchShown = null;
const kioskRenderSearch = renderSearch;
renderSearch = function(){
  kioskRenderSearch();
  qin.placeholder = $("#q").dataset.ph || "";
  if (qin.value.toLowerCase() !== query) qin.value = query;
  if (searchShown !== current){ searchShown = current; if (!query) qin.focus(); }
};

/* ---------- Programs and the partner site ---------- */
showProgKbd = () => {};   // the phone's keyboard does the typing
const kioskProgWire = progWire;
progWire = function(d, hash){
  const q = d.getElementById("site-q");
  if (q) q.removeAttribute("inputmode");
  kioskProgWire(d, hash);
};
ptnEmailQR = href => { location.href = href; };

/* ---------- Android: Back button and status bar ---------- */
const cap = window.Capacitor;
try {
  if (cap && cap.registerPlugin){
    const AppPlugin = cap.registerPlugin("App");
    const listening = AppPlugin.addListener("backButton", () => {
      if (!$("#ptn-qr").classList.contains("hidden")) return $("#ptn-qr").classList.add("hidden");
      if (current.full){ current.full = false; return render(); }
      if (stack.length) return back();
      if (current.view !== "home") return goHome();
      AppPlugin.exitApp();
    });
    if (listening && listening.catch) listening.catch(err => console.warn("Back button:", err.message || err));
  }
} catch (err){ console.warn("Back button:", err.message || err); }
try {
  const SB = window.capacitorExports && window.capacitorExports.SystemBars;
  if (SB) SB.setStyle({style: "DARK"}).catch(() => {});   // light icons on the dark bars
} catch (_){}

/* ---------- All of LMC: no Todd Center / All of LMC switch ---------- */
const kioskRender = render;
render = function(){
  if (current && (current.view === "people" || current.view === "search")) current.scope = "all";
  kioskRender();
};

/* ---------- Events at every campus ----------
   The app reads events-all.json (app-early.js), where a location reads like
   "Hanson Technology Center, H-102 (Fab Lab)". Todd Center rooms open the Todd Center map
   as on the board; events in other buildings open that building, with Getting there. */
const kioskRoomFromLocation = roomFromLocation;
roomFromLocation = loc => /^(Todd Center\b|TC-)/.test(loc || "") ? kioskRoomFromLocation(loc) : null;
function eventPlace(e){
  if (roomFromLocation(e.location)) return null;
  const loc = e.location || "", comma = loc.indexOf(",");
  if (comma < 0) return null;
  const bkey = buildingKey("", loc.slice(0, comma), "");
  if (!bkey || bkey === "todd") return null;
  const rest = loc.slice(comma + 1).trim(), named = (rest.match(/\(([^)]+)\)\s*$/) || [])[1] || "";
  const code = rest.replace(/\s*\([^)]*\)\s*$/, "");
  return {bkey, room: /\d/.test(code) ? displayRoom(bkey, code) : (named || code)};
}
const kioskEventRowHTML = eventRowHTML;
eventRowHTML = function(e, i){
  let html = kioskEventRowHTML(e, i);
  if (eventPlace(e)) html = html.replace(' noroom"', '"').replace('tabindex="-1"', "")
    .replace(/(<div class="ev-loc">[\s\S]*?)(<\/div>)/, `$1<span class="ev-map">${t("events.map")}</span>$2`);
  return html;
};
const kioskBindEventRows = bindEventRows;
bindEventRows = function(box, list){
  kioskBindEventRows(box, list);
  if (!box) return;
  box.querySelectorAll(".ev").forEach(b => {
    const e = list[+b.dataset.ev], p = e && eventPlace(e);
    if (!p) return;
    const when = e.start != null ? (e.end != null ? t("events.timeRange", {start: fmtTime(e.start), end: fmtTime(e.end)}) : fmtTime(e.start)) : "";
    b.addEventListener("click", () => go({view: "detail", item: {kind: "place", name: e.title, title: [when, e.details].filter(Boolean).join(". "),
      bkey: p.bkey, campus: campusOf("", p.bkey), buildingName: BUILDING_NAME[p.bkey] || "", room: p.room}}));
  });
};

/* Redraw what's on screen with the app's wording. */
renderEvents();
if (current && current.view !== "home") render();
})();
