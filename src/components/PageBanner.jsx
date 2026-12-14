import React from 'react';
import './PageBanner.css';

/**
 * En-tête illustré des pages intérieures : photo en fond, voile sombre,
 * petit sur-titre, titre et slogan propre à chaque page.
 */
export default function PageBanner({ image, eyebrow, title, slogan, position = 'center', className = '', children }) {
  return (
    <header className={`page-banner${className ? ` ${className}` : ''}`}>
      <img src={image} alt="" className="page-banner__image" style={{ objectPosition: position }} aria-hidden="true" />
      <div className="page-banner__veil" aria-hidden="true" />
      <div className="container page-banner__content">
        {eyebrow && <span className="page-banner__eyebrow">{eyebrow}</span>}
        <h1 className="page-banner__title">{title}</h1>
        {slogan && <p className="page-banner__slogan">{slogan}</p>}
        {children}
      </div>
    </header>
  );
}
