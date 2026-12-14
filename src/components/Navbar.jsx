import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { whatsappLink } from '../utils/shop';
import { ShoppingBag, X, Menu, Home, Phone, ChevronRight, Store, Heart, MessageCircle } from 'lucide-react';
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

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'mobile-nav--open' : ''}`}>
        <div className="mobile-nav__backdrop" onClick={() => setMobileMenuOpen(false)} />
        <div className="mobile-nav__panel">
          <div className="mobile-nav__header">
            <div className="mobile-nav__logo">
              <img src="/logo-transparent.png" alt="Bushra Machallah" width={58} height={56} />
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav__close"
              aria-label="Fermer"
            >
              <X size={22} />
            </button>
          </div>

          <div className="mobile-nav__content">
            <ul className="mobile-nav__links">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="mobile-nav__link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={18} />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mobile-nav__categories">
              <span className="mobile-nav__sublabel label">Nos Univers</span>
              <div className="mobile-nav__cat-grid">
                <Link to="/produits?category=encensoirs" className="mobile-nav__cat-chip" onClick={() => setMobileMenuOpen(false)}>
                  Encensoirs
                </Link>
                <Link to="/produits?category=thiouraye" className="mobile-nav__cat-chip" onClick={() => setMobileMenuOpen(false)}>
                  Thiouraye & Gowé
                </Link>
                <Link to="/produits?category=sprays" className="mobile-nav__cat-chip" onClick={() => setMobileMenuOpen(false)}>
                  Sprays d'intérieur
                </Link>
                <Link to="/produits?category=maison" className="mobile-nav__cat-chip" onClick={() => setMobileMenuOpen(false)}>
                  Paniers & Maison
                </Link>
              </div>
            </div>

            <div className="mobile-nav__footer">
              <Link
                to="/commande/suivi"
                className="btn btn--outline btn--full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Suivre ma commande
              </Link>
              <a
                href={whatsappLink('Bonjour, j’ai une question sur un produit.')}
                target="_blank"
                rel="noreferrer"
                className="btn btn--whatsapp btn--full"
                style={{ marginTop: '0.65rem' }}
              >
                <Phone size={16} />
                <span>Service WhatsApp</span>
              </a>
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
