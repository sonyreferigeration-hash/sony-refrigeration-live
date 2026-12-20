import { SERVICES_DATA } from '../../data/servicesData';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ServiceCard } from './ServiceCard';

export function ServicesGridSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="services"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-tag">{t('services.tag')}</span>
          <h2 className="section-title">{t('services.title')}</h2>
          <p className="section-desc">{t('services.desc')}</p>
          <div className="gold-divider" />
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
