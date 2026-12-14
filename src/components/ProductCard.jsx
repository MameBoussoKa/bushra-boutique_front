import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Flame, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getImageUrl, formatPrice } from '../utils/api';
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
          <span className="product-card__price">{formatPrice(price)}</span>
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

      <button
        type="button"
        className={`product-card__cart-btn${added ? ' product-card__cart-btn--added' : ''}`}
        onClick={handleAddToCart}
        aria-label={needsProductPage ? `Choisir ${product.name}` : `Ajouter ${product.name} au panier`}
      >
        {added ? <Check size={17} strokeWidth={2} /> : <ShoppingBag size={17} strokeWidth={1.7} />}
      </button>
    </article>
  );
}
