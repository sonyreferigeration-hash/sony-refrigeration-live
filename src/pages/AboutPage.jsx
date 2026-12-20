import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Clock,
  Handshake,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PageBanner } from '../components/common/PageBanner';
import { SeoHead } from '../components/common/SeoHead';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../hooks/useLanguage';
import { whatsappService } from '../services/whatsappService';
import { buildPageSchema } from '../utils/schemaBuilder';

export function AboutPage() {
  const { t, pick } = useLanguage();

  const schema = buildPageSchema({
    pageType: 'AboutPage',
    canonicalPath: '/about-us',
  });

  const values = [
    {
      Icon: Search,
      titleEn: 'Transparent Diagnostics',
      titleHi: 'पारदर्शी एवं सटीक जांच',
      descEn:
        'We believe in pinpointing the true root cause before quoting a repair. No unnecessary part replacements.',
      descHi:
        'हम किसी भी रिपेयर का खर्च बताने से पहले असली खराबी की पहचान करते हैं। अनावश्यक पार्ट बदलने से बचाव।',
    },
    {
      Icon: ShieldCheck,
      titleEn: '100% Genuine Spare Parts',
      titleHi: '100% असली स्पेयर पार्ट्स',
      descEn:
        'Every capacitor, relay, sensor, copper fitting, and refrigerant cylinder we install is authentic and verified.',
      descHi:
        'हमारे द्वारा लगाया गया प्रत्येक कैपेसिटर, रिले, सेंसर, कॉपर पाइप और गैस सिलेंडर पूर्णतः प्रमाणित है।',
    },
    {
      Icon: Clock,
      titleEn: 'Prompt Doorstep Response',
      titleHi: 'त्वरित होम सर्विस',
      descEn:
        "We respect our customers' time. When an appliance breaks down, our technicians prioritize timely visits.",
      descHi:
        'हम अपने ग्राहकों के समय का सम्मान करते हैं। उपकरण खराब होने पर तुरंत विजिट को प्राथमिकता देते हैं।',
    },
    {
      Icon: Handshake,
      titleEn: 'No Fabricated Claims',
      titleHi: 'कोई नकली दावा नहीं',
      descEn:
        'We let our honest work since 1999 speak for itself. We never display fake reviews, bogus certificates, or inflated claims.',
      descHi:
        '1999 से हमारा ईमानदार काम ही हमारी पहचान है। हम कभी भी नकली रिव्यू या झूठे दावे नहीं दिखाते।',
    },
  ];

  return (
    <>
      <SeoHead
        title="About Us | Sony Refrigeration & Spares (Est. 1999) | Padrauna, Kushinagar"
        description="Learn about Sony Refrigeration & Spares — Cooling Solutions Since 1999 in Padrauna, Kushinagar, UP 274304. Honest diagnostics, genuine HVAC spare parts, and doorstep repair. Call +91 7753054090."
        keywords="About Sony Refrigeration Padrauna, Cooling Solutions Since 1999, Appliance Repair Padrauna, HVAC Technicians Kushinagar, Home Appliance Repair in Kushinagar"
        canonicalPath="/about-us"
        schema={schema}
      />

      <PageBanner
        breadcrumbs={[
          { label: t('common.home'), to: '/' },
          { label: t('nav.about') },
        ]}
        title={pick(
          'About Sony Refrigeration & Spares',
          'सोनी रेफ्रिजरेशन एंड स्पेयर्स के बारे में'
        )}
        description={pick(
          'Cooling Solutions Since 1999 — Dedicated to honest diagnostics, professional workmanship, and authentic HVAC & home appliance care in Padrauna, Kushinagar.',
          '1999 से भरोसेमंद कूलिंग समाधान — पडरौना, कुशीनगर में ईमानदार जांच, कुशल कारीगरी और असली स्पेयर पार्ट्स के लिए समर्पित।'
        )}
      />

      <section className="section">
        <div className="container content-grid">
          <article className="article-content">
            <div className="hero-badge" style={{ marginBottom: '1rem' }}>
              <Award size={15} aria-hidden="true" />
              <span>
                {pick(
                  `Serving Padrauna & Kushinagar Since ${BUSINESS_INFO.established}`,
                  `${BUSINESS_INFO.established} से पडरौना व कुशीनगर की सेवा में`
                )}
              </span>
            </div>

            <h2>{pick('Who We Are', 'हमारी पहचान एवं विरासत')}</h2>
            <p>
              <strong>Sony Refrigeration &amp; Spares</strong>{' '}
              {pick(
                'is a locally rooted HVAC, refrigeration, and home appliance repair enterprise established in 1999 in Padrauna, Kushinagar, Uttar Pradesh (PIN: 274304). Founded on the principles of technical integrity and honest pricing, we serve both household consumers and commercial businesses throughout Kushinagar district.',
                'पडरौना, कुशीनगर, उत्तर प्रदेश (पिन: 274304) में 1999 में स्थापित एक विश्वसनीय HVAC, रेफ्रिजरेशन और घरेलू उपकरण रिपेयर केंद्र है। ईमानदार मूल्य और तकनीकी दक्षता के सिद्धांतों पर आधारित हमारी सेवाएं घरों और व्यापारियों दोनों के लिए उपलब्ध हैं।'
              )}
            </p>
            <p>
              {pick(
                'Unlike unorganized contractors who often misdiagnose faults or fit low-grade counterfeit spares, Sony Refrigeration operates both an advanced repair workshop and a dedicated genuine spare parts counter. This integrated model ensures our customers receive genuine replacement parts at competitive prices, backed by hands-on technical expertise.',
                'बिना अनुभव वाले कारीगरों के विपरीत, सोनी रेफ्रिजरेशन अपनी आधुनिक वर्कशॉप और समर्पित असली स्पेयर पार्ट्स काउंटर दोनों संचालित करता है — जिससे ग्राहकों को उचित कीमत पर असली पार्ट्स और अनुभवी तकनीक का भरोसा मिलता है।'
              )}
            </p>

            <h3>{pick('Our Core Values', 'हमारे प्रमुख मूल्य')}</h3>
            <div className="checklist-grid">
              {values.map(({ Icon, titleEn, titleHi, descEn, descHi }) => (
                <div className="check-item" key={titleEn}>
                  <span className="check-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h5>{pick(titleEn, titleHi)}</h5>
                    <p>{pick(descEn, descHi)}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3>{pick('Our Infrastructure in Padrauna', 'पडरौना में हमारी कार्यशाला सुविधाएं')}</h3>
            <p>
              {pick(
                'Our facility in Padrauna is equipped with precision diagnostic instruments including:',
                'पडरौना स्थित हमारी वर्कशॉप आधुनिक जांच उपकरणों से सुसज्जित है:'
              )}
            </p>
            <ul className="solutions-list">
              <li>
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>
                    {pick('Digital Inverter Test Station:', 'डिजिटल इन्वर्टर टेस्ट स्टेशन:')}
                  </strong>{' '}
                  {pick(
                    'Oscilloscopes and multimeters for micro-level testing of inverter AC and refrigerator PCBs.',
                    'इन्वर्टर एसी और फ्रिज पीसीबी की सूक्ष्म जांच के लिए आधुनिक मल्टीमीटर और टेस्टिंग बेंच।'
                  )}
                </div>
              </li>
              <li>
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>
                    {pick('Pressure & Evacuation Bench:', 'प्रेशर एवं वैक्यूम बेंच:')}
                  </strong>{' '}
                  {pick(
                    'Two-stage rotary vane vacuum pumps and calibrated manifold gauges for zero-moisture refrigeration charging.',
                    'नमी-रहित गैस चार्जिंग के लिए टू-स्टेज वैक्यूम पंप और कैलिब्रेटेड मैनिफोल्ड गेज।'
                  )}
                </div>
              </li>
              <li>
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>
                    {pick('Silver Brazing & Nitrogen Testing Bay:', 'सिल्वर ब्रेजिंग व नाइट्रोजन टेस्टिंग बे:')}
                  </strong>{' '}
                  {pick(
                    'For hermetically sealed copper piping and leak detection under high nitrogen pressure.',
                    'उच्च नाइट्रोजन प्रेशर पर कॉपर पाइप लीक टेस्टिंग व सिल्वर ब्रेजिंग।'
                  )}
                </div>
              </li>
              <li>
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>
                    {pick('Genuine Spare Parts Warehouse:', 'असली स्पेयर पार्ट्स भंडार:')}
                  </strong>{' '}
                  {pick(
                    'Carrying ready inventory of OEM compressors, fans, defrost parts, and refrigerants.',
                    'OEM कंप्रेसर, फैन मोटर, डीफ्रॉस्ट पार्ट्स और शुद्ध रेफ्रिजरेंट गैसों का तैयार स्टॉक।'
                  )}
                </div>
              </li>
            </ul>

            <h3>{pick('Areas We Serve in Kushinagar District', 'कुशीनगर जिले में हमारे सेवा क्षेत्र')}</h3>
            <p>
              {pick('Our doorstep service fleet covers:', 'हमारी होम सर्विस टीम इन क्षेत्रों में सेवा देती है:')}{' '}
              <strong>{BUSINESS_INFO.serviceAreas.join(', ')}</strong>.
            </p>

            <div className="callout-gold-box">
              <h4>
                {pick(
                  'Experience the Sony Refrigeration Difference',
                  '1999 से भरोसेमंद सोनी रेफ्रिजरेशन का अनुभव लें'
                )}
              </h4>
              <p>
                {pick(
                  'Whether you need emergency cooling restoration or want to consult our parts counter, we are ready to assist.',
                  'चाहे आपातकालीन रिपेयर चाहिए या असली स्पेयर पार्ट्स की जानकारी, हमारी टीम सहायता के लिए तैयार है।'
                )}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-sm">
                  <Phone size={15} aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <Link to="/contact-us" className="btn btn-outline-gold btn-sm">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{pick('Contact & Location', 'संपर्क एवं पता')}</span>
                </Link>
              </div>
            </div>
          </article>

          <aside className="sidebar">
            <div className="sidebar-cta-box">
              <h4>{pick('Have an Appliance Issue?', 'उपकरण में कोई समस्या है?')}</h4>
              <p>
                {pick(
                  'Book a qualified technician visit in Padrauna or Kushinagar today.',
                  'पडरौना व कुशीनगर में आज ही अनुभवी तकनीशियन की होम विजिट बुक करें।'
                )}
              </p>
              <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-block btn-sm mb-1">
                <Phone size={15} aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={whatsappService.buildQuickLink(
                  'Hello Sony Refrigeration & Spares, I would like to book a technician visit.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-block btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{t('hero.ctaWa')}</span>
              </a>
            </div>

            <div className="sidebar-card">
              <h4 className="sidebar-title">{pick('Business Information', 'व्यवसाय विवरण')}</h4>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div>
                  <strong style={{ color: 'var(--gold-200)' }}>Business Name:</strong>{' '}
                  {BUSINESS_INFO.name}
                </div>
                <div>
                  <strong style={{ color: 'var(--gold-200)' }}>Established:</strong>{' '}
                  {BUSINESS_INFO.established}
                </div>
                <div>
                  <strong style={{ color: 'var(--gold-200)' }}>Tagline:</strong>{' '}
                  {BUSINESS_INFO.taglineEn}
                </div>
                <div>
                  <strong style={{ color: 'var(--gold-200)' }}>Location:</strong>{' '}
                  {BUSINESS_INFO.address.fullEn}
                </div>
                <div>
                  <strong style={{ color: 'var(--gold-200)' }}>Phone / WhatsApp:</strong>{' '}
                  {BUSINESS_INFO.phoneDisplay}
                </div>
                <div>
                  <strong style={{ color: 'var(--gold-200)' }}>Hours:</strong>{' '}
                  {BUSINESS_INFO.hours.en}
                </div>
              </div>
            </div>

            <div className="sidebar-card">
              <h4 className="sidebar-title">{pick('Authentic Reviews', 'वास्तविक समीक्षाएं')}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                {pick(
                  'We invite every customer to share their honest feedback on Google Maps or via WhatsApp.',
                  'हम प्रत्येक ग्राहक को गूगल मैप्स या व्हाट्सएप पर अपनी ईमानदार राय साझा करने के लिए आमंत्रित करते हैं।'
                )}
              </p>
              <Link to="/#reviews" className="btn-card-link" style={{ fontSize: '0.86rem' }}>
                <span>{pick('View Reviews Policy', 'समीक्षा नीति देखें')}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
