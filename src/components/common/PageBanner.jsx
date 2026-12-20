import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageBanner({ breadcrumbs = [], title, description }) {
  return (
    <section className="page-banner">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <span
                key={`${crumb.label}-${index}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
              >
                {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
                {crumb.to && !isLast ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span className="breadcrumb-current">{crumb.label}</span>
                )}
              </span>
            );
          })}
        </nav>

        <h1 className="page-banner-title">{title}</h1>
        <p className="page-banner-desc">{description}</p>
      </div>
    </section>
  );
}
