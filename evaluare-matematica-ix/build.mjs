// Construiește pagina: node build.mjs  →  rezolvari-modele-4-6-7.html
// Formulele sunt randate dinainte cu KaTeX, iar fonturile sunt incluse în fișier,
// deci pagina merge și fără internet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { FORMULAS, MODELS, COMMON_TRAPS, GROUPS } from './content.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const NM = path.join(DIR, 'node_modules');
const OUT = path.join(DIR, 'rezolvari-modele-4-6-7.html');

// ---------- text + matematică
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tex = (s, display = false) => katex.renderToString(s, { displayMode: display, throwOnError: true, strict: false, output: 'html' });
function md(s) {
  const parts = String(s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  return parts.map((p) => {
    if (p.startsWith('$$')) return tex(p.slice(2, -2), true);
    if (p.startsWith('$')) return tex(p.slice(1, -1));
    return esc(p);
  }).join('');
}

// ---------- fonturi incluse
const b64 = (f) => fs.readFileSync(f).toString('base64');
function fontsource(pkg, weights) {
  let css = '';
  for (const w of weights) {
    const src = fs.readFileSync(path.join(NM, '@fontsource', pkg, `${w}.css`), 'utf8');
    for (const block of src.match(/@font-face\s*{[^}]+}/g)) {
      const m = block.match(/url\(\.\/files\/([^)]+?-(latin|latin-ext)-\d+-normal)\.woff2\)/);
      if (!m) continue;
      const data = b64(path.join(NM, '@fontsource', pkg, 'files', m[1] + '.woff2'));
      css += block.replace(/src:[^;]+;/, `src: url(data:font/woff2;base64,${data}) format('woff2');`) + '\n';
    }
  }
  return css;
}
function katexCss() {
  const css = fs.readFileSync(path.join(NM, 'katex/dist/katex.min.css'), 'utf8');
  return css.replace(/src:url\(fonts\/([^)]+)\.woff2\) format\("woff2"\)[^;}]*/g, (_, name) =>
    `src:url(data:font/woff2;base64,${b64(path.join(NM, 'katex/dist/fonts', name + '.woff2'))}) format("woff2")`);
}

