import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  Phone,
  Snowflake,
  Refrigerator,
  Waves,
  Flame,
  Box,
  Wrench,
} from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';

const SERVICE_NAV_ITEMS = [
  { to: '/ac-repair-service', key: 'nav.ac', Icon: Snowflake },
  { to: '/refrigerator-repair', key: 'nav.fridge', Icon: Refrigerator },
  { to: '/washing-machine-repair', key: 'nav.washing', Icon: Waves },
  { to: '/microwave-repair', key: 'nav.microwave', Icon: Flame },
  { to: '/deep-freezer-repair', key: 'nav.freezer', Icon: Box },
  { to: '/spare-parts', key: 'nav.spares', Icon: Wrench },
];

export function Navbar({ onOpenDrawer }) {
  const { t, pick } = useLanguage();
  const { pathname } = useLocation();

  const isServiceActive = SERVICE_NAV_ITEMS.some((item) => item.to === pathname);

  return (
    <header className="main-header">
      <div className="container header-wrapper">
        <Link to="/" className="brand-lockup" aria-label={`${BUSINESS_INFO.name} Homepage`}>
          <span className="brand-logo-frame">
            <img
              src={BUSINESS_INFO.logoPath}
              alt={`${BUSINESS_INFO.name} Logo`}
              className="brand-logo-img"
            />
          </span>
          <span className="brand-heritage-pill">
            <span className="brand-heritage-year">{t('brand.est')}</span>
            <span className="brand-heritage-tagline">
              {pick(BUSINESS_INFO.taglineEn, BUSINESS_INFO.taglineHi)}
            </span>
          </span>
        </Link>

        <nav className="nav-menu" aria-label="Main Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('nav.home')}
          </NavLink>

          <div className="nav-item-dropdown">
            <Link
              to="/ac-repair-service"
              className={`nav-link ${isServiceActive ? 'active' : ''}`}
              aria-haspopup="true"
            >
              <span>{t('nav.services')}</span>
              <ChevronDown size={15} aria-hidden="true" />
            </Link>
            <div className="dropdown-menu" role="menu">
              {SERVICE_NAV_ITEMS.map(({ to, key, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  role="menuitem"
                  className={({ isActive }) => `dropdown-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{t(key)}</span>
                </NavLink>
              ))}
            </div>
          </div>

          <NavLink
            to="/spare-parts"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {t('nav.spares')}
          </NavLink>
          <NavLink
            to="/about-us"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {t('nav.about')}
          </NavLink>
          <NavLink
            to="/contact-us"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {t('nav.contact')}
          </NavLink>
        </nav>

        <div className="header-actions">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="btn-header-call"
            aria-label={`Click to call ${BUSINESS_INFO.name}`}
          >
            <Phone size={15} aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneShort}</span>
          </a>

          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={onOpenDrawer}
            aria-label="Open mobile navigation menu"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
