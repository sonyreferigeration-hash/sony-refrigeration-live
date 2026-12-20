import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { whatsappService } from '../../services/whatsappService';

export function LocationSection() {
  const { t, pick } = useLanguage();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="location"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container map-grid">
        <div className="location-card">
          <div>
            <span className="section-tag">{t('map.tag')}</span>
            <h3>{t('map.title')}</h3>
            <p>{t('map.desc')}</p>

            <div className="location-meta-list">
              <div className="location-meta-item">
                <div className="location-meta-icon">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div className="location-meta-info">
                  <h4>{t('map.addrLabel')}</h4>
                  <p>{t('map.address')}</p>
                </div>
              </div>

              <div className="location-meta-item">
                <div className="location-meta-icon">
                  <Clock size={18} aria-hidden="true" />
                </div>
                <div className="location-meta-info">
                  <h4>{t('map.hoursLabel')}</h4>
                  <p>{t('map.hours')}</p>
                </div>
              </div>

              <div className="location-meta-item">
                <div className="location-meta-icon">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div className="location-meta-info">
                  <h4>{t('map.phoneLabel')}</h4>
                  <p>
                    <a href={BUSINESS_INFO.phoneHref}>{BUSINESS_INFO.phoneDisplay}</a>
                  </p>
                </div>
              </div>

              <div className="location-meta-item">
                <div className="location-meta-icon">
                  <MessageCircle size={18} aria-hidden="true" />
                </div>
                <div className="location-meta-info">
                  <h4>{t('map.waLabel')}</h4>
                  <p>
                    <a
                      href={whatsappService.buildQuickLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-sm">
              <Phone size={15} aria-hidden="true" />
              <span>{t('map.callNow')}</span>
            </a>
            <a
              href={BUSINESS_INFO.maps.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-gold btn-sm"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>{t('map.openMaps')}</span>
            </a>
            <a
              href={whatsappService.buildQuickLink(
                'Hello Sony Refrigeration & Spares, please share your workshop location in Padrauna.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MapPin size={15} aria-hidden="true" />
              <span>{t('map.waLoc')}</span>
            </a>
          </div>
        </div>

        <div className="map-container">
          <iframe
            title="Sony Refrigeration & Spares Location in Padrauna Kushinagar"
            src={BUSINESS_INFO.maps.embedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
