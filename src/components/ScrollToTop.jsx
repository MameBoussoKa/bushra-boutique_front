import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * À chaque changement de page, on repart du haut (en-tête), instantanément.
 * - Retour / avance du navigateur (POP) : on laisse le navigateur revenir où l'on était.
 * - Lien avec ancre (#section) : on va à l'ancre.
 * - Même page, seul ?page change (pagination Boutique) : la page gère elle-même le défilement.
 * - Clic sur le lien de la page où l'on est déjà : retour en haut aussi.
 */
export default function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef({ pathname, search });

  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = { pathname, search };
    if (navigationType === 'POP') return;
    if (before.pathname === pathname && before.search !== search) return;
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
        return;
      }
    }
    // « instant » : pas de défilement doux (index.css), la page s'ouvre directement en haut
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}
