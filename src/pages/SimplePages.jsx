// ── ORDER CONFIRMATION ───────────────────────────────────────
import React, { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Phone, Package, FileText, CheckCircle, Truck, Home, Leaf, FlaskConical, Globe, Gem, Mail, MapPin, MessageCircle, Quote, Sparkles, Star, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SHOP, whatsappLink } from '../utils/shop';
import { formatPrice } from '../utils/api';
import './SimplePages.css';
import RETOURS_CLIENTES, { MESSAGES_CLIENTES, MESSAGES_MAISON } from '../data/retoursClientes';

// Vrais messages de clientes s'il y en a, sinon messages de la maison (signés Bushra)
const TEMOIGNAGES = MESSAGES_CLIENTES.length ? MESSAGES_CLIENTES : MESSAGES_MAISON;

export function OrderConfirmationPage() {
  const [params] = useSearchParams();
  const orderNum = params.get('order');

  return (
    <div className="simple-page">
      <PageBanner
        image="/modele_rokhaya.jpg"
        position="center 45%"
        eyebrow="Merci pour votre confiance"
        title="Commande confirmée"
        slogan="Vos senteurs sont déjà en préparation dans notre atelier"
      />
      <div className="container simple-page__content" style={{ paddingTop: 'var(--space-2xl)' }}>
        <div className="confirm-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-amber)" strokeWidth="1.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2 className="display-lg confirm-title">Commande confirmée !</h2>
        {orderNum && (
          <div className="confirm-order-num">
            <span className="label">Numéro de commande</span>
            <strong className="confirm-order-num__val">#{orderNum}</strong>
          </div>
        )}
        <p className="body-lg confirm-desc">
          Merci pour votre commande ! Nous vous contacterons sous peu pour confirmer 
          la livraison. Gardez votre numéro de commande pour le suivi.
        </p>
        <div className="confirm-actions">
          <Link to="/commande/suivi" className="btn btn--primary">
            Suivre ma commande
          </Link>
          <Link to="/produits" className="btn btn--outline">
            Continuer mes achats
          </Link>
        </div>
        <div className="confirm-info">
          <div className="confirm-info__item">
            <Phone size={18} strokeWidth={1.5} />
            <span>Besoin d'aide ? Appelez-nous au <strong>{SHOP.phoneDisplay}</strong></span>
          </div>
          <div className="confirm-info__item">
            <Package size={18} strokeWidth={1.5} />
            <span>Livraison estimée : <strong>1–3 jours ouvrables</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ORDER TRACKING ────────────────────────────────────────────
import { useState } from 'react';
import { api } from '../utils/api';
import PageBanner from '../components/PageBanner';

export function OrderTrackingPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleTrack(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOrder(null);
    try {
      const res = await api.trackOrder(orderNumber, phone);
      setOrder(res.data);
    } catch (err) {
      setError(err.message || 'Commande introuvable. Vérifiez vos informations.');
    } finally {
      setLoading(false);
    }
  }

  const statuses = [
    { key: 'pending', label: 'Reçue', icon: <FileText size={20} strokeWidth={1.5} /> },
    { key: 'confirmed', label: 'Confirmée', icon: <CheckCircle size={20} strokeWidth={1.5} /> },
    { key: 'processing', label: 'En préparation', icon: <Package size={20} strokeWidth={1.5} /> },
    { key: 'shipped', label: 'En livraison', icon: <Truck size={20} strokeWidth={1.5} /> },
    { key: 'delivered', label: 'Livrée', icon: <Home size={20} strokeWidth={1.5} /> },
  ];

  const currentIdx = order ? statuses.findIndex(s => s.key === order.status) : -1;
  const orderRef = order?.order_number || order?.orderNumber;
  const adminNote = order?.adminNote || order?.admin_note;
  const itemCount = order?.items?.length || 0;
  const orderTotal = order?.total_amount ?? order?.total;

  return (
    <div className="simple-page">
      <PageBanner
        image="/paniers-vetiver.png"
        position="center 60%"
        eyebrow="Suivi de commande"
        title="Où est ma commande ?"
        slogan="De notre atelier à votre porte, suivez chaque étape"
      />
      <div className="container simple-page__content" style={{ paddingTop: 'var(--space-2xl)' }}>

        <form onSubmit={handleTrack} className="track-form">
          <div className="form-field">
            <label>Numéro de commande</label>
            <input
              type="text"
              value={orderNumber}
              onChange={e => setOrderNumber(e.target.value)}
              placeholder="Ex: BM-2024-001"
              required
            />
          </div>
          <div className="form-field">
            <label>Numéro de téléphone</label>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="+221 77 ..."
              required
            />
          </div>
          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? 'Recherche…' : 'Suivre ma commande'}
          </button>
        </form>

        {error && (
          <div className="track-error">{error}</div>
        )}

        {order && (
          <div className="track-result">
            <div className="track-result__header">
              <div>
                <div className="label" style={{ color: 'var(--color-amber)' }}>Commande #{orderRef}</div>
                <div style={{ color: 'var(--color-smoke)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  {itemCount} article{itemCount > 1 ? 's' : ''}
                  {orderTotal != null && ` — ${formatPrice(orderTotal)}`}
                  {order.customerCity && ` — Livraison à ${order.customerCity}`}
                </div>
              </div>
              <div className={`track-status-badge track-status-badge--${order.status}`}>
                {statuses.find(s => s.key === order.status)?.label || order.status}
              </div>
            </div>

            {/* Progress bar */}
            <div className="track-progress">
              {statuses.map((s, i) => (
                <div key={s.key} className={`track-step ${i <= currentIdx ? 'track-step--done' : ''} ${i === currentIdx ? 'track-step--current' : ''}`}>
                  <div className="track-step__icon">{s.icon}</div>
                  <div className="track-step__label">{s.label}</div>
                  {i < statuses.length - 1 && (
                    <div className={`track-step__line ${i < currentIdx ? 'track-step__line--done' : ''}`} />
                  )}
                </div>
              ))}
            </div>

            {adminNote && (
              <div className="track-note">
                <strong>Note de la boutique :</strong> {adminNote}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── ABOUT PAGE ────────────────────────────────────────────────
/** Apparition douce des blocs [data-ab-reveal] au défilement (une seule fois). */
function useAboutReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.ab [data-ab-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-in'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

/** Messages de clientes (carrousel) + rangée de captures des retours. */
function AboutTestimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openShot, setOpenShot] = useState(null);
  const touchX = useRef(null);
  const total = TEMOIGNAGES.length;
  const current = total ? TEMOIGNAGES[index % total] : null;
  // Même données que la galerie de l'accueil, dans un autre ordre
  const shots = [...RETOURS_CLIENTES].reverse().slice(0, 6);
  const show = (step) => setIndex((value) => (value + step + total) % total);
  const showShot = (step) => setOpenShot((value) => (value + step + shots.length) % shots.length);

  useEffect(() => {
    if (total < 2 || paused) return undefined;
    const timer = setInterval(() => setIndex((value) => (value + 1) % total), 6000);
    return () => clearInterval(timer);
  }, [total, index, paused]);

  useEffect(() => {
    if (openShot === null) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpenShot(null);
      if (event.key === 'ArrowRight') showShot(1);
      if (event.key === 'ArrowLeft') showShot(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openShot === null]);

  const swipe = (onLeft, onRight) => ({
    onTouchStart: (event) => { touchX.current = event.touches[0].clientX; },
    onTouchEnd: (event) => {
      if (touchX.current === null) return;
      const dx = event.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (Math.abs(dx) > 45) (dx < 0 ? onLeft : onRight)();
    },
  });

  if (!current && !shots.length) return null;

  return (
    <section className={`ab-testi${current ? '' : ' ab-testi--no-quote'}`} aria-label="Retours de nos clientes">
      <div className="ab-testi__band">
        <div className="container ab-testi__inner" data-ab-reveal>
          <div className="ab-testi__stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={15} fill="currentColor" stroke="none" style={{ '--s': star }} />
            ))}
          </div>
          {current ? (
            <div
              className="ab-testi__slider"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              {...swipe(() => show(1), () => show(-1))}
            >
              {total > 1 && (
                <button type="button" className="ab-testi__nav ab-testi__nav--prev" onClick={() => show(-1)} aria-label="Message précédent">
                  <ArrowLeft size={18} strokeWidth={1.6} />
                </button>
              )}
              <figure className="ab-testi__quote" key={index} aria-live="polite">
                <blockquote>“{current.text}”</blockquote>
                <figcaption>{current.author}</figcaption>
              </figure>
              {total > 1 && (
                <button type="button" className="ab-testi__nav ab-testi__nav--next" onClick={() => show(1)} aria-label="Message suivant">
                  <ArrowRight size={18} strokeWidth={1.6} />
                </button>
              )}
            </div>
          ) : (
            <div className="ab-testi__quote">
              <h2 className="ab-testi__title">Les retours de nos clientes</h2>
              <p className="ab-testi__sub">Vos messages et vos photos, notre plus belle fierté</p>
            </div>
          )}
        </div>
      </div>
      {shots.length > 0 && (
        <div className="container">
          <div className="ab-testi__strip">
            {shots.map((item, i) => (
              <button
                type="button"
                className="ab-testi__shot"
                key={item.image}
                data-ab-reveal
                style={{ '--d': `${i * 90}ms` }}
                onClick={() => setOpenShot(i)}
                aria-label={`Agrandir : ${item.alt}`}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}

      {openShot !== null && (
        <div
          className="home-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Retour client agrandi"
          onClick={() => setOpenShot(null)}
          {...swipe(() => showShot(1), () => showShot(-1))}
        >
          <button type="button" className="home-lightbox__close" onClick={() => setOpenShot(null)} aria-label="Fermer">
            <X size={26} strokeWidth={1.5} />
          </button>
          {shots.length > 1 && (
            <button type="button" className="home-lightbox__nav home-lightbox__nav--prev" onClick={(event) => { event.stopPropagation(); showShot(-1); }} aria-label="Précédent">
              <ChevronLeft size={30} strokeWidth={1.4} />
            </button>
          )}
          <figure className="home-lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img key={shots[openShot].image} src={shots[openShot].image} alt={shots[openShot].alt} />
            <figcaption>{openShot + 1} / {shots.length}</figcaption>
          </figure>
          {shots.length > 1 && (
            <button type="button" className="home-lightbox__nav home-lightbox__nav--next" onClick={(event) => { event.stopPropagation(); showShot(1); }} aria-label="Suivant">
              <ChevronRight size={30} strokeWidth={1.4} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export function AboutPage() {
  useAboutReveal();

  return (
    <div className="simple-page ab">
      <PageBanner
        image="/images/banniere-boutique.jpg"
        position="center 16%"
        className="page-banner--photo"
        title="À propos de Bushra"
        slogan="La révolution des encensoirs, née de l’art des senteurs sénégalaises"
      />

      {/* 1. Qui sommes-nous ? — titre centré, texte étroit, grande photo */}
      <section className="ab-who">
        <div className="container">
          <h2 className="ab-who__title" data-ab-reveal>Qui sommes-nous ?</h2>
          <div className="ab-who__text" data-ab-reveal style={{ '--d': '150ms' }}>
            <p>
              Bushra Machallah est une boutique en ligne spécialisée dans les produits de senteur
              traditionnels du Sénégal. Fondée avec passion, nous proposons une sélection authentique
              d’encens, de bakhours, d’huiles parfumées et d’encensoirs artisanaux.
            </p>
          </div>
          <figure className="ab-who__media" data-ab-reveal>
            <img
              src="/images/bushra-collection-supports.jpg"
              alt="Encensoirs et bols en céramique Bushra Machallah sur supports dorés et argentés"
            />
          </figure>

          <div className="ab-pillars">
            <article className="ab-pillar" data-ab-reveal>
              <h3>Notre mission</h3>
              <p>
                Notre mission est de <strong>valoriser le patrimoine olfactif sénégalais</strong> et de
                le rendre accessible à tous. Chaque produit est soigneusement sélectionné pour
                sa <strong>qualité, son authenticité</strong> et son respect des traditions ancestrales.
              </p>
            </article>
            <article className="ab-pillar" data-ab-reveal style={{ '--d': '150ms' }}>
              <h3>Service client de qualité</h3>
              <p>
                Une question sur un produit, un conseil pour choisir votre encensoir ou le suivi
                d’une commande ? Notre équipe vous répond <strong>directement sur WhatsApp, 7j/7</strong>,
                avec attention et le sourire.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 1 bis. Messages et captures de nos clientes */}
      <AboutTestimonials />

    </div>
  );
}

// ── CONTACT PAGE ──────────────────────────────────────────────
export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  function update(k, v) { setForm(f => ({ ...f, [k]: v })); }

  // Le message est transmis via WhatsApp : aucun e-mail serveur n'est configuré.
  function handleSubmit(e) {
    e.preventDefault();
    const text = [
      `Bonjour ${SHOP.name},`,
      '',
      form.message,
      '',
      `— ${form.name}`,
      form.phone ? `Téléphone : ${form.phone}` : null,
      form.email ? `Email : ${form.email}` : null,
    ].filter(Boolean).join('\n');

    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  return (
    <div className="simple-page">
      <PageBanner
        image="/IMG_5424.PNG"
        position="center 55%"
        eyebrow="Parlons ensemble"
        title="Contactez-nous"
        slogan="Une question ? Nous sommes à votre écoute 7j/7"
      />
      <div className="container contact-layout" style={{ paddingTop: 'var(--space-2xl)' }}>
        <div className="contact-info">
          <h2 className="display-md">Nos coordonnées</h2>
          <div className="divider divider--left" />
          <p className="body-lg" style={{ color: 'var(--color-ash)' }}>
            Une question sur un produit ? Un problème avec votre commande ? 
            Notre équipe est disponible 7j/7 pour vous aider.
          </p>

          <div className="contact-channels">
            {[
              { icon: <Phone size={20} strokeWidth={1.5} />, label: 'Téléphone', val: SHOP.phoneDisplay, href: `tel:${SHOP.phone}` },
              { icon: <MessageCircle size={20} strokeWidth={1.5} />, label: 'WhatsApp', val: 'Discuter maintenant', href: whatsappLink() },
              { icon: <Mail size={20} strokeWidth={1.5} />, label: 'Email', val: SHOP.email, href: `mailto:${SHOP.email}` },
              { icon: <MapPin size={20} strokeWidth={1.5} />, label: 'Adresse', val: SHOP.city, href: null },
            ].map((c, i) => (
              <div key={i} className="contact-channel">
                <span className="contact-channel__icon">{c.icon}</span>
                <div>
                  <div className="label" style={{ color: 'var(--color-smoke)' }}>{c.label}</div>
                  {c.href ? (
                    <a href={c.href} className="contact-channel__val">{c.val}</a>
                  ) : (
                    <span className="contact-channel__val">{c.val}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="contact-sent">
              <Check size={48} strokeWidth={2} color="var(--color-amber)" />
              <h3 className="heading">Message prêt dans WhatsApp</h3>
              <p style={{ color: 'var(--color-smoke)' }}>
                Envoyez-le depuis WhatsApp, nous répondons généralement dans la journée.
              </p>
              <a
                href={whatsappLink(`Bonjour ${SHOP.name},`)}
                target="_blank"
                rel="noreferrer"
                className="btn btn--whatsapp btn--sm"
                style={{ marginTop: '1rem' }}
              >
                <MessageCircle size={16} /> Ouvrir WhatsApp
              </a>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2 className="heading" style={{ marginBottom: 'var(--space-md)' }}>Envoyer un message</h2>
              <div className="form-field">
                <label>Nom complet *</label>
                <input type="text" value={form.name} onChange={e => update('name', e.target.value)} required />
              </div>
              <div className="form-grid-2">
                <div className="form-field">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => update('email', e.target.value)} />
                </div>
                <div className="form-field">
                  <label>Téléphone</label>
                  <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} />
                </div>
              </div>
              <div className="form-field">
                <label>Message *</label>
                <textarea value={form.message} onChange={e => update('message', e.target.value)} rows={5} required />
              </div>
              <button type="submit" className="btn btn--primary btn--full">
                Envoyer le message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ── COLLECTIONS PAGE ──────────────────────────────────────────
export function CollectionsPage() {
  return (
    <div className="simple-page">
      <PageBanner
        image="/panier_thiep.jpg"
        position="center 50%"
        eyebrow="Univers de senteurs"
        title="Nos catégories"
        slogan="Encensoirs, thiouraye, gowé et brumes : trouvez le rituel qui vous ressemble"
      />
      <div className="container">
        <div style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-3xl)', textAlign: 'center' }}>

          <div className="collections-grid">
            {[
              { name: 'Encensoirs Artisanaux', desc: 'Mabkhara sculptés à la main, modernes et traditionnels', img: '/encensoir1.png', to: '/produits?category=encensoirs' },
              { name: 'Thiouraye & Bakhour', desc: 'Gowé Bushra, Bushra Velours — encens 100% naturels', img: '/gowe-thiouray.png', to: '/produits?category=thiouraye' },
              { name: 'Sprays & Parfums', desc: 'Nuage Secret, Fleur de Lune, Brume de Coton', img: '/sprays.png', to: '/produits?category=sprays' },
              { name: 'Vétiver & Maison', desc: 'Paniers vétiver artisanaux pour purifier vos espaces', img: '/paniers-vetiver.png', to: '/produits?category=maison' },
              { name: 'Collection Prestige', desc: 'Nos encensoirs les plus exclusifs en laiton et bois', img: '/encensoir5.png', to: '/produits?featured=true' },
              { name: 'Mabkhara Noire & Or', desc: 'Pour les amateurs de modernité et d\'élégance', img: '/encensoir3.png', to: '/produits?category=encensoirs&sort=newest' },
            ].map((col, i) => (
              <Link key={i} to={col.to} className="collection-card">
                <div className="collection-card__img-wrap">
                  <img src={col.img} alt={col.name} className="collection-card__img" />
                </div>
                <div className="collection-card__body">
                  <h3 className="heading collection-card__name">{col.name}</h3>
                  <p className="collection-card__desc">{col.desc}</p>
                  <span className="collection-card__link">Découvrir →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