// ---------- desen în reper (pe pătrățelele caietului)
function fig(spec) {
  const [x0, x1, y0, y1] = spec.v;
  const xr = x1 - x0, yr = y1 - y0;
  const u = Math.min(28, 300 / xr);
  const pad = 14;
  const W = xr * u + pad * 2, H = yr * u + pad * 2;
  const X = (x) => pad + (x - x0) * u, Y = (y) => pad + (y1 - y) * u;
  const step = xr > 12 ? 2 : 1;
  let s = '';
  for (let x = Math.ceil(x0); x <= x1; x++) s += `<line class="g" x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}"/>`;
  for (let y = Math.ceil(y0); y <= y1; y++) s += `<line class="g" x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}"/>`;
  if (y0 <= 0 && y1 >= 0) s += `<line class="ax" x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}"/>`;
  if (x0 <= 0 && x1 >= 0) s += `<line class="ax" x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}"/>`;
  if (y0 <= 0 && y1 >= 0) for (let x = Math.ceil(x0); x <= x1; x += 1) if (x && x % step === 0 && x !== x1) s += `<text class="tk" x="${X(x)}" y="${Y(0) + 13}" text-anchor="middle">${x}</text>`;
  if (x0 <= 0 && x1 >= 0) for (let y = Math.ceil(y0); y <= y1; y++) if (y && y !== y1 && y !== y0) s += `<text class="tk" x="${X(0) - 5}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`;
  const P = Object.fromEntries((spec.pts || []).map(([n, x, y, d]) => [n, { x, y, d }]));
  // dreptele a x + b y + c = 0, tăiate la marginile desenului
  (spec.lines || []).forEach(([a, b, c, lab, t = 0.88, side = 'r']) => {
    const hits = [];
    if (Math.abs(b) > 1e-9) for (const x of [x0, x1]) { const y = (-c - a * x) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) hits.push([x, y]); }
    if (Math.abs(a) > 1e-9) for (const y of [y0, y1]) { const x = (-c - b * y) / a; if (x >= x0 - 1e-9 && x <= x1 + 1e-9) hits.push([x, y]); }
    const uniq = hits.filter((h, i) => hits.findIndex((k) => Math.abs(k[0] - h[0]) + Math.abs(k[1] - h[1]) < 1e-6) === i);
    if (uniq.length < 2) return;
    const [p, q] = uniq.sort((m, n) => m[0] - n[0] || m[1] - n[1]);
    const ref = lab === 'd' || lab === 'OB';
    s += `<line class="${ref ? 'ln ref' : 'ln'}" x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}"/>`;
    if (lab) {
      const lx = X(p[0] + (q[0] - p[0]) * t), ly = Y(p[1] + (q[1] - p[1]) * t);
      const [ox, oy] = side === 'a' ? [0, -9] : side === 'b' ? [0, 18] : [8, 5];
      s += `<text class="lb${ref ? ' ref' : ''}" x="${lx + ox}" y="${ly + oy}" text-anchor="${side === 'r' ? 'start' : 'middle'}">${lab}</text>`;
    }
  });
  for (const [a, b, k] of spec.segs || []) {
    s += `<line class="sg ${k || ''}" x1="${X(P[a].x)}" y1="${Y(P[a].y)}" x2="${X(P[b].x)}" y2="${Y(P[b].y)}"/>`;
  }
  const off = { n: [0, -10, 'middle'], s: [0, 20, 'middle'], e: [10, 5, 'start'], w: [-10, 5, 'end'], ne: [7, -7, 'start'], nw: [-7, -7, 'end'], se: [7, 17, 'start'], sw: [-7, 17, 'end'] };
  for (const [n, { x, y, d }] of Object.entries(P)) {
    const [ox, oy, an] = off[d || 'ne'];
    s += `<circle class="pt" cx="${X(x)}" cy="${Y(y)}" r="4"/><text class="pl" x="${X(x) + ox}" y="${Y(y) + oy}" text-anchor="${an}">${n}</text>`;
  }
  const label = 'Desen în reperul xOy cu punctele ' + Object.entries(P).map(([n, p]) => `${n}(${p.x}, ${p.y})`).join(', ');
  return `<figure class="plot"><svg viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" width="${W.toFixed(0)}" height="${H.toFixed(0)}" role="img" aria-label="${esc(label)}">${s}</svg></figure>`;
}

// ---------- indexuri
const allItems = [];
for (const M of MODELS) {
  for (const it of M.s1) allItems.push({ ...it, model: M.n, sub: 1, label: it.nr });
  for (const g of M.s2) for (const it of g.parts) allItems.push({ ...it, model: M.n, sub: 2, label: `${g.nr} ${it.nr}`, ctx: g.intro });
}
const byId = Object.fromEntries(allItems.map((i) => [i.id, i]));
const short = (id) => `M${byId[id].model} ${byId[id].label}`;
const fUses = {};
for (const it of allItems) for (const f of it.f) (fUses[f] ||= []).push(it.id);
const fName = {};
const fLabel = (id) => fName[id].charAt(0).toLowerCase() + fName[id].slice(1) + (id.startsWith('pa-') ? ' (progresie aritmetică)' : id.startsWith('pg-') ? ' (progresie geometrică)' : '');
for (const g of FORMULAS) for (const f of g.items) fName[f.id] = f.n;
for (const it of allItems) for (const f of it.f) if (!fName[f]) throw new Error(`Formulă necunoscută ${f} la ${it.id}`);
for (const g of COMMON_TRAPS) for (const t of g.items) for (const r of t.refs) if (!byId[r]) throw new Error('Ref necunoscut ' + r);

