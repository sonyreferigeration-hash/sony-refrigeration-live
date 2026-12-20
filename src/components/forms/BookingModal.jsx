import { useEffect } from 'react';
import { AlertTriangle, Check, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export function BookingModal({ modalData, onClose }) {
  const { t, pick } = useLanguage();

  useEffect(() => {
    if (!modalData) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [modalData, onClose]);

  if (!modalData) return null;

  const { bookingRef, payload, whatsappUrl, backendPersisted, backendFailedMessage } = modalData;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalBookingTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label={t('modal.close')}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-icon-success">
          {backendFailedMessage ? <AlertTriangle size={28} /> : <Check size={28} strokeWidth={2.8} />}
        </div>

        <h3 id="modalBookingTitle">
          {backendFailedMessage
            ? pick('Server Unavailable — Use WhatsApp', 'सर्वर उपलब्ध नहीं — व्हाट्सएप से भेजें')
            : t('modal.title')}
        </h3>

        <p>
          {backendFailedMessage
            ? backendFailedMessage
            : backendPersisted
              ? t('modal.descBackend')
              : t('modal.descLocal')}
        </p>

        <div className="modal-details">
          <div>
            <strong>{t('modal.ref')}:</strong>{' '}
            <span style={{ color: 'var(--gold-300)', fontWeight: 700 }}>{bookingRef}</span>
          </div>
          <div>
            <strong>{t('modal.customer')}:</strong> <span>{payload.customerName}</span>
          </div>
          <div>
            <strong>{t('modal.service')}:</strong> <span>{payload.serviceType}</span>
          </div>
          <div>
            <strong>{t('modal.address')}:</strong> <span>{payload.serviceAddress}</span>
          </div>
        </div>

        <div className="modal-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-block"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>{t('modal.sendWa')}</span>
          </a>
          <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
            {t('modal.close')}
          </button>
        </div>
      </div>
    </div>
  );
}
