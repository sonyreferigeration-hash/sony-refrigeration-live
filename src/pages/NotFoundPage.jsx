import { Link } from 'react-router-dom';
import { Home, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../hooks/useLanguage';

export function NotFoundPage() {
  const { pick } = useLanguage();

  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: '640px' }}>
        <span className="section-tag">404</span>
        <h1 className="section-title">
          {pick('Page Not Found', 'पृष्ठ उपलब्ध नहीं है')}
        </h1>
        <p className="section-desc" style={{ marginBottom: '2rem' }}>
          {pick(
            'The page you are looking for has moved or does not exist. Return to Sony Refrigeration & Spares homepage or call us directly.',
            'आप जिस पृष्ठ की तलाश कर रहे हैं वह उपलब्ध नहीं है। मुख्य पृष्ठ पर लौटें या सीधे कॉल करें।'
          )}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-gold">
            <Home size={16} aria-hidden="true" />
            <span>{pick('Return Home', 'मुख्य पृष्ठ पर जाएं')}</span>
          </Link>
          <a href={BUSINESS_INFO.phoneHref} className="btn btn-outline-gold">
            <Phone size={16} aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
