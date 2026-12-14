import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';
import { api } from '../utils/api';
import { PHOTO_CATALOG } from '../utils/catalog';
import ProductCard from '../components/ProductCard';
import RETOURS_CLIENTES from '../data/retoursClientes';
import './HomePage.css';
import './HomeRefresh.css';

import { CATEGORY_CARDS } from '../data/univers';

// Onglets de la section produits (modèle)
const PRODUCT_TABS = [
  { id: 'nouveautes', label: 'Nouveautés' },
  { id: 'meilleures-ventes', label: 'Meilleures ventes' },
  { id: 'coups-de-coeur', label: 'Coups de cœur' },
];

// High-fidelity fallback catalog items (ensures 100% visual completion when backend is offline)
const FALLBACK_BEST_SELLERS = [
  {
    id: 'fb-best-1',
    name: 'Djiég bi',
    category_name: 'Modele Djiég bi',
    base_price: 25000,
    // compare_price: 22000,
    avg_rating: 5,
    review_count: 28,
    primary_image: '/encensoir5.png',
    // is_featured: true,
    // countdown: '363 : 18 : 14 : 25',
  },
  {
    id: 'fb-best-2',
    name: 'thiouraye',
    category_name: 'Thiouraye',
    base_price: 12000,
    compare_price: 0,
    avg_rating: 5,
    review_count: 34,
    primary_image: '/images/produits/bushra-34.jpg',
    // is_featured: true,
  },
  {
    id: 'fb-best-3',
    name: ' Céramique',
    category_name: 'Encensoirs',
    base_price: 25000,
    // compare_price: 32000,
    avg_rating: 5,
    review_count: 19,
    primary_image: '/images/produits/bushra-70.jpg',
    // countdown: '363 : 18 : 14 : 25',
  },
  {
    id: 'fb-best-4',
    name: 'Brume Parfumée Nuage Secret',
    category_name: 'Sprays',
    base_price: 8500,
    compare_price: 0,
    avg_rating: 5,
    review_count: 42,
    primary_image: '/images/produits/bushra-33.jpg',
  },
  {
    id: 'fb-best-5',
    name: 'Ensencoirs en argile',
    category_name: 'argile ',
    base_price: 35000,
    // compare_price: 45000,
    avg_rating: 5,
    review_count: 15,
    primary_image: '/images/produits/bushra-68.jpg',
    // countdown: '363 : 18 : 14 : 25',
  },
];

const FALLBACK_NEW_LAUNCHES = [
  {
    id: 'fb-new-1',
    name: 'Encensoir Sculpté Bois & Laiton',
    category_name: 'Encensoirs',
    base_price: 22000,
    compare_price: 0,
    avg_rating: 5,
    review_count: 8,
    primary_image: '/images/produits/bushra-42.jpg',
    is_new: true,
  },
  {
    id: 'fb-new-2',
    name: 'Gowé Supérieur Parfumé aux Épices',
    category_name: 'Gowé',
    base_price: 14000,
    compare_price: 0,
    avg_rating: 5,
    review_count: 12,
    primary_image: '/images/produits/bushra-40.jpg',
    is_new: true,
  },
  {
    id: 'fb-new-3',
    name: 'Spray Ambiance Fleur de Coton',
    category_name: 'Sprays',
    base_price: 8500,
    compare_price: 0,
    avg_rating: 5,
    review_count: 9,
    primary_image: '/images/produits/bushra-33.jpg',
    is_new: true,
  },
  {
    id: 'fb-new-4',
    name: 'Mabkhara Contemporaine Cuivre & Bois',
    category_name: 'Encensoirs',
    base_price: 28000,
    compare_price: 0,
    avg_rating: 5,
    review_count: 14,
    primary_image: '/images/produits/bushra-10.jpg',
    is_new: true,
  },
  {
    id: 'fb-new-5',
    name: 'Panier Vétiver Artisanal Tressé',
    category_name: 'Maison',
    base_price: 15000,
    compare_price: 0,
    avg_rating: 5,
    review_count: 7,
    primary_image: '/paniers-vetiver.png',
    is_new: true,
  },
];

