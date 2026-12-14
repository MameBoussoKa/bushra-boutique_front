/**
 * Galerie « Retours de nos clientes » (page d'accueil).
 *
 * Mettre les captures / photos dans public/images/retours/ puis ajouter une ligne ici :
 *   { image: '/images/retours/retour-01.jpg', alt: 'Message WhatsApp d’une cliente ravie de son encensoir' },
 *
 * Uniquement de vrais retours de clientes. Flouter noms et numéros avant de publier.
 * Pour l'instant : les photos de l'ancienne section « Le meilleur de Bushra » servent d'exemples,
 * à remplacer par les vraies captures des clientes.
 */
const RETOURS_CLIENTES = [
  { image: '/modele_rokhaya.jpg', alt: 'Mabkhara Rokhaya, coupe blanche et pied doré' },
  { image: '/modele_olivia1 (1).jpg', alt: 'Encensoir Olivia en bois sculpté' },
  { image: '/modele_diegbi.png', alt: 'Mabkhara Diég Bi en bois' },
  { image: '/modele_marieme.jpg', alt: 'Encensoir Marieme cuivré' },
  { image: '/modele_oumou.jpg', alt: 'Trio d’encensoirs Oumou roses' },
  { image: '/IMG_5424.PNG', alt: 'Coquillage en céramique et son encens' },
];

export default RETOURS_CLIENTES;

/**
 * Messages écrits de clientes (page À propos, carrousel au-dessus des captures).
 * Uniquement de VRAIS messages, avec l'accord de la cliente :
 *   { text: 'Mon encensoir est magnifique, merci !', author: 'Aïssatou, Dakar' },
 * Tant que la liste est vide, le carrousel ne s'affiche pas.
 */
export const MESSAGES_CLIENTES = [];


/**
 * En attendant les vrais messages de clientes : des messages de la maison,
 * signés Bushra (jamais présentés comme des avis de clientes).
 * Ils disparaissent automatiquement dès que MESSAGES_CLIENTES contient un message.
 */
export const MESSAGES_MAISON = [
  {
    text: 'Chaque encensoir est choisi avec soin pour sublimer votre maison et vos moments de partage.',
    author: 'Bushra Machallah',
  },
  {
    text: 'Votre avis compte : envoyez-nous vos photos et vos messages sur WhatsApp, nous serons ravis de les partager ici.',
    author: 'L’équipe Bushra',
  },
  {
    text: 'Thiouraye, gowé, encensoirs… l’art des senteurs sénégalaises, réinventé pour votre maison.',
    author: 'Bushra Machallah',
  },
];
