import { HeroSection } from '../components/sections/HeroSection';
import { TrustStrip } from '../components/sections/TrustStrip';
import { BrandStrip } from '../components/sections/BrandStrip';
import { ServicesGridSection } from '../components/services/ServicesGridSection';
import { BookingSection } from '../components/sections/BookingSection';
import { GallerySection } from '../components/sections/GallerySection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { LocationSection } from '../components/sections/LocationSection';
import { SeoHead } from '../components/common/SeoHead';
import { buildPageSchema } from '../utils/schemaBuilder';

export function HomePage() {
  const schema = buildPageSchema({ pageType: 'Home', canonicalPath: '/' });

  return (
    <>
      <SeoHead
        title="Sony Refrigeration & Spares | Cooling Solutions Since 1999 | Padrauna, Kushinagar"
        description="Sony Refrigeration & Spares (Est. 1999) — Cooling Solutions Since 1999 in Padrauna, Kushinagar, UP 274304. Expert AC, Refrigerator, Washing Machine, Microwave & Deep Freezer repair plus OEM HVAC spare parts. Call +91 7753054090."
        keywords="AC Repair in Padrauna, AC Service in Padrauna, Refrigerator Repair in Padrauna, Washing Machine Repair in Kushinagar, Home Appliance Repair in Kushinagar, Deep Freezer Repair Padrauna, AC Spares Kushinagar"
        canonicalPath="/"
        schema={schema}
      />

      <HeroSection />
      <TrustStrip />
      <BrandStrip />
      <ServicesGridSection />
      <BookingSection />
      <GallerySection />
      <ReviewsSection />
      <LocationSection />
    </>
  );
}
