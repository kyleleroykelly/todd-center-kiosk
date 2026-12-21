/* =========================================================
   ANDROID APP: EARLY SET-UP
   Loaded in <head>, before data.js, and only inside the Android app.
   ========================================================= */
(function(){
  "use strict";
  /* Live data: the kiosk asks for directory.json, events.json and upcoming.json
     next to index.html. In the app those are the copies built in, so ask the live
     site first (APP_DATA_SITES in app-data.js) and fall back to the built-in copy. */
  const LIVE = /^(directory|events|upcoming)\.json(\?|$)/;
  const SITES = typeof APP_DATA_SITES !== "undefined" && Array.isArray(APP_DATA_SITES) ? APP_DATA_SITES : [];
  const baseFetch = window.fetch.bind(window);
  async function tryLive(url, init){
    for (const site of SITES){
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 8000);
      try {
        const res = await baseFetch(site + url, {...(init || {}), signal: ctl.signal});
        if (res.ok) return res;
      } catch (_){ /* offline or slow: try the next site */ }
      finally { clearTimeout(timer); }
    }
    return null;
  }
  window.fetch = async function(input, init){
    if (typeof input === "string" && LIVE.test(input)){
      const res = await tryLive(input, init);
      if (res) return res;
    }
    return baseFetch(input, init);
  };
})();
