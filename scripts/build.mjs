// Builds the app from src/ into dist/ (index.html, sw.js, i18n.json).
// The files in src/css and src/js are joined in the order of their names, exactly as written,
// so moving code between files never changes what the browser runs.
// Usage: node scripts/build.mjs [--stamp=VALUE]   (VALUE replaces the build time; used by tests)
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { execFileSync } from 'child_process';
import os from 'os';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'dist');
const arg = (k) => (process.argv.find((a) => a.startsWith('--' + k + '=')) || '').split('=').slice(1).join('=');

const fail = (msg) => { console.error('::error::' + msg); process.exit(1); };
const read = (p) => fs.readFileSync(path.join(SRC, p), 'utf8');
const list = (dir, ext) => fs.readdirSync(path.join(SRC, dir)).filter((f) => f.endsWith(ext)).sort();

/* build time in Morocco, e.g. 2026-11-07 10:15 */
function stampNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}
const STAMP = arg('stamp') || stampNow();
const CACHE = arg('cache') || String(Math.floor(Date.now() / 1000));

/* ---- join the parts ---- */
const cssFiles = list('css', '.css'), jsFiles = list('js', '.js');
const css = cssFiles.map((f) => read('css/' + f)).join('');
const parts = jsFiles.map((f) => ({ f, t: read('js/' + f) }));
/* the lessons' translations (LTR, about a sixth of the app) leave index.html: each language gets its own file, ltr/<lang>.json,
   loaded only when a reader of that language opens a lesson. Arabic readers never download them. */
const LTR_OUT = {};
for (const p of parts) {
  const b = p.t.indexOf('/*LTR-BEGIN*/'), e = p.t.indexOf('/*LTR-END*/');
  if (b < 0 || e < 0) continue;
  const region = p.t.slice(b + 13, e);
  let LTR;
  try { LTR = vm.runInNewContext('const LTR={};' + region + ';LTR', {}); } catch (er) { fail(`src/js/${p.f}: the lessons' translations could not be read: ${er.message}`); }
  for (const [l, o] of Object.entries(LTR)) LTR_OUT[l] = JSON.stringify(o);
  p.t = p.t.slice(0, b + 13) + '\n' + p.t.slice(e);
}
/* the long per-language texts (salat and wudu khushu, the khushu screen, the umrah guide) leave index.html the same way:
   their Arabic stays in the app, every other language goes to l10n/<lang>.json, loaded with that language's interface. */
const L10N_NAMES = ['SLH', 'WDH', 'KHD', 'UMRAH_X'], L10N_OUT = {};
function literalEnd(t, i) { // i at '{'; returns the index after the matching '}' (strings and escapes respected)
  let d = 0, q = null;
  for (let j = i; j < t.length; j++) {
    const c = t[j];
    if (q) { if (c === '\\') { j++; continue } if (c === q) q = null; continue }
    if (c === '"' || c === "'" || c === '`') { q = c; continue }
    if (c === '{') d++; else if (c === '}') { d--; if (!d) return j + 1 }
  }
  return -1;
}
for (const name of L10N_NAMES) {
  const p = parts.find((x) => x.t.includes('const ' + name + '={'));
  if (!p) fail('l10n: const ' + name + ' not found');
  const b = p.t.indexOf('const ' + name + '={') + name.length + 7, e = literalEnd(p.t, b);
  if (e < 0) fail('l10n: the object ' + name + ' in src/js/' + p.f + ' is not closed');
  let o; try { o = vm.runInNewContext('(' + p.t.slice(b, e) + ')', {}); } catch (er) { fail(`src/js/${p.f}: ${name} could not be read: ${er.message}`); }
  const keep = {}; if (o.ar) keep.ar = o.ar;
  for (const [l, v] of Object.entries(o)) if (l !== 'ar') (L10N_OUT[l] = L10N_OUT[l] || {})[name] = v;
  p.t = p.t.slice(0, b) + JSON.stringify(keep) + p.t.slice(e);
}
const js = parts.map((p) => p.t).join('');
const firebase = read('firebase.js');

/* ---- check the code before anything is written ---- */
function where(line) {
  let n = 1;
  for (const p of parts) {
    const lines = p.t.split('\n').length - 1;
    if (line < n + lines + 1) return `src/js/${p.f}, line ${line - n + 1}`;
    n += lines;
  }
  return 'line ' + line;
}
try {
  new vm.Script(js, { filename: 'app.js' });
} catch (e) {
  const m = /app\.js:(\d+)/.exec(e.stack || '');
  fail(`Syntax error in ${m ? where(+m[1]) : 'the app code'}: ${e.message}`);
}
const tmp = path.join(os.tmpdir(), 'murshid-firebase-check.mjs');
fs.writeFileSync(tmp, firebase);
try { execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); }
catch (e) { fail('Syntax error in src/firebase.js: ' + String(e.stderr || e.message).split('\n').slice(0, 5).join(' ')); }

