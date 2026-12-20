import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Box,
  Flame,
  Globe,
  MessageCircle,
  Phone,
  Refrigerator,
  Snowflake,
  Waves,
  Wrench,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';
import { whatsappService } from '../../services/whatsappService';

const DRAWER_SERVICES = [
  { to: '/ac-repair-service', key: 'nav.ac', Icon: Snowflake },
  { to: '/refrigerator-repair', key: 'nav.fridge', Icon: Refrigerator },
  { to: '/washing-machine-repair', key: 'nav.washing', Icon: Waves },
  { to: '/microwave-repair', key: 'nav.microwave', Icon: Flame },
  { to: '/deep-freezer-repair', key: 'nav.freezer', Icon: Box },
  { to: '/spare-parts', key: 'nav.spares', Icon: Wrench },
];

export function MobileDrawer({ isOpen, onClose }) {
  const { t, toggleLanguage } = useLanguage();

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`mobile-drawer ${isOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation Drawer"
        aria-hidden={!isOpen}
      >
        <div className="drawer-header">
          <div>
            <div className="drawer-brand">{BUSINESS_INFO.shortName}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{t('brand.est')}</div>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close menu">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="drawer-menu" aria-label="Mobile Navigation">
          <NavLink
            to="/"
            end
            onClick={onClose}
            className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
          >
            {t('nav.home')}
          </NavLink>

          <span className="drawer-section-label">{t('nav.servicesLabel')}</span>
          <div className="drawer-submenu">
            {DRAWER_SERVICES.map(({ to, key, Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) => `drawer-sublink ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{t(key)}</span>
              </NavLink>
            ))}
          </div>

          <NavLink
            to="/about-us"
            onClick={onClose}
            className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
          >
            {t('nav.about')}
          </NavLink>
          <NavLink
            to="/contact-us"
            onClick={onClose}
            className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
          >
            {t('nav.contact')}
          </NavLink>
        </nav>

        <div className="drawer-footer">
          <button
            type="button"
            className="lang-switcher-btn"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={toggleLanguage}
          >
            <Globe size={15} aria-hidden="true" />
            <span>{t('lang.toggle')}</span>
          </button>
          <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-block btn-sm">
            <Phone size={15} aria-hidden="true" />
            <span>{t('hero.ctaCall')}</span>
          </a>
          <a
            href={whatsappService.buildQuickLink(
              'Hello Sony Refrigeration & Spares, I need doorstep appliance repair service in Padrauna.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-block btn-sm"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>{t('hero.ctaWa')}</span>
          </a>
        </div>
      </aside>
    </>
  );
}
