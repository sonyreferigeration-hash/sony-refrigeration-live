import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  Phone,
  Search,
} from 'lucide-react';
import sparesLuxurySvg from '../assets/images/spare-parts-luxury.svg';
import { PageBanner } from '../components/common/PageBanner';
import { SeoHead } from '../components/common/SeoHead';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SPARE_PART_CATEGORIES, SPARE_PARTS_INVENTORY } from '../data/sparePartsData';
import { useLanguage } from '../hooks/useLanguage';
import { whatsappService } from '../services/whatsappService';
import { buildPageSchema } from '../utils/schemaBuilder';

export function SparePartsPage() {
  const { t, pick } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLegacySvg, setShowLegacySvg] = useState(false);

  const schema = buildPageSchema({
    pageType: 'AutoPartsStore',
    description:
      'Wholesale and retail distributor of original refrigeration, air conditioning, and home appliance replacement parts in Padrauna.',
    canonicalPath: '/spare-parts',
  });

  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPARE_PARTS_INVENTORY.filter((item) => {
      const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      return (
        item.componentEn.toLowerCase().includes(q) ||
        item.componentHi.toLowerCase().includes(q) ||
        item.specsEn.toLowerCase().includes(q) ||
        item.compatibilityEn.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <SeoHead
        title="Genuine Spare Parts in Padrauna | HVAC & Appliance Components | Sony Refrigeration"
        description="Authorized wholesale & retail supplier of authentic HVAC & home appliance spare parts in Padrauna, Kushinagar since 1999. Refrigerants, copper tubing, compressors, capacitors & PCB boards. Call +91 7753054090."
        keywords="Spare Parts in Padrauna, AC Spares Kushinagar, Refrigerator Parts Padrauna, AC Refrigerant Gas R32 R410, Copper Pipe Coil Padrauna, HVAC Wholesale Uttar Pradesh"
        canonicalPath="/spare-parts"
        schema={schema}
      />

      <PageBanner
        breadcrumbs={[
          { label: t('common.home'), to: '/' },
          { label: pick('Spare Parts Counter', 'स्पेयर पार्ट्स काउंटर') },
        ]}
        title={pick(
          'Genuine HVAC & Appliance Spare Parts in Padrauna',
          'पडरौना में असली एसी व अप्लायंस स्पेयर पार्ट्स'
        )}
        description={pick(
          'Wholesale and retail distributor of original refrigeration, air conditioning, and home appliance parts across Kushinagar district since 1999.',
          '1999 से कुशीनगर जिले में ओरिजिनल रेफ्रिजरेशन, एसी और घरेलू उपकरण स्पेयर पार्ट्स के थोक एवं खुदरा विक्रेता।'
        )}
      />

      <section className="section">
        <div className="container content-grid">
          <article className="article-content">
            <div className="article-hero-media">
              <img
                src={showLegacySvg ? '/images/spare-parts.svg' : sparesLuxurySvg}
                alt="HVAC and Appliance Spare Parts in Padrauna"
                style={
                  showLegacySvg
                    ? { background: '#f8fafc', objectFit: 'contain', padding: '1.5rem' }
                    : undefined
                }
              />
              <button
                type="button"
                className="service-blueprint-btn"
                onClick={() => setShowLegacySvg((prev) => !prev)}
              >
                <Layers size={13} aria-hidden="true" />
                <span>
                  {showLegacySvg
                    ? pick('Luxury Studio View', 'स्टूडियो दृश्य')
                    : pick('Original Technical Diagram', 'तकनीकी चित्र')}
                </span>
              </button>
            </div>

            <h2>
              {pick(
                'Your Trusted Spare Parts Counter in Padrauna, Kushinagar',
                'पडरौना, कुशीनगर में आपका भरोसेमंद स्पेयर पार्ट्स काउंटर'
              )}
            </h2>
            <p>
              {pick(
                'Substandard and counterfeit cooling components cause repeated breakdowns, higher electricity consumption, and can even permanently damage compressors. At Sony Refrigeration & Spares (Est. 1999), we supply certified, 100% original OEM replacement components to local technicians, contractors, business owners, and households across Kushinagar.',
                'नकली या कमजोर कूलिंग पार्ट्स से उपकरण बार-बार खराब होते हैं, बिजली बिल बढ़ता है और कंप्रेसर खराब होने का खतरा रहता है। सोनी रेफ्रिजरेशन एंड स्पेयर्स (स्थापित 1999) में हम कुशीनगर के तकनीशियनों, दुकानदारों और परिवारों को 100% असली OEM पार्ट्स उपलब्ध कराते हैं।'
              )}
            </p>

            <h3>
              {pick(
                'Core Component Categories Available in Stock',
                'स्टॉक में उपलब्ध प्रमुख स्पेयर पार्ट्स श्रेणियां'
              )}
            </h3>
            <p>
              {pick(
                'Visit our Padrauna counter or place bulk phone orders with same-day local dispatch:',
                'हमारे पडरौना काउंटर पर आएं या फोन/व्हाट्सएप द्वारा थोक व खुदरा ऑर्डर करें:'
              )}
            </p>

            <div className="parts-toolbar">
              <div
                className="gallery-filter-buttons"
                style={{ marginBottom: 0, justifyContent: 'flex-start' }}
              >
                {SPARE_PART_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`gallery-filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    style={{ padding: '0.45rem 0.95rem', fontSize: '0.8rem' }}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {pick(cat.labelEn, cat.labelHi)}
                  </button>
                ))}
              </div>

              <div className="parts-search-box">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  className="form-control parts-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={pick('Search gas, compressor, capacitor...', 'पार्ट्स खोजें...')}
                  aria-label="Search spare parts inventory"
                />
              </div>
            </div>

            <div className="parts-table-wrap">
              <table className="parts-table">
                <thead>
                  <tr>
                    <th>{pick('Component Category', 'पार्ट्स श्रेणी')}</th>
                    <th>{pick('Specifications / Types', 'विवरण / प्रकार')}</th>
                    <th>{pick('Compatible Equipment', 'उपयोग उपकरण')}</th>
                    <th>{pick('Availability', 'उपलब्धता')}</th>
                    <th>{pick('Enquire', 'पूछताछ')}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredParts.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>
                        {pick(
                          'No matching component found. Message us on WhatsApp for custom OEM sourcing.',
                          'कोई मिलता-जुलता पार्ट नहीं मिला। कृपया व्हाट्सएप पर सीधे पूछें।'
                        )}
                      </td>
                    </tr>
                  ) : (
                    filteredParts.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <strong style={{ color: 'var(--gold-200)' }}>
                            {pick(row.componentEn, row.componentHi)}
                          </strong>
                        </td>
                        <td>{pick(row.specsEn, row.specsHi)}</td>
                        <td>{pick(row.compatibilityEn, row.compatibilityHi)}</td>
                        <td>
                          <span className="stock-pill">
                            {pick(row.availabilityEn, row.availabilityHi)}
                          </span>
                        </td>
                        <td>
                          <a
                            href={whatsappService.buildQuickLink(
                              `Hello Sony Refrigeration & Spares, please share stock & price for ${row.componentEn} (${row.specsEn}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-card-wa"
                          >
                            <MessageCircle size={13} aria-hidden="true" />
                            <span>{pick('Price', 'भाव पूछें')}</span>
                          </a>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <h3>
              {pick(
                'Why Technicians and Households Choose Sony Spares',
                'तकनीशियन और परिवार सोनी स्पेयर्स क्यों चुनते हैं'
              )}
            </h3>
            <ul className="solutions-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>{pick('Zero Counterfeits:', 'नकली सामान से पूर्ण बचाव:')}</strong>{' '}
                  {pick(
                    'All refrigerants and electrical items are factory sealed with authentic brand labeling.',
                    'सभी रेफ्रिजरेंट सिलेंडर और इलेक्ट्रिकल पार्ट्स फैक्ट्री सील्ड और असली होते हैं।'
                  )}
                </div>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>
                    {pick('Technician & Wholesale Rates:', 'तकनीशियन एवं थोक विशेष दरें:')}
                  </strong>{' '}
                  {pick(
                    'Special discounted rate slabs for independent HVAC technicians and repair shops in Kushinagar district.',
                    'कुशीनगर जिले के मैकेनिक और रिपेयर दुकानदारों के लिए विशेष थोक दरें।'
                  )}
                </div>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>{pick('Accurate Parts Matching:', 'सटीक पार्ट्स मिलान:')}</strong>{' '}
                  {pick(
                    'Bring your old defective sample or model number to our Padrauna counter; our parts specialists will match the exact specifications.',
                    'अपना पुराना खराब सैंपल या मॉडल नंबर लाएं; हमारे विशेषज्ञ बिल्कुल सही स्पेसिफिकेशन का पार्ट उपलब्ध कराएंगे।'
                  )}
                </div>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>{pick('Complete Repair Accessories:', 'संपूर्ण रिपेयर टूल्स व सामग्री:')}</strong>{' '}
                  {pick(
                    'Silver brazing rods (0%, 2%, 5%), flux powder, manifold charging hoses, quick couplers, and flare tools.',
                    'सिल्वर ब्रेजिंग रॉड (0%, 2%, 5%), फ्लक्स पाउडर, मैनिफोल्ड होज, क्विक कपलर और फ्लेयर टूल्स।'
                  )}
                </div>
              </li>
            </ul>

            <div className="callout-gold-box">
              <h4>
                {pick(
                  'Inquire About Spare Part Availability or Price',
                  'स्पेयर पार्ट की उपलब्धता या कीमत जानें'
                )}
              </h4>
              <p>
                {pick(
                  'Send a photo of your required part on WhatsApp or call our Padrauna counter for immediate stock confirmation and pricing.',
                  'तुरंत स्टॉक और कीमत जानने के लिए अपने आवश्यक पार्ट की फोटो व्हाट्सएप करें या कॉल करें।'
                )}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-sm">
                  <Phone size={15} aria-hidden="true" />
                  <span>
                    {pick('Call Parts Counter:', 'कॉल करें:')} {BUSINESS_INFO.phoneDisplay}
                  </span>
                </a>
                <a
                  href={whatsappService.buildQuickLink(
                    'Hello Sony Refrigeration, I need a price quote for a spare part'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>{pick('WhatsApp Part Photo', 'फोटो भेजकर भाव पूछें')}</span>
                </a>
              </div>
            </div>
          </article>

          <aside className="sidebar">
            <div className="sidebar-cta-box">
              <h4>{pick('Parts Counter Helpline', 'पार्ट्स काउंटर हेल्पलाइन')}</h4>
              <p>
                {pick(
                  'Instant pricing and inventory check in Padrauna.',
                  'पडरौना में तुरंत कीमत और स्टॉक की जानकारी।'
                )}
              </p>
              <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-block btn-sm mb-1">
                <Phone size={15} aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={whatsappService.buildQuickLink(
                  'Hello Sony Refrigeration, Spare Parts Availability Enquiry'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-block btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{pick('WhatsApp Order', 'व्हाट्सएप ऑर्डर')}</span>
              </a>
            </div>

            <div className="sidebar-card">
              <h4 className="sidebar-title">{t('map.addrLabel')}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                {pick(BUSINESS_INFO.address.fullEn, BUSINESS_INFO.address.fullHi)}
                <br />
                {pick(BUSINESS_INFO.hours.en, BUSINESS_INFO.hours.hi)}
              </p>
              <Link to="/contact-us" className="btn-card-link" style={{ fontSize: '0.86rem' }}>
                <span>{pick('View Directions', 'दिशा-निर्देश देखें')}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <EnquiryForm
              defaultService="Spare Parts Purchase Enquiry"
              idPrefix="spares"
              title={pick('Spare Parts Enquiry', 'स्पेयर पार्ट्स पूछताछ')}
              subtitle={pick(
                'Need fitting or bulk quote? Submit below.',
                'कीमत या फिटिंग के लिए विवरण भरें।'
              )}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
