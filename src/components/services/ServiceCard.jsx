import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Layers, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { whatsappService } from '../../services/whatsappService';

export function ServiceCard({ service }) {
  const { t, pick } = useLanguage();
  const [showSchematic, setShowSchematic] = useState(false);

  const title = pick(service.titleEn, service.titleHi);
  const badge = pick(service.badgeEn, service.badgeHi);
  const description = pick(service.shortDescEn, service.shortDescHi);
  const features = pick(service.featuresEn, service.featuresHi);

  return (
    <article className="service-card">
      <div className="service-thumb">
        <img
          src={showSchematic ? service.legacySvg : service.image}
          alt={title}
          loading="lazy"
          style={
            showSchematic
              ? { background: '#f8fafc', objectFit: 'contain', padding: '1rem' }
              : undefined
          }
        />
        <span className="service-badge-pill">{badge}</span>
        {service.legacySvg && (
          <button
            type="button"
            className="service-blueprint-btn"
            onClick={() => setShowSchematic((prev) => !prev)}
            title={pick('Toggle technical illustration', 'तकनीकी चित्र देखें')}
          >
            <Layers size={12} aria-hidden="true" />
            <span>{showSchematic ? pick('Studio', 'फोटो') : t('services.viewBlueprint')}</span>
          </button>
        )}
      </div>

      <div className="service-content">
        <h3 className="service-title">
          <Link to={service.route}>{title}</Link>
        </h3>

        <p className="service-text">{description}</p>

        <ul className="service-features-list">
          {features.map((item) => (
            <li key={item}>
              <Check size={15} strokeWidth={2.6} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="service-footer">
          <Link to={service.route} className="btn-card-link">
            <span>{t('services.learnMore')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          <a
            href={whatsappService.buildQuickLink(service.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-card-wa"
          >
            <MessageCircle size={14} aria-hidden="true" />
            <span>{t('services.waBook')}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
