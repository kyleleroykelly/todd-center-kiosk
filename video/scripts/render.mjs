#!/usr/bin/env node
/* Renders the Career & Workforce Education program slideshow to MP4.

   Usage:  node scripts/render.mjs [en|es|all] [--only <program-id>] [--stills] [--no-motion]

   1. Builds build/deck.<lang>.js from data/programs.json, data/departments.json and
      data/i18n/<lang>.json, with a QR code for every program.
   2. Opens template/slides.html in Chromium (Playwright) and screenshots every slide
      as a transparent layer (build/<lang>/fg/NNN.png).
   3. With ffmpeg: puts each slide's photo underneath (slow zoom), the layer on top and a
      progress bar along the bottom, then joins the slides with cross-fades into
      output/LMC_CWE_Programs_<lang>_1080p.mp4 (H.264, no audio).

   --stills    stop after step 2 and also write full-color previews to build/<lang>/preview/
   --only ID   render just that program's slides (quick check of one program)
   --no-motion photos stay still (faster) */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import os from "node:os";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const QRCode = require("qrcode");
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const readJSON = f => JSON.parse(fs.readFileSync(P(f), "utf8"));

const args = process.argv.slice(2);
const flag = f => args.includes(f);
const opt = f => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };
const langArg = args.find(a => /^(en|es|all)$/.test(a)) || "all";
const LANGS = langArg === "all" ? ["en", "es"] : [langArg];
const ONLY = opt("--only");
const STILLS = flag("--stills");
const MOTION = !flag("--no-motion");

const FPS = 30, FADE = 0.7;
const TIMING = readJSON("data/timing.json");

/* ---------------- 1. deck ---------------- */
async function qr(url){
  return QRCode.toDataURL(url, {errorCorrectionLevel: "M", margin: 1, width: 600, color: {dark: "#02040C", light: "#FFFFFF"}});
}
// First photo in the list that exists (program photo, then its department's, then the title photo).
function photoURL(...files){
  const want = files[0];
  for (const file of files){
    if (file && fs.existsSync(P(file))){
      if (file !== want && want) console.warn(`  ! missing photo ${want} — using ${file}`);
      return "../" + file.split(path.sep).join("/");
    }
  }
  if (want) console.warn(`  ! missing photo ${want} — no photo`);
  return null;
}

