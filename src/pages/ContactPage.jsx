import { Check, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageBanner } from '../components/common/PageBanner';
import { SeoHead } from '../components/common/SeoHead';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../hooks/useLanguage';
import { whatsappService } from '../services/whatsappService';
import { buildPageSchema } from '../utils/schemaBuilder';

export function ContactPage() {
  const { t, pick } = useLanguage();

  const schema = buildPageSchema({
    pageType: 'ContactPage',
    canonicalPath: '/contact-us',
  });

  return (
    <>
      <SeoHead
        title="Contact Us | Sony Refrigeration & Spares (Est. 1999) | Padrauna, Kushinagar"
        description="Contact Sony Refrigeration & Spares in Padrauna, Kushinagar, UP 274304. Call or WhatsApp +91 7753054090 for doorstep AC, refrigerator, washing machine & microwave repair."
        keywords="Contact Sony Refrigeration Padrauna, AC Repair Phone Number Padrauna, Refrigerator Mechanic Kushinagar, Home Service Padrauna 274304"
        canonicalPath="/contact-us"
        schema={schema}
      />

      <PageBanner
        breadcrumbs={[
          { label: t('common.home'), to: '/' },
          { label: t('nav.contact') },
        ]}
        title={pick('Contact Sony Refrigeration & Spares', 'सोनी रेफ्रिजरेशन एंड स्पेयर्स से संपर्क करें')}
        description={pick(
          'Fast phone support, instant WhatsApp response, and prompt doorstep technician booking in Padrauna & Kushinagar since 1999.',
          'पडरौना व कुशीनगर में त्वरित फोन सपोर्ट, व्हाट्सएप सहायता और होम सर्विस तकनीशियन बुकिंग।'
        )}
      />

      <section className="section">
        <div className="container">
          <div className="contact-cards-grid">
            <div className="contact-info-card">
              <div className="trust-icon-box">
                <Phone size={22} aria-hidden="true" />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--gold-200)', marginBottom: '0.25rem' }}>
                  {pick('Direct Phone Call', 'सीधा फोन कॉल')}
                </h4>
                <p style={{ marginBottom: '0.2rem' }}>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    style={{ color: 'var(--gold-300)', fontWeight: 800, fontSize: '1.15rem' }}
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {pick('Tap to call immediately', 'तुरंत कॉल करने के लिए टैप करें')}
                </span>
              </div>
            </div>

            <div className="contact-info-card">
              <div
                className="trust-icon-box"
                style={{
                  background: 'var(--wa-tint)',
                  borderColor: 'rgba(34,197,94,0.4)',
                  color: '#4ade80',
                }}
              >
                <MessageCircle size={22} aria-hidden="true" />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--gold-200)', marginBottom: '0.25rem' }}>
                  {pick('WhatsApp Helpline', 'व्हाट्सएप हेल्पलाइन')}
                </h4>
                <p style={{ marginBottom: '0.2rem' }}>
                  <a
                    href={whatsappService.buildQuickLink('Hello Sony Refrigeration & Spares, Contact Enquiry')}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#4ade80', fontWeight: 800, fontSize: '1.15rem' }}
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {pick('Instant chat & photo share', 'तुरंत चैट व फोटो शेयर करें')}
                </span>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="trust-icon-box">
                <MapPin size={22} aria-hidden="true" />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--gold-200)', marginBottom: '0.25rem' }}>
                  {pick('Workshop Location', 'वर्कशॉप का पता')}
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                  {pick(BUSINESS_INFO.address.fullEn, BUSINESS_INFO.address.fullHi)}
                </p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {pick(BUSINESS_INFO.hours.en, BUSINESS_INFO.hours.hi)}
                </span>
              </div>
            </div>
          </div>

          <div className="booking-grid" style={{ marginBottom: '3.5rem' }}>
            <div className="booking-info">
              <span className="section-tag">{pick('Cooling Solutions Since 1999.', '1999 से सेवा में')}</span>
              <h2>
                {pick(
                  'Schedule a Home Visit or Spare Part Inquiry',
                  'होम विजिट या स्पेयर पार्ट पूछताछ बुक करें'
                )}
              </h2>
              <p>
                {pick(
                  'Have a question about our repair process, need an estimate, or want to check whether a specific spare part is in stock? Fill out the form or reach out to us directly.',
                  'क्या आपको रिपेयर प्रक्रिया, खर्च के अनुमान या किसी स्पेयर पार्ट के स्टॉक की जानकारी चाहिए? नीचे फॉर्म भरें या सीधे संपर्क करें।'
                )}
              </p>

              <div className="booking-perks">
                <div className="perk-box">
                  <div className="perk-icon">
                    <Check size={18} aria-hidden="true" />
                  </div>
                  <div className="perk-content">
                    <h4>{pick('Doorstep Diagnostics', 'घर पर सटीक जांच')}</h4>
                    <p>
                      {pick(
                        'Complete on-site inspection across Padrauna and Kushinagar.',
                        'पडरौना और कुशीनगर में ऑन-साइट संपूर्ण जांच।'
                      )}
                    </p>
                  </div>
                </div>
                <div className="perk-box">
                  <div className="perk-icon">
                    <Check size={18} aria-hidden="true" />
                  </div>
                  <div className="perk-content">
                    <h4>{pick('Genuine Parts Installed', 'असली स्पेयर पार्ट्स')}</h4>
                    <p>
                      {pick(
                        'Original OEM capacitors, compressors, and sealed refrigerants.',
                        'ओरिजिनल OEM कैपेसिटर, कंप्रेसर और सील्ड रेफ्रिजरेंट।'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold">
                  <Phone size={16} aria-hidden="true" />
                  <span>{t('hero.ctaCall')}</span>
                </a>
                <a
                  href={whatsappService.buildQuickLink('Hello Sony Refrigeration & Spares, I have an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{t('hero.ctaWa')}</span>
                </a>
                <a
                  href={BUSINESS_INFO.maps.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-gold"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>{t('map.openMaps')}</span>
                </a>
              </div>
            </div>

            <EnquiryForm idPrefix="contact" />
          </div>

          <div>
            <h3
              className="font-display"
              style={{ fontSize: '2rem', color: 'var(--gold-200)', marginBottom: '0.5rem' }}
            >
              {pick('Workshop Location & Directions', 'वर्कशॉप लोकेशन और दिशा-निर्देश')}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.35rem' }}>
              {pick(
                'Centrally located in Padrauna, Kushinagar, Uttar Pradesh 274304, India. Technicians dispatched from this base across all tehsils of Kushinagar.',
                'पडरौना, कुशीनगर, उत्तर प्रदेश 274304 में स्थित। यहीं से कुशीनगर के सभी क्षेत्रों में तकनीशियन भेजे जाते हैं।'
              )}
            </p>

            <div className="map-container" style={{ minHeight: '420px' }}>
              <iframe
                title="Sony Refrigeration & Spares Location in Padrauna Kushinagar"
                src={BUSINESS_INFO.maps.embedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
