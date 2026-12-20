import { useState } from 'react';
import { MessageCircle, PenLine, ShieldCheck, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { enquiryService } from '../../services/enquiryService';
import { whatsappService } from '../../services/whatsappService';

const INITIAL_REVIEW = {
  reviewerName: '',
  reviewerLoc: '',
  reviewerComments: '',
};

/**
 * Genuine Customer Reviews & Authentic Feedback Policy Section.
 * Strictly preserves original 100% genuine reviews policy — zero fabricated testimonials or fake ratings.
 */
export function ReviewsSection() {
  const { t, lang, pick } = useLanguage();
  const { ref, isVisible } = useScrollReveal();

  const [values, setValues] = useState(INITIAL_REVIEW);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [lastWaUrl, setLastWaUrl] = useState('');
  const [errorBanner, setErrorBanner] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
    setErrorBanner('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorBanner('');
    setStatusMessage('');

    try {
      const res = await enquiryService.submitAuthenticReview(values, lang);
      if (!res.ok) {
        if (res.mode === 'validation-error') {
          setErrors(res.errors || {});
        } else {
          setErrorBanner(res.message || 'Unable to submit to server.');
          if (res.whatsappUrl) setLastWaUrl(res.whatsappUrl);
        }
        return;
      }

      setErrors({});
      setLastWaUrl(res.whatsappUrl);
      setStatusMessage(t('reviews.submittedBanner'));
      whatsappService.openUrl(res.whatsappUrl);
      setValues(INITIAL_REVIEW);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      ref={ref}
      className={`section section-alt reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-tag">{t('reviews.tag')}</span>
          <h2 className="section-title">{t('reviews.title')}</h2>
          <p className="section-desc">{t('reviews.desc')}</p>
          <div className="gold-divider" />
        </div>

        <div className="testimonials-grid">
          {/* Authentic Feedback Policy Notice */}
          <div className="feedback-policy-notice">
            <span className="badge-policy">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{t('reviews.policyBadge')}</span>
            </span>

            <h3>{t('reviews.policyTitle')}</h3>
            <p>{t('reviews.policyText')}</p>

            <div className="verified-reviews-box">
              <a
                href={BUSINESS_INFO.maps.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-gold"
              >
                <Star size={16} aria-hidden="true" />
                <span>{t('reviews.googleBtn')}</span>
              </a>
              <a
                href={whatsappService.buildQuickLink(
                  'Hello Sony Refrigeration & Spares, I would like to share my genuine service feedback.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{t('reviews.waFeedbackBtn')}</span>
              </a>
            </div>
          </div>

          {/* Real Review Submission Form */}
          <div className="review-submission-card">
            <h4>{t('reviews.writeBtn')}</h4>
            <p>{t('reviews.writeDesc')}</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                {errorBanner && (
                  <div className="form-alert-error" role="alert">
                    {errorBanner}
                  </div>
                )}

                {statusMessage && (
                  <div className="form-alert-success" role="status">
                    <div>{statusMessage}</div>
                    {lastWaUrl && (
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-block',
                          marginTop: '0.5rem',
                          fontWeight: 700,
                          textDecoration: 'underline',
                        }}
                      >
                        {pick('Open Review in WhatsApp →', 'व्हाट्सएप में समीक्षा खोलें →')}
                      </a>
                    )}
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="reviewerName">{t('reviews.form.name')}</label>
                  <input
                    type="text"
                    id="reviewerName"
                    name="reviewerName"
                    value={values.reviewerName}
                    onChange={handleChange}
                    className={`form-control ${errors.reviewerName ? 'has-error' : ''}`}
                    placeholder={t('reviews.form.namePlh')}
                    required
                  />
                  {errors.reviewerName && (
                    <span className="field-error">{errors.reviewerName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="reviewerLoc">{t('reviews.form.loc')}</label>
                  <input
                    type="text"
                    id="reviewerLoc"
                    name="reviewerLoc"
                    value={values.reviewerLoc}
                    onChange={handleChange}
                    className={`form-control ${errors.reviewerLoc ? 'has-error' : ''}`}
                    placeholder={t('reviews.form.locPlh')}
                    required
                  />
                  {errors.reviewerLoc && <span className="field-error">{errors.reviewerLoc}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="reviewerComments">{t('reviews.form.comments')}</label>
                  <textarea
                    id="reviewerComments"
                    name="reviewerComments"
                    value={values.reviewerComments}
                    onChange={handleChange}
                    className={`form-control ${errors.reviewerComments ? 'has-error' : ''}`}
                    placeholder={t('reviews.form.commentsPlh')}
                    required
                  />
                  {errors.reviewerComments && (
                    <span className="field-error">{errors.reviewerComments}</span>
                  )}
                </div>

                <button type="submit" className="btn btn-gold btn-block" disabled={submitting}>
                  <PenLine size={16} aria-hidden="true" />
                  <span>{t('reviews.form.submit')}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
