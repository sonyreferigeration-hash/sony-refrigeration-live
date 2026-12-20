import { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/galleryData';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export function GallerySection() {
  const { t, pick } = useLanguage();
  const { ref, isVisible } = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const filterButtons = [
    { key: 'all', label: t('gallery.filterAll') },
    { key: 'ac', label: t('gallery.filterAC') },
    { key: 'fridge', label: t('gallery.filterFridge') },
    { key: 'spares', label: t('gallery.filterSpares') },
  ];

  const filteredItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="gallery"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-tag">{t('gallery.tag')}</span>
          <h2 className="section-title">{t('gallery.title')}</h2>
          <p className="section-desc">{t('gallery.desc')}</p>
          <div className="gold-divider" />
        </div>

        <div className="gallery-filter-buttons" role="tablist" aria-label="Workshop gallery categories">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === btn.key}
              className={`gallery-filter-btn ${activeFilter === btn.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(btn.key)}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="gallery-item fade-in-panel"
              onClick={() => setSelectedItem(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="gallery-image-box">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <div className="gallery-caption">
                <h4>{pick(item.titleEn, item.titleHi)}</h4>
                <p>{pick(item.descEn, item.descHi)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
        >
          <div className="modal-box modal-box--wide">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.45rem' }}>
                {pick(selectedItem.titleEn, selectedItem.titleHi)}
              </h3>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              style={{
                width: '100%',
                borderRadius: '12px',
                border: '1px solid var(--border-subtle)',
                marginBottom: '1rem',
              }}
            />
            <p style={{ marginBottom: 0 }}>{pick(selectedItem.descEn, selectedItem.descHi)}</p>
          </div>
        </div>
      )}
    </section>
  );
}
