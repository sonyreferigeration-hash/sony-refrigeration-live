import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';
import { whatsappService } from '../../services/whatsappService';

export function Footer() {
  const { t, pick } = useLanguage();

  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        {/* Col 1: Brand Heritage & Quick CTA */}
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="brand-logo-frame">
              <img
                src={BUSINESS_INFO.logoPath}
                alt={BUSINESS_INFO.name}
                style={{ maxHeight: '42px', width: 'auto' }}
              />
            </span>
            <span className="footer-est-badge">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>Est. {BUSINESS_INFO.established}</span>
            </span>
          </div>

          <p>{t('footer.about')}</p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-sm">
              <Phone size={14} aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappService.buildQuickLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="footer-heading">{t('footer.quickLinks')}</h4>
          <div className="footer-links">
            <Link to="/">{t('nav.home')}</Link>
            <Link to="/about-us">{t('nav.about')}</Link>
            <Link to="/spare-parts">{t('nav.spares')}</Link>
            <Link to="/contact-us">{t('nav.contact')}</Link>
            <Link to="/#gallery">{t('gallery.title')}</Link>
            <Link to="/#reviews">{t('reviews.title')}</Link>
          </div>
        </div>

        {/* Col 3: Repair Services */}
        <div>
          <h4 className="footer-heading">{t('footer.servicesList')}</h4>
          <div className="footer-links">
            <Link to="/ac-repair-service">{t('nav.ac')}</Link>
            <Link to="/refrigerator-repair">{t('nav.fridge')}</Link>
            <Link to="/washing-machine-repair">{t('nav.washing')}</Link>
            <Link to="/microwave-repair">{t('nav.microwave')}</Link>
            <Link to="/deep-freezer-repair">{t('nav.freezer')}</Link>
            <Link to="/spare-parts">{t('nav.spares')}</Link>
          </div>
        </div>

        {/* Col 4: Contact Information */}
        <div>
          <h4 className="footer-heading">{t('footer.contactInfo')}</h4>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{pick(BUSINESS_INFO.address.fullEn, BUSINESS_INFO.address.fullHi)}</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} aria-hidden="true" />
              <span>
                <a href={BUSINESS_INFO.phoneHref}>{BUSINESS_INFO.phoneDisplay}</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <MessageCircle size={16} aria-hidden="true" />
              <span>
                <a
                  href={whatsappService.buildQuickLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </a>
              </span>
            </div>
            <div className="footer-contact-item">
              <Clock size={16} aria-hidden="true" />
              <span>{pick(BUSINESS_INFO.hours.en, BUSINESS_INFO.hours.hi)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <div>
          &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. {t('footer.rights')}
        </div>
        <div className="footer-seo-note">
          {pick(BUSINESS_INFO.taglineEn, BUSINESS_INFO.taglineHi)} | Padrauna, Kushinagar, UP 274304
        </div>
      </div>
    </footer>
  );
}