const FALLBACK_FEATURES_ITEMS = [
  {
    id: 'fb-feat-1',
    name: 'Encensoir Mabkhara Dôme Royal',
    category_name: 'Encensoirs',
    base_price: 29000,
    compare_price: 35000,
    avg_rating: 5,
    review_count: 26,
    primary_image: '/images/produits/bushra-08.jpg',
    is_featured: true,
  },
  {
    id: 'fb-feat-2',
    name: 'Thiouraye Traditionnel Souverain',
    category_name: 'Thiouraye',
    base_price: 13500,
    compare_price: 0,
    avg_rating: 5,
    review_count: 31,
    primary_image: '/images/produits/bushra-36.jpg',
    is_featured: true,
  },
  {
    id: 'fb-feat-3',
    name: 'Duo Brumes d’Intérieur Dakar & Almadies',
    category_name: 'Sprays',
    base_price: 16000,
    compare_price: 19000,
    avg_rating: 5,
    review_count: 18,
    primary_image: '/images/produits/bushra-33.jpg',
    is_featured: true,
  },
  {
    id: 'fb-feat-4',
    name: 'Encensoir Minimaliste Porcelaine & Or',
    category_name: 'Encensoirs',
    base_price: 21000,
    compare_price: 0,
    avg_rating: 5,
    review_count: 15,
    primary_image: '/images/produits/bushra-37.jpg',
    countdown: '363 : 18 : 14 : 25',
    is_featured: true,
  },
  {
    id: 'fb-feat-5',
    name: 'Coffret Rituel Complet Bushra',
    category_name: 'Coffrets',
    base_price: 48000,
    compare_price: 58000,
    avg_rating: 5,
    review_count: 22,
    primary_image: '/images/produits/bushra-35.jpg',
    is_featured: true,
  },
];

// « The best of the best » : uniquement des photos de produits, sans détails
const MARQUEE_WORDS = [
  'Bushra Machallah',
  'La révolution des encensoirs',
  '100 % naturel',
  'Fait main au Sénégal',
  'Sans additif chimique',
  'Longue tenue garantie',
  'Encens & Thiouraye de prestige',
  'Artisanat d’art ancestral',
  'Qualité luxe certifiée',
];

function getProductList(response) {
  if (Array.isArray(response?.data?.products)) return response.data.products;
  if (Array.isArray(response?.data)) return response.data;
  return [];
}

function slugify(value = '') {
  return value
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
}

/** Titre de section commun : sur-titre souligné, grand titre, phrase d'accroche. */
function SectionHeading({ eyebrow, title, subtitle, id, light = false }) {
  return (
    <header className={`home-heading${light ? ' home-heading--light' : ''}`} data-reveal>
      {eyebrow && <span className="home-heading__eyebrow">{eyebrow}</span>}
      <h2 className="home-heading__title" id={id}>{title}</h2>
      {subtitle && <p className="home-heading__subtitle">{subtitle}</p>}
    </header>
  );
}

/** Fin de l'animation de la bannière (titre, slogan, bouton) : avant ce moment,
 *  les sections déjà visibles attendent leur tour ; si on fait défiler, elles s'affichent. */
let heroSequenceEndsAt = 0;
// Bannière (≈ 4,3 s) puis cercles (≈ 1,5 s) : les autres sections viennent ensuite
const HERO_SEQUENCE_MS = 4500;

