import { Globe, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';

export function TopBar() {
  const { t, toggleLanguage } = useLanguage();

  return (
    <div className="top-bar">
      <div className="container top-bar-content">
        <div className="top-bar-left">
          <span className="top-info-item">
            <MapPin size={14} aria-hidden="true" />
            <span>{t('top.location')}</span>
          </span>
          <span className="top-badge-live">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{t('top.available')}</span>
          </span>
        </div>

        <div className="top-bar-right">
          <span className="top-info-item">
            <Phone size={14} aria-hidden="true" />
            <span>{t('top.callNow')}</span>{' '}
            <a href={BUSINESS_INFO.phoneHref}>{BUSINESS_INFO.phoneDisplay}</a>
          </span>
          <button
            type="button"
            className="lang-switcher-btn"
            onClick={toggleLanguage}
            aria-label="Switch Language (Hindi / English)"
          >
            <Globe size={14} aria-hidden="true" />
            <span className="lang-btn-label">{t('lang.toggle')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
