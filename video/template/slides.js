/* Renders the slideshow deck (window.DECK, written by scripts/render.mjs) into 1920x1080
   <section class="slide"> elements. Long course lists are split across as many program
   slides as they need ("Part 1 of 2"). When done it sets window.SLIDES (one entry per
   slide: type, photo and photo box, how much text it holds) and window.READY = true. */
(function(){
  const D = window.DECK, U = D.ui;
  const root = document.getElementById("deck");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const preview = new URLSearchParams(location.search).has("preview");
  if (preview) document.body.classList.add("preview");
  const out = [];
  const photoDiv = (src, box, flip) => src ? `<div class="photo" style="left:${box[0]}px;top:${box[1]}px;width:${box[2]}px;height:${box[3]}px;background-image:url('${esc(src)}')${flip ? ';transform:scaleX(-1)' : ''}"></div>` : "";
  const FULL = [0, 0, 1920, 1080], LEFT = [0, 0, 760, 1080];

  function add(node, meta){ root.appendChild(node); out.push(Object.assign({index: out.length}, meta)); node.dataset.index = out.length - 1; }

  function titleSlide(s){
    add(el(`<section class="slide s-title">${photoDiv(s.photo, FULL)}<div class="scrim"></div><div class="redbar"></div>
      <div class="wrap">
        <img class="logo" src="../assets/brand/lmc-logo-white.png" alt="">
        <p class="eyebrow">${esc(U.division)}</p>
        <h1 class="hd">${esc(U.titleA)}<br><span>${esc(U.titleB)}</span></h1>
        <p class="sub">${esc(fmt(U.titleSub, {n: s.count}))}</p>
        <div class="chips">${s.depts.map(d => `<span class="chip">${esc(d)}</span>`).join("")}</div>
      </div></section>`), {type: "title", photo: s.photo, box: FULL, weight: 0});
  }

  function deptSlide(s){
    add(el(`<section class="slide s-dept">${photoDiv(s.photo, FULL, s.photoFlip)}<div class="scrim"></div><div class="redbar"></div>
      <div class="wrap">
        <p class="eyebrow">${esc(U.division)}</p>
        <h1 class="hd">${esc(s.name)}</h1>
        <div class="rule"></div>
        <ul class="${s.programs.length > 12 ? "three" : ""}">${s.programs.map(p => `<li>${esc(p.name)} <span class="cs">${esc(p.cred)}</span></li>`).join("")}</ul>
        <p class="count"><b>${s.count}</b>${esc(s.count === 1 ? U.deptCountOne : U.deptCount)}</p>
      </div>
      <img class="logo" src="../assets/brand/lmc-logo-white.png" alt=""></section>`), {type: "dept", id: s.id, photo: s.photo, flip: !!s.photoFlip, box: FULL, weight: s.programs.length});
  }

  function endSlide(s){
    add(el(`<section class="slide s-end"><div class="wrap">
        <img class="logo" src="../assets/brand/lmc-logo-white.png" alt="">
        <p class="eyebrow">${esc(U.endEyebrow)}</p>
        <h1 class="hd">${esc(U.endTitle)}</h1>
        <p class="sub">${U.endSub}</p>
        <div class="qrs">${s.qrs.map(q => `<div class="q"><img src="${q.qr}" alt=""><span>${esc(q.label)}</span></div>`).join("")}</div>
      </div></section>`), {type: "end", photo: null, box: null, weight: 0});
  }

  /* ----- program slides ----- */
  function leftPanel(p){
    const n = p.name.length;
    const cls = n > 34 ? "xlong" : n > 22 ? "long" : "";
    const badges = [];
    if (p.isNew) badges.push(`<span class="badge new">${esc(p.newText || U.newBadge)}</span>`);
    if (p.online) badges.push(`<span class="badge">${esc(U.online)}</span>`);
    return `<div class="left">${photoDiv(p.photo, LEFT, p.photoFlip)}<div class="shade"></div>
      <div class="info">
        <span class="dchip">${esc(p.deptName)}</span>
        <h1 class="hd name ${cls}">${esc(p.name)}</h1>
        ${p.origName ? `<p class="orig">${esc(p.origName)}</p>` : ""}
        <p class="cred">${esc(p.credential)}</p>
        ${p.tagline ? `<p class="tag">${esc(p.tagline)}</p>` : ""}
        ${p.description ? `<p class="desc">${esc(p.description)}</p>` : ""}
        <div class="bottom">
          <div class="badges">${p.totalCredits ? `<p class="credits"><b>${esc(p.totalCredits)}</b>${esc(U.totalCredits)}</p>` : ""}${badges.join("")}</div>
          ${p.qr ? `<div class="qr"><img src="${p.qr}" alt=""><span>${esc(U.scan)}</span></div>` : ""}
        </div>
      </div></div>`;
  }

  // Flatten a program's sections into a list of blocks: section headers, course rows, notes.
  function blocks(p){
    const b = [];
    for (const s of p.sections || []){
      const rows = (s.courses || []).filter(c => c.name || c.num);
      if (!rows.length && !s.statement) continue;
      const head = {kind: "h", title: s.title, credits: s.credits != null && s.credits !== "" ? fmt(U.creditsN, {n: s.credits}) : rows.some(c => c.credits) ? U.credits : ""};
      b.push(head);
      for (const c of rows) b.push({kind: "r", c, head});
      if (s.statement) b.push({kind: "n", text: s.statement, head});
    }
    const sectionText = new Set((p.sections || []).map(s => s.statement).filter(Boolean));
    for (const n of p.notes || []) if (![...sectionText].some(t => n.includes(t))) b.push({kind: "n", text: n});
    return b;
  }
  const blockHTML = (x, cont) => {
    if (x.kind === "h") return `<div class="sh"><span>${esc(x.title)}${cont ? " " + esc(U.continued) : ""}</span><span class="cr">${esc(x.credits)}</span></div>`;
    if (x.kind === "r") return `<div class="row"><span class="t">${x.c.num ? `<span class="n">${esc(x.c.num)}</span>` : ""}${esc(x.c.name)}</span><span class="c">${esc(x.c.credits)}</span></div>`;
    if (x.kind === "n") return `<p class="note">${esc(x.text)}</p>`;
    if (x.kind === "careers") return `<div class="sh"><span>${esc(U.careerOutlook)}</span><span class="cr">${esc(U.medianWage)}</span></div>` +
      x.list.map(c => `<div class="row"><span class="t">${esc(c.title)}</span><span class="c">${esc(c.wage)}</span></div>`).join("") +
      (x.source ? `<p class="note">${esc(fmt(U.wageSource, {s: x.source}))}</p>` : "");
    if (x.kind === "outcomes") return `<div class="sh"><span>${esc(U.whatYouLearn)}</span><span class="cr"></span></div>` +
      x.list.map(t => `<div class="row"><span class="t">${esc(t)}</span><span class="c"></span></div>`).join("");
    return "";
  };

  function progShell(p){
    return el(`<section class="slide s-prog"><div class="rbg"></div>${leftPanel(p)}
      <div class="right">
        <div class="rhead"><div><h2 class="hd"><span class="ttl"></span><span class="part"></span></h2><div class="rule"></div></div>
          <img src="../assets/brand/lmc-logo-color.png" alt=""></div>
        <div class="tables"><div class="col"></div><div class="col"></div></div>
      </div>
      <div class="foot"><span><b>lakemichigancollege.edu</b></span><span>${esc(U.division)}</span></div></section>`);
  }
  const fits = col => col.scrollHeight <= col.clientHeight + 1;

  function progSlides(p){
    const items = blocks(p);
    const hasCourses = items.some(x => x.kind === "r" && x.c.credits);
    // Programs with no course list (short-term training) show what you'll learn instead.
    if (!items.some(x => x.kind === "r") && p.outcomes && p.outcomes.length) items.push({kind: "outcomes", list: p.outcomes.slice(0, 8)});
    const pages = [];   // each page: {one: bool, cols: [[html...],[html...]], rows}
    // 1) Does everything fit in one wide column?
    let shell = progShell(p); root.appendChild(shell);
    let tables = shell.querySelector(".tables"), cols = tables.querySelectorAll(".col");
    tables.classList.add("one"); cols[1].remove();
    cols[0].innerHTML = items.map(x => blockHTML(x)).join("");
    let single = fits(cols[0]) && items.length <= 16;
    shell.remove();
    if (single){
      pages.push({one: true, cols: [items.map(x => blockHTML(x))], rows: items.length});
    } else {
      // 2) Fill two columns per page, then more pages.
      let page = null, ci = 0, colEl = null, lastHead = null;
      const newPage = () => {
        shell = progShell(p); root.appendChild(shell);
        page = {one: false, cols: [[], []], rows: 0, shell};
        pages.push(page); ci = 0; colEl = shell.querySelectorAll(".col")[0];
      };
      const nextCol = () => { if (ci === 0){ ci = 1; colEl = page.shell.querySelectorAll(".col")[1]; } else newPage(); };
      newPage();
      for (let i = 0; i < items.length; i++){
        const x = items[i];
        // keep a section header with its first row
        const chunk = x.kind === "h" && items[i+1] && items[i+1].kind !== "h" ? [x, items[++i]] : [x];
        let html = chunk.map(y => blockHTML(y)).join("");
        const startsCol = colEl.children.length === 0;
        if (startsCol && chunk[0].kind !== "h" && chunk[0].head) html = blockHTML(chunk[0].head, true) + html;
        const mark = colEl.children.length;
        colEl.insertAdjacentHTML("beforeend", html);
        if (!fits(colEl) && !startsCol){
          while (colEl.children.length > mark) colEl.lastElementChild.remove();
          nextCol();
          let h2 = chunk.map(y => blockHTML(y)).join("");
          if (chunk[0].kind !== "h" && chunk[0].head) h2 = blockHTML(chunk[0].head, true) + h2;
          colEl.insertAdjacentHTML("beforeend", h2);
        }
        page.rows += chunk.length;
      }
      for (const pg of pages){ pg.cols = [...pg.shell.querySelectorAll(".col")].map(c => [c.innerHTML]); pg.shell.remove(); delete pg.shell; }
      // A page whose 2nd column is empty but whose content would fit one wide column: make it wide.
    }
    // 3) Career outlook goes in the last page's free space when it fits.
    if (p.careers && p.careers.length){
      const last = pages[pages.length - 1];
      const block = blockHTML({kind: "careers", list: p.careers.slice(0, 3), source: p.wageSource});
      shell = progShell(p); root.appendChild(shell);
      const cs = shell.querySelectorAll(".col");
      if (last.one){ shell.querySelector(".tables").classList.add("one"); cs[1].remove(); }
      const target = last.one ? cs[0] : cs[1];
      if (!last.one) cs[0].innerHTML = last.cols[0].join("");
      target.innerHTML = (last.one ? last.cols[0].join("") : (last.cols[1] || []).join("")) + block;
      if (fits(target)){ if (last.one) last.cols[0] = [target.innerHTML]; else last.cols[1] = [target.innerHTML]; last.rows += 4; }
      shell.remove();
    }
    // 4) Emit the real slides.
    pages.forEach((pg, k) => {
      const s = progShell(p);
      s.querySelector(".ttl").textContent = hasCourses ? U.courseReq : U.programDetails;
      if (pages.length > 1) s.querySelector(".part").textContent = fmt(U.part, {n: k + 1, m: pages.length});
      const t = s.querySelector(".tables"), cs = t.querySelectorAll(".col");
      if (pg.one){ t.classList.add("one"); cs[1].remove(); }
      pg.cols.forEach((c, i) => { if (cs[i]) cs[i].innerHTML = c.join(""); });
      add(s, {type: "prog", id: p.id, part: k + 1, parts: pages.length, photo: p.photo, flip: !!p.photoFlip, box: LEFT,
        weight: s.querySelectorAll(".row,.note").length});
    });
  }

  document.fonts.ready.then(() => {
    for (const s of D.slides){
      if (s.type === "title") titleSlide(s);
      else if (s.type === "dept") deptSlide(s);
      else if (s.type === "prog") progSlides(s);
      else if (s.type === "end") endSlide(s);
    }
    // Shrink text that doesn't fit rather than cut it off.
    const shrink = (box, targets, minPx) => {
      for (let guard = 0; guard < 40 && (box.scrollHeight > box.clientHeight + 1 || box.getBoundingClientRect().top < 0); guard++){
        let changed = false;
        for (const t of targets){ const fs = parseFloat(getComputedStyle(t).fontSize); if (fs > minPx){ t.style.fontSize = (fs - 1) + "px"; changed = true; } }
        if (!changed) break;
      }
    };
    root.querySelectorAll(".s-prog .desc").forEach(d => shrink(d, [d], 16));
    root.querySelectorAll(".s-prog .info").forEach(info => {
      const slide = info.closest(".slide");
      for (let g = 0; g < 20 && info.getBoundingClientRect().top < slide.getBoundingClientRect().top + 40; g++){
        const d = info.querySelector(".desc"); if (!d) break;
        const fs = parseFloat(getComputedStyle(d).fontSize); if (fs <= 15) break; d.style.fontSize = (fs - 1) + "px";
      }
    });
    root.querySelectorAll(".s-dept .wrap ul").forEach(ul => {
      const wrap = ul.closest(".wrap");
      for (let g = 0; g < 30 && wrap.scrollHeight > wrap.clientHeight + 1; g++){
        const fs = parseFloat(getComputedStyle(ul).fontSize); if (fs <= 18) break; ul.style.fontSize = (fs - 1) + "px";
      }
    });
    // Overflow check: report any slide whose content spills out of its frame.
    for (const m of out){
      const n = root.querySelector(`.slide[data-index="${m.index}"]`);
      const bad = [...n.querySelectorAll(".col,.desc,.info,.wrap")].filter(e => e.scrollHeight > e.clientHeight + 2 || e.getBoundingClientRect().bottom > n.getBoundingClientRect().bottom + 1);
      const info = n.querySelector(".info"); const tables = n.querySelector(".tables");
      if (info && info.getBoundingClientRect().top < n.getBoundingClientRect().top) bad.push(info);
      m.overflow = bad.map(e => e.className);
    }
    window.SLIDES = out;
    window.READY = true;
  });
})();
