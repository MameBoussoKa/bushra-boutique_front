import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { whatsappLink } from '../utils/shop';
import { ShoppingBag, X, Menu, Home, Store, Heart, MessageCircle, ArrowRight } from 'lucide-react';
import { CATEGORY_CARDS } from '../data/univers';
import { useWishlist } from '../utils/wishlist';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [badgeAnimated, setBadgeAnimated] = useState(false);
  const [showAddedToast, setShowAddedToast] = useState(false);

  const { count } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const goToCart = () => navigate('/panier');
  const favorites = useWishlist();
  const prevCountRef = useRef(count);

  // Scroll detection for transparent -> frosted glass
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Animate cart badge when count changes
  useEffect(() => {
    if (count !== prevCountRef.current) {
      // Petit message discret quand un article vient d'être ajouté (le panier ne s'ouvre pas)
      if (count > prevCountRef.current) {
        setShowAddedToast(true);
        setTimeout(() => setShowAddedToast(false), 2000);
      }
      setBadgeAnimated(true);
      const timer = setTimeout(() => setBadgeAnimated(false), 500);
      prevCountRef.current = count;
      return () => clearTimeout(timer);
    }
  }, [count]);

  // Menu ouvert : la page derrière ne défile plus, Échap referme
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const isNavbarTransparent = isHome && !scrolled && !mobileMenuOpen;

  const navLinks = [
    { to: '/', label: 'Accueil' },
    { to: '/produits', label: 'Boutique', match: '/produits' },
    { to: '/a-propos', label: 'À propos' },
    { to: '/contact', label: 'Contact' },
  ];

  const bottomNavItems = [
    { to: '/', label: 'Accueil', icon: Home },
    { to: '/produits', label: 'Boutique', icon: Store, match: '/produits' },
    { to: '/favoris', label: 'Favoris', icon: Heart, badge: 'favorites' },
    { to: '#cart', label: 'Panier', icon: ShoppingBag, isCart: true },
    { to: '/contact', label: 'Contact', icon: MessageCircle },
  ];

  return (
    <>
      <header className={`navbar navbar--home ${scrolled ? '' : 'navbar--top'} ${isNavbarTransparent ? 'navbar--transparent' : 'navbar--scrolled'} ${mobileMenuOpen ? 'navbar--menu-open' : ''}`}>
        <div className="container navbar__inner">
          {/* Mobile hamburger button */}
          <button
            className="navbar__mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="Bushra Machallah — Page d'accueil">
            <img src="/logo-transparent.png" alt="Bushra Machallah" className="navbar__logo-img" width={73} height={70} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="navbar__nav" aria-label="Navigation principale">
            <ul className="navbar__links">
              {navLinks.map((link) => {
                const isActive = link.match
                  ? location.pathname.startsWith(link.match)
                  : location.pathname === link.to;

                return (
                  <li key={link.label} className="navbar__link-item">
                    <Link
                      to={link.to}
                      className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    >
                      {link.label}
                      {link.badge && (
                        <span className="navbar__link-badge">{link.badge}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Action Buttons */}
          <div className="navbar__actions">
            {/* Favoris */}
            <Link
              to="/favoris"
              className={`navbar__action-btn navbar__fav-btn ${location.pathname === '/favoris' ? 'navbar__action-btn--active' : ''}`}
              aria-label={`Mes favoris (${favorites.length})`}
            >
              <Heart size={19} strokeWidth={1.75} />
              {favorites.length > 0 && <span className="navbar__cart-badge navbar__fav-badge">{favorites.length}</span>}
            </Link>

            {/* Cart Trigger with dynamic badge */}
            <button
              className={`navbar__action-btn navbar__cart-btn navbar__cart-btn--pill ${badgeAnimated ? 'navbar__cart-btn--bounce' : ''}`}
              onClick={goToCart}
              aria-label={`Panier (${count} articles)`}
            >
              <ShoppingBag size={18} strokeWidth={1.75} />
              <span className={`navbar__cart-badge ${badgeAnimated ? 'navbar__cart-badge--pop' : ''}`}>
                {count}
              </span>
            </button>

          </div>
        </div>

      </header>

      <div className={`cart-toast${showAddedToast ? ' cart-toast--visible' : ''}`} role="status" aria-live="polite">
        {showAddedToast && (
          <>
            <ShoppingBag size={15} strokeWidth={1.8} /> Ajouté au panier
          </>
        )}
      </div>

      {/* Menu mobile (tiroir) — refonte Bushra : serif, filets dorés, univers en vignettes */}
      <div
        className={`mobile-nav bmenu ${mobileMenuOpen ? 'mobile-nav--open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-nav__backdrop" onClick={() => setMobileMenuOpen(false)} />
        <div className="mobile-nav__panel bmenu__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="bmenu__header">
            <Link to="/" className="bmenu__logo" onClick={() => setMobileMenuOpen(false)} aria-label="Accueil Bushra Machallah">
              <img src="/logo-transparent.png" alt="Bushra Machallah" width={74} height={72} />
            </Link>
            <button onClick={() => setMobileMenuOpen(false)} className="bmenu__close" aria-label="Fermer le menu">
              <X size={26} strokeWidth={1.2} />
            </button>
          </div>

          <div className="bmenu__content">
            <nav aria-label="Pages">
              <ul className="bmenu__links">
                {navLinks.map((link, index) => {
                  const isActive = link.match
                    ? location.pathname.startsWith(link.match)
                    : location.pathname === link.to;
                  return (
                    <li key={link.label} style={{ '--i': index }}>
                      <Link
                        to={link.to}
                        className={`bmenu__link${isActive ? ' bmenu__link--active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span className="bmenu__num">{String(index + 1).padStart(2, '0')}</span>
                        <span className="bmenu__label">{link.label}</span>
                        <ArrowRight className="bmenu__arrow" size={18} strokeWidth={1.3} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="bmenu__univers" style={{ '--i': 4 }}>
              <span className="bmenu__eyebrow">Nos univers</span>
              <div className="bmenu__cats">
                {CATEGORY_CARDS.map((category) => (
                  <Link
                    key={category.slug}
                    to={category.link}
                    className="bmenu__cat"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="bmenu__cat-img">
                      <img src={category.images[0]} alt="" loading="lazy" />
                    </span>
                    <span className="bmenu__cat-name">{category.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bmenu__footer" style={{ '--i': 5 }}>
              <div className="bmenu__quick">
                <Link to="/favoris" className="bmenu__quick-link" onClick={() => setMobileMenuOpen(false)}>
                  <Heart size={17} strokeWidth={1.5} />
                  <span>Mes favoris</span>
                  {favorites.length > 0 && <span className="bmenu__count">{favorites.length}</span>}
                </Link>
                <Link to="/panier" className="bmenu__quick-link" onClick={() => setMobileMenuOpen(false)}>
                  <ShoppingBag size={17} strokeWidth={1.5} />
                  <span>Mon panier</span>
                  {count > 0 && <span className="bmenu__count">{count}</span>}
                </Link>
              </div>
              <a
                href={whatsappLink('Bonjour, j’ai une question sur un produit.')}
                target="_blank"
                rel="noreferrer"
                className="bmenu__whatsapp"
              >
                <MessageCircle size={18} strokeWidth={1.5} />
                <span>Écrire sur WhatsApp</span>
              </a>
              <p className="bmenu__place">Dakar · Sénégal</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Navigation mobile">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.match
            ? location.pathname.startsWith(item.match)
            : location.pathname === item.to;

          if (item.isCart) {
            return (
              <button
                key={item.label}
                type="button"
                onClick={goToCart}
                className={`mobile-bottom-nav__item ${location.pathname === '/panier' ? 'mobile-bottom-nav__item--active' : ''}`}
                aria-label={`Panier (${count} article${count > 1 ? 's' : ''})`}
              >
                <div className="mobile-bottom-nav__icon-wrap">
                  <Icon size={20} strokeWidth={1.8} />
                  {count > 0 && (
                    <span className="mobile-bottom-nav__badge">{count}</span>
                  )}
                </div>
                <span className="mobile-bottom-nav__label">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.to}
              className={`mobile-bottom-nav__item ${isActive ? 'mobile-bottom-nav__item--active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="mobile-bottom-nav__icon-wrap">
                <Icon size={20} strokeWidth={1.8} />
                {item.badge === 'favorites' && favorites.length > 0 && (
                  <span className="mobile-bottom-nav__badge">{favorites.length}</span>
                )}
              </div>
              <span className="mobile-bottom-nav__label">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
