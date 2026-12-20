import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';
import { whatsappService } from '../../services/whatsappService';

export function FloatingActions() {
  const { pick } = useLanguage();
  const waHref = whatsappService.buildQuickLink(
    'Hello Sony Refrigeration & Spares, I need appliance repair service in Padrauna/Kushinagar.'
  );

  return (
    <>
      {/* Desktop & Mobile Floating Quick Buttons */}
      <div className="floating-actions" aria-label="Quick Contact Actions">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn float-btn-wa"
          aria-label="Chat on WhatsApp with Sony Refrigeration"
        >
          <MessageCircle size={24} aria-hidden="true" />
          <span className="float-btn-tooltip">
            {pick('Chat on WhatsApp', 'व्हाट्सएप चैट')}
          </span>
        </a>
        <a
          href={BUSINESS_INFO.phoneHref}
          className="float-btn float-btn-call"
          aria-label="Call Sony Refrigeration immediately"
        >
          <Phone size={22} aria-hidden="true" />
          <span className="float-btn-tooltip">
            {pick(`Call: ${BUSINESS_INFO.phoneShort}`, `कॉल: ${BUSINESS_INFO.phoneShort}`)}
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="mobile-bottom-bar" aria-label="Mobile Emergency Call Bar">
        <a href={BUSINESS_INFO.phoneHref} className="btn btn-gold btn-block btn-sm">
          <Phone size={15} aria-hidden="true" />
          <span>{pick(`Call: ${BUSINESS_INFO.phoneShort}`, `कॉल: ${BUSINESS_INFO.phoneShort}`)}</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp btn-block btn-sm"
        >
          <MessageCircle size={15} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
