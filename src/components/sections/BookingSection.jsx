import { MapPin, Phone, ShieldCheck, Zap } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { EnquiryForm } from '../forms/EnquiryForm';

export function BookingSection({ defaultService = '' }) {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="serviceBooking"
      ref={ref}
      className={`booking-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container booking-grid">
        <div className="booking-info">
          <span className="section-tag">{t('booking.tag')}</span>
          <h2>{t('booking.title')}</h2>
          <p>{t('booking.desc')}</p>

          <div className="booking-perks">
            <div className="perk-box">
              <div className="perk-icon">
                <Zap size={20} aria-hidden="true" />
              </div>
              <div className="perk-content">
                <h4>{t('booking.perk1.title')}</h4>
                <p>{t('booking.perk1.desc')}</p>
              </div>
            </div>

            <div className="perk-box">
              <div className="perk-icon">
                <ShieldCheck size={20} aria-hidden="true" />
              </div>
              <div className="perk-content">
                <h4>{t('booking.perk2.title')}</h4>
                <p>{t('booking.perk2.desc')}</p>
              </div>
            </div>

            <div className="perk-box">
              <div className="perk-icon">
                <MapPin size={20} aria-hidden="true" />
              </div>
              <div className="perk-content">
                <h4>{t('booking.perk3.title')}</h4>
                <p>{t('booking.perk3.desc')}</p>
              </div>
            </div>
          </div>

          <div className="booking-direct-contact">
            <div>
              <h5>{t('booking.preferCall')}</h5>
              <div className="phone-number">{BUSINESS_INFO.phoneDisplay}</div>
            </div>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold">
              <Phone size={17} aria-hidden="true" />
              <span>{t('booking.callTech')}</span>
            </a>
          </div>
        </div>

        <EnquiryForm defaultService={defaultService} idPrefix="section" />
      </div>
    </section>
  );
}
