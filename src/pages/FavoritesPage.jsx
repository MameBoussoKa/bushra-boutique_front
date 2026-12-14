import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ProductCard from '../components/ProductCard';
import { api } from '../utils/api';
import { getWishlistItems, useWishlist } from '../utils/wishlist';
import './FavoritesPage.css';

export default function FavoritesPage() {
  const ids = useWishlist();
  const [fetched, setFetched] = useState({});

  // Favoris enregistrés sans fiche locale (ajoutés avant cette version) : on demande au catalogue
  useEffect(() => {
    const local = getWishlistItems();
    const missing = ids.filter((id) => !local[id] && !fetched[id]);
    if (!missing.length) return;
    let current = true;
    Promise.allSettled(missing.map((id) => api.getProduct(id))).then((results) => {
      if (!current) return;
      const found = {};
      results.forEach((result, index) => {
        if (result.status === 'fulfilled' && result.value?.data) found[missing[index]] = result.value.data;
      });
      if (Object.keys(found).length) setFetched((prev) => ({ ...prev, ...found }));
    });
    return () => {
      current = false;
    };
  }, [ids, fetched]);

  const local = getWishlistItems();
  const products = ids.map((id) => local[id] || fetched[id]).filter(Boolean);

  return (
    <div className="simple-page favorites-page">
      <PageBanner
        image="/modele_oumou.jpg"
        position="center 50%"
        eyebrow="Mes coups de cœur"
        title="Mes favoris"
        slogan="Les pièces qui vous ont séduit, gardées précieusement pour plus tard"
      />

      <div className="container favorites-page__body">
        {products.length > 0 ? (
          <>
            <p className="favorites-page__count">
              {products.length} produit{products.length > 1 ? 's' : ''} dans vos favoris
            </p>
            <div className="favorites-page__grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="favorites-page__empty">
            <span className="favorites-page__empty-icon"><Heart size={30} strokeWidth={1.3} /></span>
            <h2>Aucun favori pour le moment</h2>
            <p>Touchez le cœur sur un produit pour le retrouver ici.</p>
            <Link to="/produits" className="btn btn--primary">
              Découvrir la boutique <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
