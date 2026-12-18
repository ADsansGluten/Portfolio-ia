// Construit dist-web/arbre.html (test : arbre de compétences en 3D) à partir de scripts/arbre/template.html.
// Les compétences et projets sont lus dans src/data/content.js, en français et en anglais,
// pour que l'arbre reste toujours synchronisé avec la carte du portfolio.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
globalThis.localStorage = { getItem: () => null, setItem() {} };

async function load(lang) {
  globalThis.location = { search: '?lang=' + lang };
  const c = await import(new URL('src/data/content.js', root).href);
  return {
    cats: Object.fromEntries(Object.entries(c.SKILLS.categories).map(([k, v]) => [k, { label: v.label }])),
    skills: c.SKILLS.nodes.map(({ id, label, cat, level, levelFr, projects }) => ({ id, label, cat, level, levelFr: levelFr || level, projects })),
    projects: c.PROJECTS.map((p) => ({ slug: p.slug, title: p.short || p.title, full: p.title })),
  };
}

// Chaque langue dans son propre processus : i18n.js fixe la langue une seule fois au chargement.
if (process.argv[2] === '--dump') { console.log(JSON.stringify(await load(process.argv[3]))); process.exit(0); }
const dump = (lang) => JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--dump', lang], { encoding: 'utf8' }));
const data = { fr: dump('fr'), en: dump('en') };
const html = readFileSync(new URL('scripts/arbre/template.html', root), 'utf8')
  .replace('/*__DATA__*/null', () => JSON.stringify(data).replace(/</g, '\\u003c'));
mkdirSync(new URL('dist-web/', root), { recursive: true });
writeFileSync(new URL('dist-web/arbre.html', root), html);
console.log(`OK dist-web/arbre.html ${(html.length / 1024).toFixed(0)} Ko (${data.fr.skills.length} compétences, ${data.fr.projects.length} projets)`);
