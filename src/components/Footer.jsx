import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { SHOP, whatsappLink } from '../utils/shop';
import './Footer.css';

function SocialSvg({ children }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

/** Pied de page simple et centré : logo, coordonnées, réseaux sociaux. */
export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Link to="/" className="footer__logo" aria-label="Bushra Machallah — Accueil">
          <img src="/logo-transparent.png" alt="Bushra Machallah" width={104} height={100} loading="lazy" />
        </Link>

        <address className="footer__contact">
          <span>Adresse : {SHOP.city}</span>
          <span>Email : <a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></span>
          <span>Téléphone : <a href={`tel:${SHOP.phone}`}>{SHOP.phoneDisplay}</a></span>
        </address>

        <div className="footer__socials">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <SocialSvg><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></SocialSvg>
          </a>
          <a href={SHOP.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">
            <SocialSvg><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></SocialSvg>
          </a>
          <a href={SHOP.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <SocialSvg>
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </SocialSvg>
          </a>
          <a href={whatsappLink('Bonjour, j’ai une question.')} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <MessageCircle size={17} strokeWidth={2} />
          </a>
        </div>

        <p className="footer__copyright">© {new Date().getFullYear()} {SHOP.name}. Tous droits réservés.</p>
      </div>

      <button
        type="button"
        className={`footer__to-top${showTop ? ' footer__to-top--visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Revenir en haut de la page"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} strokeWidth={1.8} />
      </button>
    </footer>
  );
}