// ---------- HTML pe bucăți
const truthTable = () => {
  const h = ['p', 'q', '\\rceil p', 'p \\wedge q', 'p \\vee q', 'p \\to q', 'p \\leftrightarrow q'];
  const rows = [[1, 1, 0, 1, 1, 1, 1], [1, 0, 0, 0, 1, 0, 0], [0, 1, 1, 0, 1, 1, 0], [0, 0, 1, 0, 0, 1, 1]];
  return `<div class="scroll"><table class="tt"><thead><tr>${h.map((x) => `<th>${tex(x)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
};

const formulasHtml = FORMULAS.map((g) => `
  <div class="fgroup"><h3>${esc(g.g)}</h3>
  ${g.items.map((f) => `
    <div class="formula" id="f-${f.id}">
      <h4>${esc(f.n)}</h4>
      ${f.tbl ? truthTable() : md(f.m)}
      <p>${md(f.w)}</p>
      ${fUses[f.id] ? `<p class="uses">Folosită la ${fUses[f.id].map((id) => `<a href="#${id}">${short(id)}</a>`).join(', ')}.</p>` : ''}
    </div>`).join('')}
  </div>`).join('');

function checkHtml(it) {
  const c = it.check;
  if (c.t === 'mc') return `<div class="opts" role="group" aria-label="Alege răspunsul">${c.o.map((o, i) => `<button type="button" class="opt" data-i="${i}">${md(o[0])}</button>`).join('')}</div>`;
  if (c.t === 'tf') return `<div class="row"><button type="button" class="opt tf" data-v="1">Adevărată</button><button type="button" class="opt tf" data-v="0">Falsă</button></div>`;
  if (c.t === 'self') return `<div class="row"><button type="button" class="btn self">Am demonstrat singur</button><span class="muted">Scrie demonstrația pe hârtie, apoi compar-o cu rezolvarea.</span></div>`;
  let inner = '';
  if (c.t === 'fields') inner = c.f.map((f, i) => `<label class="fld"><span>${tex(f.l)} =</span><input id="${it.id}-in${i}" autocomplete="off" spellcheck="false" enterkeyhint="done"></label>`).join('');
  if (c.t === 'set') inner = `<label class="fld wide"><span>${tex(c.l)} ∈</span><input id="${it.id}-in0" autocomplete="off" spellcheck="false" placeholder="ex: 4; -1/2" enterkeyhint="done"></label>`;
  if (c.t === 'line') inner = `<label class="fld wide"><span>Ecuația:</span><input id="${it.id}-in0" autocomplete="off" spellcheck="false" placeholder="ex: y = 3x - 1" enterkeyhint="done"></label>`;
  return `<form class="row ans" novalidate>${inner}<button class="btn" type="submit">Verifică</button></form>`;
}

function itemHtml(it) {
  const id = it.id;
  return `
  <article class="ex" id="${id}" data-model="${it.model}" aria-label="Modelul ${it.model}, ${esc(it.label)}">
    <div class="mg"><span class="mn">M${it.model}</span><span class="mp">6p</span></div>
    ${it.ctx ? `<p class="ctx">${md(it.ctx)}</p>` : ''}
    <div class="q">${md(it.q)}</div>
    ${checkHtml(it)}
    <p class="fb" aria-live="polite"></p>
    <div class="tools">
      <button type="button" class="tool" data-p="h" aria-expanded="false" aria-controls="${id}-h">Indiciu</button>
      <button type="button" class="tool" data-p="t" aria-expanded="false" aria-controls="${id}-t">Capcane</button>
      <button type="button" class="tool" data-p="s" aria-expanded="false" aria-controls="${id}-s">Rezolvarea</button>
    </div>
    <div class="panel hint" id="${id}-h" hidden><p><b>Indiciu.</b> ${md(it.hint)}</p></div>
    <div class="panel traps" id="${id}-t" hidden><p><b>Capcane</b></p><ul>${it.traps.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>
    <div class="panel sol" id="${id}-s" hidden>
      <ol class="steps">${it.steps.map((x) => `<li>${md(x)}</li>`).join('')}</ol>
      ${it.fig ? fig(it.fig) : ''}
      <p class="final"><b>Răspuns:</b> ${md(it.ans)}</p>
      ${it.note ? `<p class="note">${md(it.note)}</p>` : ''}
      <p class="uses">${it.f.length > 1 ? 'Formule folosite' : 'Formula folosită'}: ${it.f.map((f) => `<a href="#f-${f}">${esc(fLabel(f))}</a>`).join(', ')}.</p>
    </div>
  </article>`;
}

// exercițiile grupate pe poziție: I.1 din M4, M6, M7, apoi I.2 și tot așa
const order = [];
for (const it of allItems) if (!order.includes(it.label)) order.push(it.label);
const gid = (k) => 'g-' + k.replace(/[ .)]+/g, '-').replace(/-$/, '');
for (const k of order) if (!GROUPS[k]) throw new Error('Grup fără titlu ' + k);
const subHtml = (sub, title, pts) => {
  const keys = order.filter((k) => allItems.find((i) => i.label === k).sub === sub);
  return `
  <section class="band" id="subiectul-${sub}">
    <div class="wrap">
      <h2>${title} <span class="pts-h">${pts}</span></h2>
      <nav class="jump" aria-label="Exercițiile din ${title}">${keys.map((k) => `<a href="#${gid(k)}">${k}</a>`).join('')}</nav>
      ${keys.map((k) => `
      <div class="sheet group" id="${gid(k)}">
        <div class="ghead">
          <h3><span class="gnr">${esc(k)}</span> ${esc(GROUPS[k].t)}</h3>
          <p class="method"><b>Metoda.</b> ${md(GROUPS[k].m)}</p>
        </div>
        ${allItems.filter((i) => i.label === k).map(itemHtml).join('')}
      </div>`).join('')}
    </div>
  </section>`;
};
const modelsHtml = subHtml(1, 'Subiectul I', '36 de puncte') + subHtml(2, 'Subiectul al II-lea', '54 de puncte');

