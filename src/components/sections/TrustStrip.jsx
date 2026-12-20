import { BadgeIndianRupee, Home, Settings, UserCheck } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export function TrustStrip() {
  const { t } = useLanguage();

  const items = [
    { Icon: Home, title: t('trust.t1'), desc: t('trust.d1') },
    { Icon: Settings, title: t('trust.t2'), desc: t('trust.d2') },
    { Icon: UserCheck, title: t('trust.t3'), desc: t('trust.d3') },
    { Icon: BadgeIndianRupee, title: t('trust.t4'), desc: t('trust.d4') },
  ];

  return (
    <section className="trust-strip" aria-label="Service Guarantees">
      <div className="container trust-grid">
        {items.map(({ Icon, title, desc }) => (
          <div className="trust-item" key={title}>
            <div className="trust-icon-box">
              <Icon size={22} aria-hidden="true" />
            </div>
            <div className="trust-info">
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
