/** Univers de la boutique : cercles de l'accueil et menu mobile. */
// Cercles des univers : chacun fait tourner ses propres photos (aucune photo partagée
// entre deux cercles, donc jamais deux fois la même image à l'écran).
export const CATEGORY_CARDS = [
  { name: 'Encensoirs', slug: 'encensoirs', images: ['/images/produits/bushra-71.jpg', '/images/produits/bushra-70.jpg', '/images/produits/bushra-72.jpg'] },
  { name: 'Thiouraye Royal', slug: 'thiouraye', images: ['/images/produits/bushra-34.jpg', '/images/produits/bushra-36.jpg'] },
  { name: 'Gowé Sénégalais', slug: 'gowe', images: ['/images/produits/bushra-40.jpg'] },
  { name: 'Brumes & Sprays', slug: 'sprays', images: ['/images/produits/bushra-33.jpg'] },
  { name: 'Paniers & Vétiver', slug: 'maison', images: ['/panier_thiep.jpg'] },
  { name: 'Coffrets Prestige', slug: 'coffrets', images: ['/images/produits/bushra-35.jpg', '/images/produits/bushra-06.jpg'] },
  { name: 'Artisanat d’Art', slug: 'artisanat', images: ['/images/produits/bushra-49.jpg', '/images/produits/bushra-20.jpg'] },
  { name: 'Céramiques', slug: 'ceramiques', images: ['/images/produits/bushra-50.jpg', '/images/produits/bushra-67.jpg', '/images/produits/bushra-73.jpg'] },
  { name: 'Mabkharas Bois', slug: 'bois', images: ['/images/produits/bushra-42.jpg', '/images/produits/bushra-02.jpg'] },
].map((category) => ({ ...category, link: `/produits?category=${category.slug}` }));
