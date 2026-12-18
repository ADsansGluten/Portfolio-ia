import { LANG } from '../utils/i18n.js';

/**
 * Arbre de compétences en 3D (arbre.html) affiché dans la section Compétences, dans un cadre isolé.
 * - La molette au-dessus de l'arbre fait défiler la page (relayée à Lenis).
 * - « Voir la fiche du projet » ouvre la fiche dans le portfolio.
 * - L'arbre ne se dessine que lorsqu'il est à l'écran (économie de batterie).
 * - Plan B : si la 3D ne démarre pas (WebGL absent, CDN bloqué), on réaffiche l'ancienne carte 2D.
 */
export function initSkills3d({ lenis, onOpenProject, fallback }) {
  const box = document.getElementById('skills3d');
  const frame = box && box.querySelector('iframe');
  const classic = document.getElementById('skills-classic');
  let ready = false, done = false;
  const useClassic = () => {
    if (done) return; done = true;
    if (box) box.hidden = true;
    if (classic) classic.hidden = false;
    fallback();
  };
  if (!frame) return useClassic();

  frame.dataset.lang = LANG;
  const b64 = document.getElementById('arbre-b64'); // version « fichier unique » : la page de l'arbre est incrustée
  if (b64) frame.srcdoc = new TextDecoder().decode(Uint8Array.from(atob(b64.textContent.trim()), (c) => c.charCodeAt(0)));
  else frame.src = 'arbre.html?embed=1&lang=' + LANG;

  const send = (m) => { try { frame.contentWindow.postMessage(m, '*'); } catch {} };
  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (ready) send({ type: 'arbre-visible', v: visible }); }, { threshold: 0.2 }).observe(box);

  window.addEventListener('message', (e) => {
    if (e.source !== frame.contentWindow || !e.data) return;
    const { type } = e.data;
    if (type === 'arbre-ready') { ready = true; send({ type: 'arbre-visible', v: visible }); }
    else if (type === 'arbre-nogl') useClassic();
    else if (type === 'arbre-open' && e.data.slug) onOpenProject(e.data.slug);
    else if (type === 'arbre-wheel') {
      const dy = +e.data.dy || 0;
      if (lenis) lenis.scrollTo(lenis.targetScroll + dy); else window.scrollBy(0, dy);
    }
  });
  frame.addEventListener('load', () => setTimeout(() => { if (!ready) useClassic(); }, 2500));

  // Le curseur personnalisé du site ne suit pas la souris dans le cadre : on le cache, l'arbre a son curseur normal
  const cur = document.getElementById('cursor');
  if (cur) {
    frame.addEventListener('mouseenter', () => { cur.style.opacity = 0; });
    frame.addEventListener('mouseleave', () => { cur.style.opacity = 1; });
  }
}
