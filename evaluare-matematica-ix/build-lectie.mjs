// Construiește lecția de logică: node build-lectie.mjs  →  lectie-logica.html
// Formulele scrise între $...$ în lectie-template.html sunt randate dinainte cu KaTeX,
// iar fonturile sunt incluse în fișier, deci lecția merge și fără internet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const NM = path.join(DIR, 'node_modules');
const b64 = (f) => fs.readFileSync(f).toString('base64');

function fontsource(pkg, weights) {
  let css = '';
  for (const w of weights) {
    const src = fs.readFileSync(path.join(NM, '@fontsource', pkg, `${w}.css`), 'utf8');
    for (const block of src.match(/@font-face\s*{[^}]+}/g)) {
      const m = block.match(/url\(\.\/files\/([^)]+?-(latin|latin-ext)-\d+-normal)\.woff2\)/);
      if (!m) continue;
      css += block.replace(/src:[^;]+;/, `src: url(data:font/woff2;base64,${b64(path.join(NM, '@fontsource', pkg, 'files', m[1] + '.woff2'))}) format('woff2');`) + '\n';
    }
  }
  return css;
}
const katexCss = () => fs.readFileSync(path.join(NM, 'katex/dist/katex.min.css'), 'utf8')
  .replace(/src:url\(fonts\/([^)]+)\.woff2\) format\("woff2"\)[^;}]*/g, (_, n) => `src:url(data:font/woff2;base64,${b64(path.join(NM, 'katex/dist/fonts', n + '.woff2'))}) format("woff2")`);

const tex = (s, d) => katex.renderToString(s, { displayMode: d, throwOnError: true, strict: false });
// randează $...$ doar în afara blocurilor <script> și <style>
const math = (html) => html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/).map((part) =>
  part.startsWith('<script') || part.startsWith('<style') ? part
    : part.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => tex(m, true)).replace(/\$([^$\n]+?)\$/g, (_, m) => tex(m, false))).join('');

const page = math(fs.readFileSync(path.join(DIR, 'lectie-template.html'), 'utf8'))
  .replace('/*FONTS*/', () => fontsource('source-sans-3', [400, 600, 700]) + fontsource('caveat', [700]))
  .replace('/*KATEX*/', () => katexCss());
fs.writeFileSync(path.join(DIR, 'lectie-logica.html'), page);
console.log(`lectie-logica.html: ${(page.length / 1024).toFixed(0)} KB`);
