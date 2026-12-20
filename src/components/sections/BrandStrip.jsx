import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';

export function BrandStrip() {
  const { pick } = useLanguage();

  return (
    <section className="brands-strip" aria-label="Supported Appliance Brands">
      <div className="container">
        <div className="brands-strip-label">
          {pick(
            'Authorized-Standard Multi-Brand Service & OEM Spares Since 1999',
            '1999 से सभी प्रमुख ब्रांड्स की रिपेयरिंग व असली स्पेयर पार्ट्स'
          )}
        </div>
        <div className="brands-chips">
          {BUSINESS_INFO.brandsSupported.map((brand) => (
            <span className="brand-chip" key={brand}>
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
