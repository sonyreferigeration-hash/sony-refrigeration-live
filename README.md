# Sony Refrigeration & Spares — React + Vite Application

**Cooling Solutions Since 1999.**  
Padrauna, Kushinagar, Uttar Pradesh 274304, India  
Phone / WhatsApp: `+91 7753054090`

---

## Project Architecture

```text
sony-refrigeration-react/
├── public/
│   ├── images/                  # Preserved original logo, favicon & SVG diagrams
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   ├── images/              # Luxury Black & Gold studio photography & custom SVGs
│   │   └── legacy/              # Preserved copy of all original SVG assets
│   ├── components/
│   │   ├── common/              # PageBanner, ScrollToTop, SeoHead
│   │   ├── forms/               # EnquiryForm, BookingModal
│   │   ├── layout/              # TopBar, Navbar, MobileDrawer, Footer, FloatingActions
│   │   ├── sections/            # HeroSection, TrustStrip, BrandStrip, BookingSection, GallerySection, ReviewsSection, LocationSection
│   │   └── services/            # ServiceCard, ServicesGridSection, ServicePageTemplate
│   ├── config/
│   │   └── env.js               # Environment-driven backend configuration
│   ├── context/
│   │   └── LanguageContext.jsx  # English / Hindi bilingual context (persisted in localStorage)
│   ├── data/                    # businessInfo, servicesData, sparePartsData, galleryData, translations
│   ├── hooks/                   # useLanguage, useEnquiryForm, useSeo, useScrollReveal
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/                   # All 9 routes + 404 NotFoundPage
│   ├── services/                # apiClient, enquiryService, firebaseAdapter, whatsappService
│   ├── styles/                  # tokens, global, animations, layout, components
│   └── utils/                   # validators, formatters, schemaBuilder
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Development & Production Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Build optimized production bundle (outputs to dist/)
npm run build

# 4. Preview production build locally (http://localhost:4173)
npm run preview
```

## Backend-Ready Configuration (Disabled by Default)

The application runs in **No-Backend / WhatsApp-First mode** (`VITE_BACKEND_ENABLED=false`) and never fabricates database submissions.  
To connect a future Node.js REST API or Firebase Firestore backend, copy `.env.example` to `.env`, set `VITE_BACKEND_ENABLED=true`, and configure either `VITE_API_BASE_URL` (for Node.js) or the `VITE_FIREBASE_*` keys with `VITE_BACKEND_PROVIDER=firebase`.
