// Génère un portfolio en UN SEUL fichier HTML (sans npm ni serveur) à partir des sources.
// Usage : node scripts/build-single.mjs         →   dist-single/index.html  (tout est incrusté, jeu Mr Ybot compris)
//         node scripts/build-single.mjs --web   →   dist-web/ (page légère + ybot/ chargé au clic) pour GitHub Pages
// Si esbuild est installé (npm i esbuild, ou variable ESBUILD=/chemin/vers/esbuild), JS et CSS sont minifiés : aucun changement visuel.
// GSAP, Lenis et Three.js sont chargés depuis des CDN au moment de l'ouverture de la page.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, copyFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const WEB = process.argv.includes('--web');
const OUT = WEB ? 'dist-web' : 'dist-single';
let esbuild = null;
try { esbuild = createRequire(import.meta.url)(process.env.ESBUILD || 'esbuild'); } catch { /* pas de minification */ }
const minJs = (code) => (esbuild ? esbuild.transformSync(code, { loader: 'js', minify: true, target: 'es2020' }).code : code);
const minCss = (code) => (esbuild ? esbuild.transformSync(code, { loader: 'css', minify: true }).code : code);

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const ORDER = ['utils/env', 'utils/split', 'data/en', 'utils/i18n', 'data/content', 'modules/preloader', 'modules/cursor', 'modules/kinetic',
  'modules/interactions', 'modules/skills', 'modules/ybot', 'modules/projects', 'modules/skills3d', 'modules/timeline', 'modules/certs', 'modules/terminal',
  'modules/easter', 'modules/contact', 'modules/linkedin', 'modules/hero', 'main'];

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

let js = ORDER.map((f) => {
  let s = read(`src/${f}${f === 'main' ? '' : ''}.js`);
  s = s.replace(/^import\s[^\n]*;\s*$/gm, '');           // imports locaux / npm → supprimés (globaux CDN)
  s = s.replace(/^export\s+(default\s+)?/gm, '');         // plus de modules : tout est dans un seul scope
  if (f === 'modules/hero') s = s.replace("import('three')", `import('${THREE_URL}')`);
  if (f === 'main') s = s.replace(/import\('\.\/modules\/hero\.js'\)\.then\(\(m\) => m\.initHero\(([^)]*\)[^)]*)\)\);/, 'initHero($1);')
    .replace("() => import('./modules/hero.js').then((m) => m.initHero(document.getElementById('hero-canvas')))", "() => initHero(document.getElementById('hero-canvas'))");
  return `/* ───── ${f} ───── */\n${s}`;
}).join('\n');

const IMAGES = ['ybot-shot', 'recrutia-shot', 'aws-briefing-architecture', 'aws-badge-cloud-101', 'aws-cloud-economics', 'windows-hardening-cover', 'windows-hardening-controle'];
for (const n of IMAGES) {
  if (WEB) continue; // version web : les images restent des fichiers (ybot/NAME.webp), chargés à la demande → page bien plus légère
  const shot = readFileSync(new URL(`../public/ybot/${n}.webp`, import.meta.url)).toString('base64');
  js = js.replace(`'ybot/${n}.webp'`, `'data:image/webp;base64,${shot}'`);
}

const css = minCss(read('src/styles/main.css'));
const fav = 'data:image/svg+xml,' + encodeURIComponent(read('public/favicon.svg').trim());

let html = read('index.html')
  .replace(/<link rel="icon"[^>]*>/, () => `<link rel="icon" href="${fav}" type="image/svg+xml" />`)
  .replace('</head>', () => `<style>\n${css}\n</style>\n</head>`)
  .replace('<script type="module" src="/src/main.js"></script>', () => `
  <!-- Bibliothèques (CDN). Si elles échouent, le site reste lisible en version sobre. -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js"></script>
  <script>window.__noGsap = !(window.gsap && window.ScrollTrigger);</script>
  <script type="module">
${minJs(js)}
  </script>`);

// Portrait : incrusté en base64 pour rester un seul fichier
const MIME = { jpg: 'image/jpeg', webp: 'image/webp', png: 'image/png' };
html = html.replace(/src="((?:li\/)?[\w.-]+\.(?:jpg|webp|png))"/g, (m, f) => {
  const u = new URL('../public/' + f, import.meta.url);
  if (!existsSync(u)) return m;
  return `src="data:${MIME[f.split('.').pop()]};base64,${readFileSync(u).toString('base64')}"`;
});

// Jeu Mr Ybot (Go → WebAssembly)
{
  const rtSrc = readFileSync(new URL('../public/ybot/wasm_exec.js', import.meta.url), 'utf8');
  const rt = minJs(rtSrc);
  if (rt.includes('</script')) throw new Error('wasm_exec.js contient </script');
  execFileSync(process.execPath, [new URL('./build-arbre.mjs', import.meta.url).pathname], { stdio: 'inherit' }); // arbre de compétences 3D (arbre.html)
  if (!WEB) { // fichier unique : l'arbre est incrusté (base64) et chargé dans le cadre via srcdoc
    const arbre = readFileSync(new URL('../dist-web/arbre.html', import.meta.url)).toString('base64');
    html = html.replace('</body>', () => `<script type="text/plain" id="arbre-b64">${arbre}</script>\n</body>`);
  }
  if (WEB) {
    // Page légère : le jeu (≈0,8 Mo) n'est téléchargé qu'au clic sur « Tester le jeu ici »
    mkdirSync(new URL('../dist-web/ybot/', import.meta.url), { recursive: true });
    for (const n of IMAGES) copyFileSync(new URL(`../public/ybot/${n}.webp`, import.meta.url), new URL(`../dist-web/ybot/${n}.webp`, import.meta.url));
    // Fichiers servis à la racine du site (référencement et aperçu de partage)
    for (const f of ['robots.txt', 'sitemap.xml', 'og-image.jpg', 'favicon.svg', 'adrien.jpg']) {
      if (existsSync(new URL(`../public/${f}`, import.meta.url))) copyFileSync(new URL(`../public/${f}`, import.meta.url), new URL(`../dist-web/${f}`, import.meta.url));
    }
    writeFileSync(new URL('../dist-web/ybot/wasm_exec.js', import.meta.url), rt);
    copyFileSync(new URL('../public/ybot/ybot.wasm.gz', import.meta.url), new URL('../dist-web/ybot/ybot.wasm.gz', import.meta.url));
  } else {
    const wasm = readFileSync(new URL('../public/ybot/ybot.wasm.gz', import.meta.url)).toString('base64');
    html = html.replace('</body>', () => `<script type="text/plain" id="ybot-runtime">${rt}</script>\n<script type="application/octet-stream" id="ybot-wasm">${wasm}</script>\n</body>`);
  }
}

mkdirSync(new URL(`../${OUT}/`, import.meta.url), { recursive: true });
writeFileSync(new URL(`../${OUT}/index.html`, import.meta.url), html);
// Garde-fou : le script concaténé doit être un module valide (détecte les doublons d'identifiants entre fichiers)
{
  const tmp = new URL(`../${OUT}/_check.mjs`, import.meta.url);
  writeFileSync(tmp, js.replace(/import\('https:[^']+'\)/g, 'null'));
  const r = spawnSync(process.execPath, ['--check', tmp.pathname], { encoding: 'utf8' });
  if (r.status !== 0) { console.error('ERREUR : le script unique est invalide\n' + r.stderr); process.exit(1); }
  rmSync(tmp);
}
console.log(`OK ${OUT}/index.html`, (html.length / 1024).toFixed(0) + ' Ko', esbuild ? '(minifié)' : '(non minifié : esbuild absent)');