const trapsHtml = COMMON_TRAPS.map((g) => `
  <div class="tgroup"><h3>${esc(g.g)}</h3><ul class="tlist">${g.items.map((t) => `<li><p>${md(t.t)}</p><p class="uses">Apare la ${t.refs.map((r) => `<a href="#${r}">${short(r)}</a>`).join(', ')}.</p></li>`).join('')}</ul></div>`).join('');

const scoreRows = MODELS.map((M) => {
  const ids = allItems.filter((i) => i.model === M.n);
  const cell = (i) => `<a class="sq" href="#${i.id}" data-id="${i.id}" title="${esc(short(i.id))}"><span class="sr">${esc(short(i.id))}</span></a>`;
  return `<div class="srow" data-model="${M.n}">
    <span class="sname">Modelul ${M.n}</span>
    <div class="squares"><span class="grp">${ids.filter((i) => i.sub === 1).map(cell).join('')}</span><span class="grp">${ids.filter((i) => i.sub === 2).map(cell).join('')}</span></div>
    <div class="sval"><b class="pts">0</b> / 90 p<span class="nota">nota <b>1,00</b></span></div>
  </div>`;
}).join('');

// date pentru verificare (mesajele sunt deja HTML)
const CHECKS = {};
for (const it of allItems) {
  const c = { ...it.check };
  if (c.o) c.o = c.o.map((o) => (o[1] ? md(o[1]) : null));
  if (c.why) c.why = md(c.why);
  if (c.traps) c.traps = c.traps.map((x) => ({ v: x.v, m: md(x.m) }));
  if (c.f) c.f = c.f.map((f) => ({ a: f.a }));
  if (c.pts) c.pts = c.pts.map(([n, x, y]) => [n, x, y]);
  CHECKS[it.id] = { model: it.model, ...c };
}
const json = JSON.stringify(CHECKS).replace(/</g, '\\u003c');

const fontCss = fontsource('source-sans-3', [400, 600, 700]) + fontsource('caveat', [600, 700]);
const page = fs.readFileSync(path.join(DIR, 'template.html'), 'utf8')
  .replace('/*FONTS*/', () => fontCss)
  .replace('/*KATEX*/', () => katexCss())
  .replace('<!--SCORE-->', () => scoreRows)
  .replace('<!--FORMULAS-->', () => formulasHtml)
  .replace('<!--MODELS-->', () => modelsHtml)
  .replace('<!--TRAPS-->', () => trapsHtml)
  .replace('<!--NEG-->', () => tex('\\rceil p'))
  .replace('<!--NEG2-->', () => tex('\\overline{p}'))
  .replace('/*CHECKS*/', () => json);
fs.writeFileSync(OUT, page);
console.log(`${path.basename(OUT)}: ${(page.length / 1024).toFixed(0)} KB, ${allItems.length} exerciții`);
