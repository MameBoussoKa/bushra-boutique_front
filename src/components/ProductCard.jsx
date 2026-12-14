import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Flame, ShoppingBag, Check, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getImageUrl, formatPrice } from '../utils/api';
import { whatsappLink } from '../utils/shop';
import { rememberWishlistItem, toggleWishlist, useWishlist } from '../utils/wishlist';
import './ProductCard.css';

/**
 * Carte produit épurée : l'image avec un « j'aime » en haut à droite,
 * puis le nom, le prix et un bouton panier.
 */
export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const navigate = useNavigate();
  const isFavorite = useWishlist().includes(product.id);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (isFavorite) rememberWishlistItem(product);
  }, [isFavorite, product]);

  const mainImage = product.images?.[0]?.url || product.primary_image || product.image_url;
  const imgSrc = mainImage ? getImageUrl(mainImage) : null;
  const price = Number(product.base_price || product.price || 0);
  const productUrl = `/produits/${product.id}`;
  // Produit à plusieurs variantes : le choix se fait sur la fiche
  const needsProductPage = (product.variants?.length ?? 0) > 1;
  // Prix communiqué sur demande : on commande directement sur WhatsApp
  const onRequest = !!product.price_on_request;

  const handleFavorite = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlist(product.id, product);
  };

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (needsProductPage) {
      navigate(productUrl, { state: { product } });
      return;
    }
    dispatch({
      type: 'ADD_ITEM',
      item: {
        productId: product.id,
        variantId: product.variants?.[0]?.id || null,
        name: product.name,
        price,
        image: mainImage,
        quantity: 1,
      },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="product-card">
      <Link to={productUrl} state={{ product }} className="product-card__link">
        <span className="product-card__media">
          {imgSrc ? (
            <img src={imgSrc} alt={product.name} className="product-card__image" loading="lazy" />
          ) : (
            <span className="product-card__placeholder">
              <Flame size={32} strokeWidth={1.2} />
            </span>
          )}
        </span>
        <span className="product-card__details">
          <span className="product-card__title">{product.name}</span>
          <span className={`product-card__price${onRequest ? ' product-card__price--request' : ''}`}>
            {onRequest ? 'Prix sur demande' : formatPrice(price)}
          </span>
        </span>
      </Link>

      <button
        type="button"
        className={`product-card__fav-btn${isFavorite ? ' product-card__fav-btn--active' : ''}`}
        onClick={handleFavorite}
        aria-label={isFavorite ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
        aria-pressed={isFavorite}
      >
        <Heart size={16} strokeWidth={1.7} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>

      {onRequest ? (
        <a
          href={whatsappLink(`Bonjour, je souhaite commander « ${product.name} ». Pouvez-vous m'indiquer le prix ?`)}
          target="_blank"
          rel="noreferrer"
          className="product-card__cart-btn product-card__cart-btn--whatsapp"
          aria-label={`Commander ${product.name} sur WhatsApp`}
        >
          <MessageCircle size={17} strokeWidth={1.7} />
        </a>
      ) : (
        <button
          type="button"
          className={`product-card__cart-btn${added ? ' product-card__cart-btn--added' : ''}`}
          onClick={handleAddToCart}
          aria-label={needsProductPage ? `Choisir ${product.name}` : `Ajouter ${product.name} au panier`}
        >
          {added ? <Check size={17} strokeWidth={2} /> : <ShoppingBag size={17} strokeWidth={1.7} />}
        </button>
      )}
    </article>
  );
}
