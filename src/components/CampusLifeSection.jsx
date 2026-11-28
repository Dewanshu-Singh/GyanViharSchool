import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { CAMPUS_LIFE_GALLERY } from '../data/schoolData';

export default function CampusLifeSection() {
  const [activeCategory, setActiveCategory] = useState('All Moments');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos =
    activeCategory === 'All Moments'
      ? CAMPUS_LIFE_GALLERY.photos
      : CAMPUS_LIFE_GALLERY.photos.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="campus-life" className="section section--white">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="eyebrow">{CAMPUS_LIFE_GALLERY.eyebrow}</span>
          <h2 className="display-title">{CAMPUS_LIFE_GALLERY.headline}</h2>
          <p className="section-lead">{CAMPUS_LIFE_GALLERY.intro}</p>
        </div>

        <div className="tabs-bar campus-life-filters reveal" role="tablist" aria-label="Campus Life Categories">
          {CAMPUS_LIFE_GALLERY.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`tab-btn ${activeCategory === cat ? 'tab-btn--active' : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="campus-life-grid">
          {filteredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className={`campus-life-card ${
                photo.portrait && activeCategory === 'All Moments' ? 'campus-life-card--tall' : ''
              }`}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${photo.title}`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                decoding="async"
                className={photo.portrait ? 'campus-life-img--top' : ''}
              />
              <div className="campus-life-zoom" aria-hidden="true">
                <Expand size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {currentPhoto && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo preview"
            >
              <X size={20} />
            </button>

            <div className="lightbox-media">
              <img src={currentPhoto.src} alt={currentPhoto.title} />
              <button
                type="button"
                className="lightbox-nav lightbox-nav--prev"
                onClick={() =>
                  setLightboxIndex((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length)
                }
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-nav--next"
                onClick={() => setLightboxIndex((i) => (i + 1) % filteredPhotos.length)}
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="lightbox-caption">
              <div>
                <span className="campus-life-tag">{currentPhoto.category}</span>
                <h3>{currentPhoto.title}</h3>
                <p>{currentPhoto.caption}</p>
              </div>
              <span className="lightbox-counter">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