async function buildDeck(lang){
  const programs = readJSON("data/programs.json").programs;
  const depts = readJSON("data/departments.json");
  const T = readJSON(`data/i18n/${lang}.json`);
  const en = lang === "en";
  const missing = [];
  const tr = (map, key, fallback, what) => {
    if (en) return fallback;
    if (map && map[key] != null && map[key] !== "") return map[key];
    if (fallback && what !== null && what !== undefined) missing.push(what);
    return fallback;
  };
  const sectionTitle = t => tr(T.sectionTitles, t, t, `section title "${t}"`);
  const credential = c => tr(T.credentials, c, c, `credential "${c}"`);
  const deptName = d => tr((T.departments || {})[d.id], "name", d.name, `department ${d.id}`);

  const shown = depts.order.map(d => ({...d, programs: d.programs.map(id => {
    const p = programs.find(x => x.id === id);
    if (!p) throw new Error(`departments.json lists unknown program "${id}"`);
    return p;
  })}));
  const total = shown.reduce((n, d) => n + d.programs.length, 0);
  const slides = [];
  if (!ONLY) slides.push({type: "title", photo: photoURL(depts.titlePhoto), count: total, depts: shown.map(deptName)});
  for (const d of shown){
    const pname = p => {
      const t = (T.programs || {})[p.id] || {};
      const cred = tr(T.credentialShort, p.credential, (readJSON("data/i18n/en.json").credentialShort || {})[p.credential] || p.credential, `short credential "${p.credential}"`);
      return {name: tr(t, "name", p.name, `${p.id}.name`), cred};
    };
    if (!ONLY) slides.push({type: "dept", id: d.id, name: deptName(d), photo: photoURL(d.photo, depts.titlePhoto), photoFlip: !!d.photoFlip, count: d.programs.length, programs: d.programs.map(pname)});
    for (const p of d.programs){
      if (ONLY && p.id !== ONLY) continue;
      const t = (T.programs || {})[p.id] || {};
      const name = tr(t, "name", p.name, `${p.id}.name`);
      slides.push({
        type: "prog", id: p.id, deptName: deptName(d),
        name, origName: !en && name !== p.name ? p.name : null,
        credential: credential(p.credential),
        tagline: tr(t, "tagline", p.tagline, `${p.id}.tagline`),
        description: tr(t, "description", p.description, `${p.id}.description`),
        totalCredits: p.totalCredits, online: !!p.online, isNew: !!p.isNew,
        newText: p.isNew ? (T.ui.newProgramText || null) : null,
        qr: p.url ? await qr(p.url) : null,
        photo: photoURL(p.photo, d.photo, depts.titlePhoto), photoFlip: !!p.photoFlip,
        sections: (p.sections || []).map((s, i) => ({
          title: sectionTitle(s.title), credits: s.credits,
          statement: s.statement ? tr((t.statements || {}), String(i), s.statement, `${p.id}.statements.${i}`) : null,
          courses: (s.courses || []).map((c, j) => ({num: c.num, credits: c.credits,
            // Official course titles stay in English; descriptive rows (no credits) are translated.
            name: c.credits ? tr(t.courses || {}, `${i}.${j}`, c.name) : tr(t.courses || {}, `${i}.${j}`, c.name, `${p.id}.courses.${i}.${j}`)})),
        })),
        notes: (p.notes || []).map((n, i) => tr(t.notes || {}, String(i), n, `${p.id}.notes.${i}`)),
        careers: (p.careers || []).map((c, i) => ({title: tr(t.careers || {}, String(i), c.title, `${p.id}.careers.${i}`), wage: c.wage})),
        wageSource: p.wageSource ? tr(T.ui, "wageSourceText", p.wageSource) : null,
        outcomes: (p.sections || []).some(s => (s.courses || []).length) ? [] : (p.outcomes || []).slice(0, 8).map((o, i) => tr(t.outcomes || {}, String(i), o, `${p.id}.outcomes.${i}`)),
      });
    }
  }
  if (!ONLY) slides.push({type: "end", qrs: await Promise.all(shown.filter(d => d.url).map(async d => ({label: deptName(d), qr: await qr(d.url)})))});
  if (missing.length){
    console.warn(`  ! ${lang}: ${missing.length} text(s) have no translation and fall back to English:`);
    for (const m of [...new Set(missing)].slice(0, 40)) console.warn("     - " + m);
  }
  fs.mkdirSync(P("build"), {recursive: true});
  fs.writeFileSync(P(`build/deck.${lang}.js`), "window.DECK = " + JSON.stringify({lang, ui: T.ui, slides}) + ";\n");
}

/* ---------------- 2. screenshots ---------------- */
function serve(){
  const types = {".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2", ".webp": "image/webp"};
  const srv = http.createServer((req, res) => {
    const f = path.normalize(P(decodeURIComponent(new URL(req.url, "http://x").pathname)));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); return res.end(); }
    res.writeHead(200, {"content-type": types[path.extname(f).toLowerCase()] || "application/octet-stream"});
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(0, "127.0.0.1", () => r(srv)));
}