let i18n;
try { i18n = JSON.parse(read('i18n.json')); } catch (e) { fail('src/i18n.json is not valid JSON: ' + e.message); }
for (const [k, v] of Object.entries(i18n)) {
  if (!Array.isArray(v) || v.length < 4) fail(`src/i18n.json: the entry «${k}» needs [en, fr, es, ru, ur]`);
}

/* ---- assemble ---- */
let tpl = read('index.html');
for (const mark of ['/*@css*/', '/*@js*/', '/*@firebase*/']) if (!tpl.includes(mark)) fail('src/index.html lost the marker ' + mark);
/* every picture of the app (il/*.webp) is listed for the offline download, so a new picture is never forgotten */
const IL_ALL = fs.existsSync(path.join(ROOT, 'il')) ? fs.readdirSync(path.join(ROOT, 'il')).filter((f) => f.endsWith('.webp') && !/^(shot|madina_)/.test(f)).map((f) => f.slice(0, -5)).sort() : [];
let html = tpl.replace('/*@css*/', () => css).replace('/*@js*/', () => js).replace('/*@firebase*/', () => firebase);
if (!html.includes("const APP_VER='__BUILD__'")) fail("the code lost const APP_VER='__BUILD__'");
if (!html.includes('/*@ilall*/[]')) fail('the code lost the marker /*@ilall*/[]');
html = html.replace('/*@ilall*/[]', () => JSON.stringify(IL_ALL));
/* every sound and film of the app (dhikr recordings, guidance voices, the Umrah film…) and the long lessons, for the full offline download */
const walk = (d, re) => { const out = []; const p = path.join(ROOT, d); if (!fs.existsSync(p)) return out;
  for (const f of fs.readdirSync(p, { withFileTypes: true })) { const r = d + '/' + f.name; if (f.isDirectory()) out.push(...walk(r, re)); else if (re.test(f.name)) out.push(r); } return out.sort(); };
const MEDIA_ALL = [...walk('adhkar', /\.mp3$/), ...walk('bwv', /\.mp3$/), ...walk('media', /\.mp3$/),
  ...fs.readdirSync(ROOT).filter((f) => /\.(mp3|mp4)$/.test(f)).sort()];
const AUDIO_ALL = walk('audio', /\.(mp3|m4a)$/);
if (html.includes('/*@mediaall*/[]')) html = html.replace('/*@mediaall*/[]', () => JSON.stringify(MEDIA_ALL));
if (html.includes('/*@audioall*/[]')) html = html.replace('/*@audioall*/[]', () => JSON.stringify(AUDIO_ALL));
html = html.replace("const APP_VER='__BUILD__'", `const APP_VER='${STAMP}'`);
let sw = read('sw.js');
if (!sw.includes("const CACHE='murshid-__BUILD__'")) fail("src/sw.js lost const CACHE='murshid-__BUILD__'");
sw = sw.replace("const CACHE='murshid-__BUILD__'", `const CACHE='murshid-${CACHE}'`);
try { new vm.Script(sw, { filename: 'sw.js' }); } catch (e) { fail('Syntax error in src/sw.js: ' + e.message); }

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);
fs.writeFileSync(path.join(OUT, 'sw.js'), sw);
fs.writeFileSync(path.join(OUT, 'i18n.json'), JSON.stringify(i18n));
/* one small file per language (i18n/en.json …): the app loads only the reader's language. Written to dist/ and to the
   repository root, so the deploy workflow commits and uploads them without any change to it. */
const LNS = ['en', 'fr', 'es', 'ru', 'ur'];
for (const dir of [path.join(OUT, 'i18n'), path.join(ROOT, 'i18n')]) {
  fs.mkdirSync(dir, { recursive: true });
  LNS.forEach((l, i) => { const o = {}; for (const [k, v] of Object.entries(i18n)) if (v[i]) o[k] = v[i]; fs.writeFileSync(path.join(dir, l + '.json'), JSON.stringify(o)); });
}
for (const dir of [path.join(OUT, 'ltr'), path.join(ROOT, 'ltr')]) {
  fs.mkdirSync(dir, { recursive: true });
  for (const [l, t] of Object.entries(LTR_OUT)) fs.writeFileSync(path.join(dir, l + '.json'), t);
}
for (const dir of [path.join(OUT, 'l10n'), path.join(ROOT, 'l10n')]) {
  fs.mkdirSync(dir, { recursive: true });
  for (const [l, o] of Object.entries(L10N_OUT)) fs.writeFileSync(path.join(dir, l + '.json'), JSON.stringify(o));
}
const kb = (f) => Math.round(fs.statSync(path.join(OUT, f)).size / 1024) + ' KB';
console.log(`built ${STAMP}: index.html ${kb('index.html')} (${cssFiles.length} css + ${jsFiles.length} js files), sw.js, i18n.json ${kb('i18n.json')} (${Object.keys(i18n).length} entries)`);