/** Apparition douce des éléments [data-reveal] quand ils entrent à l'écran. */
function useReveal(deps = []) {
  useEffect(() => {
    const elements = document.querySelectorAll('.home-page [data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const timers = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        observer.unobserve(target);
        // Visible dès l'arrivée et sans défilement : on attend la fin de la bannière
        const wait = window.scrollY < 40 ? heroSequenceEndsAt - performance.now() : 0;
        if (wait > 0) timers.push(setTimeout(() => target.classList.add('is-visible'), wait));
        else target.classList.add('is-visible');
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Cercles des univers : défilement automatique en continu (pause au survol ou au toucher,
 * balayage possible au doigt) et changement de photo produit toutes les 4,5 s.
 */
function CategoryCarousel({ categories }) {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;
    const rotation = setInterval(() => setTick((value) => value + 1), 4500);

    // Téléphone et tablette : on avance d'un cercle entier à la fois (jamais de cercle coupé)
    const stepMode = window.matchMedia('(max-width: 900px)');
    const stepTimer = setInterval(() => {
      const track = trackRef.current;
      if (!track || pausedRef.current || !stepMode.matches) return;
      const item = track.querySelector('.home-category');
      if (!item) return;
      const gap = parseFloat(getComputedStyle(track.firstElementChild).columnGap) || 0;
      const itemWidth = item.getBoundingClientRect().width + gap;
      const half = track.scrollWidth / 2;
      if (track.scrollLeft + itemWidth >= half) {
        track.style.scrollBehavior = 'auto';
        track.scrollLeft -= half;
        track.style.scrollBehavior = '';
      }
      track.scrollBy({ left: itemWidth, behavior: 'smooth' });
    }, 3200);

    let frame;
    let last = performance.now();
    const step = (now) => {
      const track = trackRef.current;
      const elapsed = now - last;
      last = now;
      if (track && !pausedRef.current && !stepMode.matches) {
        track.scrollLeft += elapsed * 0.035;
        const half = track.scrollWidth / 2;
        if (track.scrollLeft >= half) track.scrollLeft -= half;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      clearInterval(rotation);
      clearInterval(stepTimer);
      cancelAnimationFrame(frame);
    };
  }, []);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  // La liste est doublée pour un défilement sans fin ; la copie est masquée aux lecteurs d'écran
  const loop = [...categories, ...categories];

  return (
    <div
      className="home-carousel"
      ref={trackRef}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={() => setTimeout(resume, 2500)}
      onFocus={pause}
      onBlur={resume}
    >
      <div className="home-carousel__track">
        {loop.map((category, index) => {
          const isCopy = index >= categories.length;
          const current = (tick + index) % category.images.length;
          return (
            <Link
              to={category.link}
              key={`${category.slug}-${index}`}
              className={`home-category home-category--${category.slug}`}
              style={{ '--i': Math.min(index, 9) }}
              aria-hidden={isCopy || undefined}
              tabIndex={isCopy ? -1 : undefined}
            >
              <span className="home-category__image-wrap">
                {category.images.map((img, imgIndex) => (
                  <img
                    key={img}
                    src={img}
                    alt=""
                    loading="lazy"
                    className={`home-category__image ${category.imgClass ?? ''} ${imgIndex === current ? 'is-current' : ''}`}
                  />
                ))}
              </span>
              <span className="home-category__name">{category.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

const RETOURS_PAR_PAGE = 12;

/** Galerie des retours clientes : mosaïque + agrandissement plein écran. */
function CustomerReviews({ items }) {
  const [visibleCount, setVisibleCount] = useState(RETOURS_PAR_PAGE);
  const [openIndex, setOpenIndex] = useState(null);
  const touchStartX = useRef(null);
  const visibleItems = items.slice(0, visibleCount);
  const isOpen = openIndex !== null;

  useReveal([visibleCount]);

  const close = () => setOpenIndex(null);
  const show = (step) => setOpenIndex((current) => (current + step + items.length) % items.length);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') show(1);
      if (event.key === 'ArrowLeft') show(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const onTouchStart = (event) => { touchStartX.current = event.touches[0].clientX; };
  const onTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const dx = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) show(dx < 0 ? 1 : -1);
  };

  const current = isOpen ? items[openIndex] : null;

  return (
    <section className="home-reviews" aria-labelledby="home-reviews-title">
      <div className="home-best__band home-reviews__band">
        <div className="container">
          <div className="home-reviews__icon" aria-hidden="true" data-reveal>
            <Quote size={26} strokeWidth={1.3} />
          </div>
          <SectionHeading
            id="home-reviews-title"
            eyebrow="Ils nous font confiance"
            title="Retours de nos clientes"
            subtitle="Vos messages et vos photos, notre plus belle fierté"
          />
        </div>
      </div>
      <div className="container">
        <div className="home-reviews__grid">
          {visibleItems.map((item, index) => (
            <button
              type="button"
              key={item.image}
              className="home-reviews__item"
              data-reveal
              style={{ '--stagger': `${(index % 4) * 90}ms` }}
              onClick={() => setOpenIndex(index)}
              aria-label={`Agrandir : ${item.alt}`}
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span className="home-reviews__zoom" aria-hidden="true"><ZoomIn size={20} strokeWidth={1.5} /></span>
            </button>
          ))}
        </div>
        {items.length > visibleCount && (
          <div className="home-reviews__more" data-reveal>
            <button
              type="button"
              className="home-reviews__more-btn"
              onClick={() => setVisibleCount((count) => count + RETOURS_PAR_PAGE)}
            >
              Voir plus de retours
            </button>
          </div>
        )}
      </div>

      {current && (
        <div
          className="home-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Retour client agrandi"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button type="button" className="home-lightbox__close" onClick={close} aria-label="Fermer">
            <X size={26} strokeWidth={1.5} />
          </button>
          {items.length > 1 && (
            <button
              type="button"
              className="home-lightbox__nav home-lightbox__nav--prev"
              onClick={(event) => { event.stopPropagation(); show(-1); }}
              aria-label="Précédent"
            >
              <ChevronLeft size={30} strokeWidth={1.4} />
            </button>
          )}
          <figure className="home-lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img key={current.image} src={current.image} alt={current.alt} />
            <figcaption>{openIndex + 1} / {items.length}</figcaption>
          </figure>
          {items.length > 1 && (
            <button
              type="button"
              className="home-lightbox__nav home-lightbox__nav--next"
              onClick={(event) => { event.stopPropagation(); show(1); }}
              aria-label="Suivant"
            >
              <ChevronRight size={30} strokeWidth={1.4} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

/** Vidéo de fond de la bannière : muette, en boucle ; image fixe si l'on préfère moins d'animations. */
function HeroVideo() {
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (reduceMotion) {
    return <img className="home-hero__video" src="/videos/hero-accueil-poster.jpg" alt="" />;
  }
  return (
    <video
      className="home-hero__video"
      src="/videos/hero-accueil-15s.mp4"
      poster="/videos/hero-accueil-poster.jpg"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
    />
  );
}

export default function HomePage() {
  // Chaque visite de l'accueil rejoue la bannière : les sections attendent sa fin
  useState(() => {
    heroSequenceEndsAt = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : performance.now() + HERO_SEQUENCE_MS;
    return null;
  });
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState(PRODUCT_TABS[0].id);

  useEffect(() => {
    let isCurrent = true;

    Promise.allSettled([
      api.getProducts({ featured: true, limit: 12 }),
      api.getProducts({ limit: 12 }),
      api.getCategories(),
    ]).then(([featuredResult, newResult, categoriesResult]) => {
      if (!isCurrent) return;
      const featured = featuredResult.status === 'fulfilled' ? getProductList(featuredResult.value) : [];
      const latest = newResult.status === 'fulfilled' ? getProductList(newResult.value) : [];
      const categoryList = categoriesResult.status === 'fulfilled' ? categoriesResult.value?.data : [];
      setFeaturedProducts(featured);
      setNewProducts(latest);
      setCategories(Array.isArray(categoryList) ? categoryList : []);
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  // Lien boutique d'un univers (identifiant réel de la catégorie quand elle existe)
  const categoryCards = CATEGORY_CARDS.map((category) => {
    const match = categories.find((item) => (
      item.slug === category.slug || slugify(item.name) === slugify(category.name)
    ));
    return match?.id ? { ...category, link: `/produits?category=${encodeURIComponent(match.id)}` } : category;
  });

  // Produits de l'onglet actif : catalogue en ligne, sinon catalogue de démonstration.
  // Une seule fois chaque photo dans un même onglet.
  const tabProducts = useMemo(() => {
    const lists = {
      nouveautes: newProducts.length ? newProducts : FALLBACK_NEW_LAUNCHES,
      'meilleures-ventes': featuredProducts.length ? featuredProducts : FALLBACK_BEST_SELLERS,
      'coups-de-coeur': [...newProducts, ...featuredProducts].length >= 5
        ? [...featuredProducts, ...newProducts].reverse()
        : FALLBACK_FEATURES_ITEMS,
    };
    // Catalogue de démonstration : on complète chaque onglet avec des photos produits
    // (une tranche différente par onglet) pour avoir une rangée complète de 6.
    const fillers = {
      nouveautes: PHOTO_CATALOG.slice(40),
      'meilleures-ventes': PHOTO_CATALOG.slice(10),
      'coups-de-coeur': PHOTO_CATALOG.slice(25),
    };
    const seenIds = new Set();
    const seenImages = new Set();
    return [...(lists[activeTab] ?? []), ...(fillers[activeTab] ?? [])].filter((product) => {
      const image = product.images?.[0]?.url || product.primary_image || product.image_url || product.id;
      if (seenIds.has(product.id) || seenImages.has(image)) return false;
      seenIds.add(product.id);
      seenImages.add(image);
      return true;
    }).slice(0, 6);
  }, [activeTab, featuredProducts, newProducts]);

  useReveal([activeTab, tabProducts.length]);

  return (
    <main className="home-page">
      {/* 1. BANNIÈRE D'ACCUEIL */}
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__photo" aria-hidden="true">
          <HeroVideo />
        </div>
        <div className="home-hero__veil" aria-hidden="true" />
        <div className="container home-hero__container">
          <div className="home-hero__copy home-hero__copy--animated">
            <h1
              className="home-hero__title home-hero__title--welcome home-hero__title--intro"
              id="home-title"
              aria-label="Bienvenue chez Bushra Machallah — La révolution des encensoirs"
            >
              {/* Le message de bienvenue s'écrit lettre par lettre, puis le slogan apparaît */}
              <span className="home-hero__welcome" aria-hidden="true">
                {'Bienvenue chez Bushra Machallah'.split(' ').map((word, wordIndex, words) => {
                  const start = words.slice(0, wordIndex).join('').length + wordIndex;
                  return (
                    <span key={word} className="home-hero__word">
                      {Array.from(word).map((letter, index) => (
                        <span key={index} className="home-hero__letter" style={{ '--letter': start + index }}>
                          {letter}
                        </span>
                      ))}
                    </span>
                  );
                })}
              </span>
              <span className="home-hero__rule" aria-hidden="true" />
              <span className="home-hero__slogan" aria-hidden="true">La révolution des encensoirs</span>
            </h1>
            <div className="home-hero__actions">
              <Link to="/produits" className="home-gold-button">
                Voir la boutique
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS UNIVERS — cercles posés sur le bas de la bannière (modèle) */}
      <section className="home-universes home-universes--overlap" aria-label="Nos univers de senteurs">
        <CategoryCarousel categories={categoryCards} />
        <span className="home-universes__dash" aria-hidden="true" />
      </section>

      {/* 3. PRODUITS — onglets du modèle */}
      <section className="home-catalog home-catalog--tabs" aria-label="Nos sélections de produits">
        <div className="container">
          <div className="home-tabs" role="tablist" aria-label="Sélections de produits" data-reveal>
            {PRODUCT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`home-tab${activeTab === tab.id ? ' home-tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="home-catalog__grid home-catalog__grid--five" role="tabpanel" key={activeTab}>
            {tabProducts.map((product, index) => (
              <div className="home-catalog__item" data-reveal style={{ '--stagger': `${(index % 6) * 80}ms` }} key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="home-catalog__foot" data-reveal>
            <Link to="/produits" className="home-outline-button">
              Voir toute la boutique <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LA MAISON BUSHRA — qui sommes-nous (photo à gauche, texte et photo à droite) */}
      <section className="home-about home-about--anim" aria-labelledby="home-about-title">
        <div className="home-about__media" data-reveal>
          <img src="/images/maison-bushra-dame-hd.jpg" alt="Une cliente Bushra en robe de dentelle blanche près d’un encensoir sur support en spirale" loading="lazy" />
        </div>
        <div className="home-about__body">
          <div className="home-about__text" data-reveal>
            <span className="home-about__eyebrow">Qui sommes-nous ?</span>
            <h2 className="home-about__title" id="home-about-title" aria-label="Bushra Machallah">
              {'Bushra Machallah'.split(' ').map((word, wordIndex) => (
                <span key={word} className="home-about__word" aria-hidden="true">
                  {Array.from(word).map((letter, index) => (
                    <span key={index} className="home-about__letter" style={{ '--letter': wordIndex * 7 + index }}>
                      {letter}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
            <p className="home-about__desc">
              Spécialisée dans l’art des senteurs sénégalaises, Bushra Machallah révolutionne l’encensoir en alliant
              tradition et modernité. Encensoirs artisanaux, thiouraye, gowé et brumes d’intérieur : chaque création
              est pensée pour sublimer votre maison.
            </p>
            <Link to="/a-propos" className="home-gold-button home-about__cta">Voir plus</Link>
          </div>
          <div className="home-about__photo" data-reveal style={{ '--stagger': '120ms' }}>
            <img src="/images/produits/bushra-66.jpg" alt="Deux encensoirs en céramique Bushra Machallah sur pieds en métal" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 5. BANDE DÉFILANTE */}
      <section className="home-marquee" aria-hidden="true" data-reveal>
        <div className="home-marquee__track">
          {[0, 1].map((group) => (
            <div className="home-marquee__group" key={group}>
              {MARQUEE_WORDS.map((word) => (
                <span className="home-marquee__item" key={`${group}-${word}`}>
                  <Sparkles size={13} strokeWidth={1.6} />
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 6. RETOURS DE NOS CLIENTES (remplace « Le meilleur de Bushra ») */}
      {RETOURS_CLIENTES.length > 0 && <CustomerReviews items={RETOURS_CLIENTES} />}
    </main>
  );
}