async function capture(lang, port){
  const dir = P("build", lang);
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(path.join(dir, "fg"), {recursive: true});
  const browser = await chromium.launch();
  const page = await browser.newPage({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 1});
  page.on("pageerror", e => console.error("  page error:", e.message));
  await page.goto(`http://127.0.0.1:${port}/template/slides.html?lang=${lang}`);
  await page.waitForFunction(() => window.READY === true, null, {timeout: 120000});
  const slides = await page.evaluate(() => window.SLIDES);
  for (const s of slides){
    const loc = page.locator(`.slide[data-index="${s.index}"]`);
    s.fg = path.join(dir, "fg", String(s.index).padStart(3, "0") + ".png");
    await loc.screenshot({path: s.fg, omitBackground: true});
    if (s.overflow && s.overflow.length) console.warn(`  ! slide ${s.index} (${s.type} ${s.id || ""}) text overflows: ${s.overflow.join(", ")}`);
  }
  if (STILLS){
    fs.mkdirSync(path.join(dir, "preview"), {recursive: true});
    await page.goto(`http://127.0.0.1:${port}/template/slides.html?lang=${lang}&preview=1`);
    await page.waitForFunction(() => window.READY === true, null, {timeout: 120000});
    await page.evaluate(() => { document.body.style.padding = "0"; document.body.style.gap = "0"; });
    for (const s of slides){
      const name = `${String(s.index).padStart(3, "0")}-${s.type}${s.id ? "-" + s.id : ""}${s.parts > 1 ? "-p" + s.part : ""}.jpg`;
      await page.locator(`.slide[data-index="${s.index}"]`).screenshot({path: path.join(dir, "preview", name), type: "jpeg", quality: 88});
    }
  }
  await browser.close();
  return slides;
}

/* ---------------- 3. video ---------------- */
function duration(s){
  const t = TIMING[s.type];
  return Math.min(t.max, Math.max(t.min, t.base + t.perLine * (s.weight || 0)));
}
function run(cmd, a){
  return new Promise((res, rej) => {
    const p = spawn(cmd, a, {stdio: ["ignore", "ignore", "pipe"]});
    let err = ""; p.stderr.on("data", d => err += d);
    p.on("close", c => c === 0 ? res() : rej(new Error(`${cmd} failed (${c}):\n${err.slice(-2000)}`)));
  });
}
async function pool(items, n, fn){
  let i = 0;
  await Promise.all(Array.from({length: n}, async () => { while (i < items.length){ const k = i++; await fn(items[k], k); } }));
}

