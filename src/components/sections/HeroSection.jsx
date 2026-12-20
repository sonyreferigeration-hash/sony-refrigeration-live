import { useState } from 'react';
import { Award, CalendarCheck, Layers, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import heroAcPhoto from '../../assets/images/hero-ac.jpg';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';
import { whatsappService } from '../../services/whatsappService';

export function HeroSection() {
  const { t, pick } = useLanguage();
  const [showLegacyDiagram, setShowLegacyDiagram] = useState(false);

  const waHeroUrl = whatsappService.buildQuickLink(
    'Hello Sony Refrigeration & Spares, I need appliance repair service in Padrauna/Kushinagar'
  );

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content fade-in-panel">
          <div className="hero-badge">
            <Award size={15} aria-hidden="true" />
            <span>{t('hero.badge')}</span>
          </div>

          <h1 className="hero-title">
            {t('hero.titleLead')}{' '}
            <span className="hero-highlight">{t('hero.titleHighlight')}</span>{' '}
            {t('hero.titleTail')}
          </h1>

          <p className="hero-subtitle">{t('hero.subtitle')}</p>

          <div className="hero-actions">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="btn btn-gold"
              aria-label="Call Sony Refrigeration immediately"
            >
              <Phone size={17} aria-hidden="true" />
              <span>{t('hero.ctaCall')}</span>
            </a>
            <a href="#serviceBooking" className="btn btn-outline-gold">
              <CalendarCheck size={17} aria-hidden="true" />
              <span>{t('hero.ctaBook')}</span>
            </a>
            <a
              href={waHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>{t('hero.ctaWa')}</span>
            </a>
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat-item">
              <h3>{t('hero.stat1.val')}</h3>
              <p>{t('hero.stat1.lbl')}</p>
            </div>
            <div className="hero-stat-item">
              <h3>{t('hero.stat2.val')}</h3>
              <p>{t('hero.stat2.lbl')}</p>
            </div>
            <div className="hero-stat-item">
              <h3>{t('hero.stat3.val')}</h3>
              <p>{t('hero.stat3.lbl')}</p>
            </div>
          </div>
        </div>

        <div className="hero-visual fade-in-panel">
          <div className="hero-showcase-frame">
            <img
              src={showLegacyDiagram ? '/images/hero-illustration.svg' : heroAcPhoto}
              alt="AC and Home Appliance Repair in Padrauna, Kushinagar — Sony Refrigeration & Spares"
              className="hero-showcase-img"
              style={
                showLegacyDiagram
                  ? { background: '#f8fafc', objectFit: 'contain', padding: '1rem' }
                  : undefined
              }
            />

            <button
              type="button"
              onClick={() => setShowLegacyDiagram((prev) => !prev)}
              className="service-blueprint-btn"
              title={pick('Switch between studio photo and technical illustration', 'फोटो और तकनीकी चित्र बदलें')}
            >
              <Layers size={13} aria-hidden="true" />
              <span>
                {showLegacyDiagram
                  ? pick('Luxury Studio View', 'स्टूडियो फोटो देखें')
                  : pick('Tech Schematic', 'तकनीकी चित्र')}
              </span>
            </button>

            <div className="hero-floating-chip hero-floating-chip--top float-subtle">
              <span className="chip-icon">
                <ShieldCheck size={16} aria-hidden="true" />
              </span>
              <div>
                <div className="chip-title">
                  {pick('100% Genuine OEM', '100% असली पार्ट्स')}
                </div>
                <div className="chip-sub">
                  {pick('Cooling Solutions Since 1999.', '1999 से भरोसेमंद सेवा')}
                </div>
              </div>
            </div>

            <div className="hero-floating-chip hero-floating-chip--bottom">
              <span className="chip-icon">
                <MapPin size={16} aria-hidden="true" />
              </span>
              <div>
                <div className="chip-title">
                  {pick('Doorstep Service', 'घर बैठे सेवा')}
                </div>
                <div className="chip-sub">
                  {pick('Padrauna & Kushinagar', 'पडरौना एवं कुशीनगर')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
