import { CERTS } from '../data/content.js';
import { tr } from '../utils/i18n.js';

/** Grille des badges et certifications (obtenus puis en cours). */
export function initCerts() {
  const ul = document.getElementById('certs-list');
  if (!ul) return;
  ul.innerHTML = CERTS.map((c) => `
    <li class="cert${c.image ? ' cert--wide' : ''}" data-status="${c.status}">
      ${c.image ? `<img class="cert__img" src="${c.image}" alt="${tr(c.imageAlt || '')}" loading="lazy" decoding="async" />` : ''}
      <p class="cert__status mono"><span class="cert__dot" aria-hidden="true"></span>${{ done: tr('Obtenu'), wip: tr('En cours'), soon: tr('À venir') }[c.status]}</p>
      <h3 class="cert__title">${c.title}</h3>
      <p class="cert__issuer mono">${c.issuer}</p>
      ${c.date ? `<p class="cert__date mono">${tr(c.date)}</p>` : ''}
      ${c.href ? `<a class="cert__link mono" href="${c.href}" target="_blank" rel="noopener noreferrer" data-cursor="link">${tr('Vérifier le badge')} ↗</a>` : ''}
    </li>`).join('');
}
