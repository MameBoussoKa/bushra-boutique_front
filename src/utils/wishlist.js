import { useEffect, useState } from 'react';

/** Favoris enregistrés sur l'appareil (liste d'identifiants produits). */
const KEY = 'bushra_wishlist';
// Petite fiche de chaque favori (nom, prix, image) pour afficher la page Favoris
// même quand le catalogue en ligne est indisponible.
const ITEMS_KEY = 'bushra_wishlist_items';
const EVENT = 'bushra:wishlist';

export function getWishlistItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(ITEMS_KEY) || '{}');
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

export function getWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function snapshot(id, product) {
  return {
    id,
    name: product.name,
    base_price: Number(product.base_price || product.price || 0),
    primary_image: product.images?.[0]?.url || product.primary_image || product.image_url || null,
    variants: product.variants,
    price_on_request: !!product.price_on_request,
    category_name: product.category_name,
  };
}

/** Complète la fiche locale d'un favori déjà enregistré (favoris ajoutés avant cette version). */
export function rememberWishlistItem(product) {
  if (!product?.id || !getWishlist().includes(product.id)) return;
  const items = getWishlistItems();
  if (items[product.id]) return;
  items[product.id] = snapshot(product.id, product);
  try {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch {
    /* stockage indisponible : on ignore */
  }
}

export function toggleWishlist(id, product) {
  const saved = getWishlist();
  const updated = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
  const items = getWishlistItems();
  if (updated.includes(id) && product) {
    items[id] = snapshot(id, product);
  } else if (!updated.includes(id)) {
    delete items[id];
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(updated));
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch {
    /* stockage indisponible : on ignore */
  }
  window.dispatchEvent(new Event(EVENT));
  return updated.includes(id);
}

/** Liste des favoris, mise à jour en direct (même onglet et autres onglets). */
export function useWishlist() {
  const [ids, setIds] = useState(getWishlist);
  useEffect(() => {
    const sync = () => setIds(getWishlist());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return ids;
}
