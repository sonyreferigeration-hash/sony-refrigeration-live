import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  Phone,
  Wrench,
} from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { SERVICES_DATA } from '../../data/servicesData';
import { useLanguage } from '../../hooks/useLanguage';
import { whatsappService } from '../../services/whatsappService';
import { buildPageSchema } from '../../utils/schemaBuilder';
import { PageBanner } from '../common/PageBanner';
import { SeoHead } from '../common/SeoHead';
import { EnquiryForm } from '../forms/EnquiryForm';

export function ServicePageTemplate({ service, defaultBookingService }) {
  const { t, pick } = useLanguage();
  const [showLegacySvg, setShowLegacySvg] = useState(false);

  const page = service.page;
  const schema = buildPageSchema({
    pageType: 'Service',
    serviceType: service.titleEn,
    description: service.seo.description,
    canonicalPath: service.route,
  });

  return (
    <>
      <SeoHead
        title={service.seo.title}
        description={service.seo.description}
        keywords={service.seo.keywords}
        canonicalPath={service.route}
        schema={schema}
      />

      <PageBanner
        breadcrumbs={[
          { label: t('common.home'), to: '/' },
          { label: t('common.services'), to: '/#services' },
          { label: pick(service.titleEn, service.titleHi) },
        ]}
        title={pick(page.bannerTitleEn, page.bannerTitleHi)}
        description={pick(page.bannerDescEn, page.bannerDescHi)}
      />

      <section className="section">
        <div className="container content-grid">
          <article className="article-content">
            <div className="article-hero-media">
              <img
                src={showLegacySvg ? service.legacySvg : service.image}
                alt={pick(service.titleEn, service.titleHi)}
                style={
                  showLegacySvg
                    ? { background: '#f8fafc', objectFit: 'contain', padding: '1.5rem' }
                    : undefined
                }
              />
              {service.legacySvg && (
                <button
                  type="button"
                  className="service-blueprint-btn"
                  onClick={() => setShowLegacySvg((prev) => !prev)}
                >
                  <Layers size={13} aria-hidden="true" />
                  <span>
                    {showLegacySvg
                      ? pick('Studio Photograph', 'स्टूडियो फोटो')
                      : pick('Original Technical Diagram', 'तकनीकी चित्र देखें')}
                  </span>
                </button>
              )}
            </div>

            <h2>{pick(page.introHeadingEn, page.introHeadingHi)}</h2>
            {pick(page.introParagraphsEn, page.introParagraphsHi).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <h3>{pick(page.issuesTitleEn, page.issuesTitleHi)}</h3>
            <div className="checklist-grid">
              {page.issues.map((issue) => (
                <div className="check-item" key={issue.titleEn}>
                  <span className="check-icon">
                    <Wrench size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <h5>{pick(issue.titleEn, issue.titleHi)}</h5>
                    <p>{pick(issue.descEn, issue.descHi)}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3>{pick(page.solutionsTitleEn, page.solutionsTitleHi)}</h3>
            <ul className="solutions-list">
              {page.solutions.map((sol) => (
                <li key={sol.strongEn}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <div>
                    <strong>{pick(sol.strongEn, sol.strongHi)}</strong>{' '}
                    <span>{pick(sol.textEn, sol.textHi)}</span>
                  </div>
                </li>
              ))}
            </ul>

            <h3>{t('common.brandsSupported')}</h3>
            <p>
              <strong>{page.brandsText}</strong>
            </p>

            <div className="callout-gold-box">
              <h4>{pick(page.ctaBoxTitleEn, page.ctaBoxTitleHi)}</h4>
              <p>{pick(page.ctaBoxDescEn, page.ctaBoxDescHi)}</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-sm">
                  <Phone size={15} aria-hidden="true" />
                  <span>
                    {t('common.callExpert')}: {BUSINESS_INFO.phoneDisplay}
                  </span>
                </a>
                <a
                  href={whatsappService.buildQuickLink(service.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>{t('common.bookWa')}</span>
                </a>
              </div>
            </div>
          </article>

          <aside className="sidebar">
            <div className="sidebar-cta-box">
              <h4>{pick(`Book ${service.badgeEn} Visit`, 'तकनीशियन विजिट बुक करें')}</h4>
              <p>
                {pick(
                  'Same-day technician arrival across Padrauna & Kushinagar district.',
                  'पडरौना व कुशीनगर जिले में उसी दिन होम विजिट सुविधा।'
                )}
              </p>
              <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-block btn-sm mb-1">
                <Phone size={15} aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={whatsappService.buildQuickLink(service.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-block btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{t('common.bookWa')}</span>
              </a>
            </div>

            <div className="sidebar-card">
              <h4 className="sidebar-title">{t('common.allServices')}</h4>
              <div className="sidebar-links-list">
                {SERVICES_DATA.map((item) => (
                  <Link
                    key={item.id}
                    to={item.route}
                    className={`sidebar-link ${item.id === service.id ? 'active' : ''}`}
                  >
                    <span>{pick(item.titleEn, item.titleHi)}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="sidebar-card">
              <h4 className="sidebar-title">{page.sidebarCardTitleEn}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                {page.sidebarCardDescEn}
              </p>
              <Link
                to="/spare-parts"
                className="btn-card-link"
                style={{ fontSize: '0.86rem' }}
              >
                <span>{pick('View Genuine Spare Parts', 'असली स्पेयर पार्ट्स देखें')}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <EnquiryForm
              defaultService={defaultBookingService}
              idPrefix={`sidebar-${service.id}`}
              title={pick('Quick Doorstep Booking', 'त्वरित होम सर्विस बुकिंग')}
              subtitle={pick(
                'Send your repair enquiry directly via WhatsApp.',
                'सीधे व्हाट्सएप पर अपनी बुकिंग भेजें।'
              )}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