async function segment(s, file){
  const d = s.dur, frames = Math.round(d * FPS);
  const a = ["-y", "-hide_banner", "-loglevel", "error"];
  let graph, inputs = [];
  const bar = `color=c=0xDE1C24:s=1920x8:r=${FPS}:d=${d}[bar]`;
  if (s.photo && s.box){
    const [x, y, w, h] = s.box;
    const src = P(s.photo.replace(/^\.\.\//, ""));
    inputs = ["-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", src, "-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", s.fg];
    const W2 = w * 2, H2 = h * 2;
    const cover = `scale=${W2}:${H2}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W2}:${H2}${s.flip ? ",hflip" : ""}`;
    // Alternate zoom-in and zoom-out from slide to slide.
    const zin = s.index % 2 === 0;
    const z = zin ? `1+0.07*on/${frames}` : `1.07-0.07*on/${frames}`;
    const move = MOTION
      ? `,zoompan=z='${z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=${w}x${h}:fps=${FPS}`
      : `,scale=${w}:${h}:flags=lanczos`;
    graph = `[0:v]${cover}${move},setsar=1[ph];` +
      `color=c=0x001A3D:s=1920x1080:r=${FPS}:d=${d}[bg];[bg][ph]overlay=${x}:${y}:shortest=1[b1];` +
      `[b1][1:v]overlay=0:0:format=auto[b2];${bar};` +
      `[b2][bar]overlay=x='(t/${d}-1)*w':y=1072:eval=frame,format=yuv420p[v]`;
  } else {
    inputs = ["-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", s.fg];
    graph = `color=c=0x001A3D:s=1920x1080:r=${FPS}:d=${d}[bg];[bg][0:v]overlay=0:0:shortest=1[b2];${bar};` +
      `[b2][bar]overlay=x='(t/${d}-1)*w':y=1072:eval=frame,format=yuv420p[v]`;
  }
  await run("ffmpeg", [...a, ...inputs, "-filter_complex", graph, "-map", "[v]", "-frames:v", String(frames),
    "-r", String(FPS), "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-pix_fmt", "yuv420p", file]);
}

async function assemble(lang, slides){
  const dir = P("build", lang, "seg");
  fs.mkdirSync(dir, {recursive: true});
  slides.forEach(s => { s.dur = duration(s); s.seg = path.join(dir, String(s.index).padStart(3, "0") + ".mp4"); });
  const t0 = Date.now();
  let done = 0;
  await pool(slides, Math.max(1, os.cpus().length), async s => {
    await segment(s, s.seg);
    if (++done % 10 === 0 || done === slides.length) process.stdout.write(`  ${lang}: ${done}/${slides.length} slides encoded\n`);
  });
  // Join with cross-fades. Batches keep each ffmpeg graph small; batches are joined the same way.
  const join = async (files, durs, out) => {
    const ins = files.flatMap(f => ["-i", f]);
    let g = "", prev = "[0:v]", off = 0;
    for (let k = 1; k < files.length; k++){
      off += durs[k - 1] - FADE;
      const lbl = k === files.length - 1 ? "[v]" : `[x${k}]`;
      g += `${prev}[${k}:v]xfade=transition=fade:duration=${FADE}:offset=${off.toFixed(3)}${lbl};`;
      prev = lbl;
    }
    if (files.length === 1) g = "[0:v]null[v];";
    await run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", ...ins, "-filter_complex", g.replace(/;$/, ""), "-map", "[v]",
      "-r", String(FPS), "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-pix_fmt", "yuv420p", out]);
    return durs.reduce((a, b) => a + b, 0) - FADE * (files.length - 1);
  };
  const B = 12, parts = [], pdurs = [];
  for (let i = 0; i < slides.length; i += B){
    const chunk = slides.slice(i, i + B), out = path.join(dir, `batch${String(i / B).padStart(2, "0")}.mp4`);
    pdurs.push(await join(chunk.map(s => s.seg), chunk.map(s => s.dur), out)); parts.push(out);
  }
  const joined = path.join(dir, "joined.mp4");
  const total = await join(parts, pdurs, joined);
  fs.mkdirSync(P("output"), {recursive: true});
  const name = ONLY ? `LMC_CWE_${ONLY}_${lang}.mp4` : `LMC_CWE_Programs_${lang.toUpperCase()}_1080p.mp4`;
  const final = P("output", name);
  await run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", joined, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "24",
    "-profile:v", "high", "-level", "4.1", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    "-metadata", `title=Lake Michigan College — Career & Workforce Education programs (${lang})`, final]);
  console.log(`  ${lang}: ${final} — ${slides.length} slides, ${(total / 60).toFixed(1)} min (encoded in ${((Date.now() - t0) / 60000).toFixed(1)} min)`);
  // Slide list with start times, handy for review.
  let t = 0;
  const rows = slides.map((s, k) => { const r = `${fmtTime(t)}\t${s.type}\t${s.id || ""}${s.parts > 1 ? ` (part ${s.part}/${s.parts})` : ""}`; t += s.dur - FADE; return r; });
  fs.writeFileSync(final.replace(/\.mp4$/, ".slides.txt"), rows.join("\n") + "\n");
}
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* ---------------- main ---------------- */
const srv = await serve();
try {
  for (const lang of LANGS){
    console.log(`[${lang}] building deck`);
    await buildDeck(lang);
    console.log(`[${lang}] capturing slides`);
    const slides = await capture(lang, srv.address().port);
    console.log(`[${lang}] ${slides.length} slides captured`);
    if (!STILLS) await assemble(lang, slides);
  }
} finally { srv.close(); }
