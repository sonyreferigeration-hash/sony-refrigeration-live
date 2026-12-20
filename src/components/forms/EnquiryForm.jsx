import { CalendarCheck, Lock, MessageCircle } from 'lucide-react';
import { BOOKING_SERVICE_OPTIONS } from '../../data/servicesData';
import { useEnquiryForm } from '../../hooks/useEnquiryForm';
import { useLanguage } from '../../hooks/useLanguage';
import { BookingModal } from './BookingModal';

export function EnquiryForm({
  defaultService = '',
  title,
  subtitle,
  idPrefix = 'home',
}) {
  const { t, pick } = useLanguage();
  const {
    values,
    errors,
    isSubmitting,
    submitError,
    modalData,
    backendEnabled,
    handleChange,
    handleSubmit,
    handleDirectWhatsApp,
    closeModal,
  } = useEnquiryForm(defaultService);

  return (
    <>
      <div className="booking-card">
        <h3>{title || t('booking.cardTitle')}</h3>
        <p>{subtitle || t('booking.cardDesc')}</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            {submitError && (
              <div className="form-alert-error" role="alert">
                {submitError}
              </div>
            )}

            <div className="form-group">
              <label htmlFor={`${idPrefix}-customerName`}>{t('booking.form.name')}</label>
              <input
                type="text"
                id={`${idPrefix}-customerName`}
                name="customerName"
                value={values.customerName}
                onChange={handleChange}
                className={`form-control ${errors.customerName ? 'has-error' : ''}`}
                placeholder={t('booking.form.namePlh')}
                required
              />
              {errors.customerName && <span className="field-error">{errors.customerName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor={`${idPrefix}-customerPhone`}>{t('booking.form.phone')}</label>
              <input
                type="tel"
                id={`${idPrefix}-customerPhone`}
                name="customerPhone"
                value={values.customerPhone}
                onChange={handleChange}
                className={`form-control ${errors.customerPhone ? 'has-error' : ''}`}
                placeholder={t('booking.form.phonePlh')}
                inputMode="tel"
                required
              />
              {errors.customerPhone && <span className="field-error">{errors.customerPhone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor={`${idPrefix}-serviceType`}>{t('booking.form.service')}</label>
              <select
                id={`${idPrefix}-serviceType`}
                name="serviceType"
                value={values.serviceType}
                onChange={handleChange}
                className={`form-control ${errors.serviceType ? 'has-error' : ''}`}
                required
              >
                <option value="">{t('booking.form.servicePlh')}</option>
                {BOOKING_SERVICE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {pick(opt.labelEn, opt.labelHi)}
                  </option>
                ))}
              </select>
              {errors.serviceType && <span className="field-error">{errors.serviceType}</span>}
            </div>

            <div className="form-group">
              <label htmlFor={`${idPrefix}-serviceAddress`}>{t('booking.form.address')}</label>
              <input
                type="text"
                id={`${idPrefix}-serviceAddress`}
                name="serviceAddress"
                value={values.serviceAddress}
                onChange={handleChange}
                className={`form-control ${errors.serviceAddress ? 'has-error' : ''}`}
                placeholder={t('booking.form.addressPlh')}
                required
              />
              {errors.serviceAddress && (
                <span className="field-error">{errors.serviceAddress}</span>
              )}
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor={`${idPrefix}-serviceDate`}>{t('booking.form.date')}</label>
                <input
                  type="date"
                  id={`${idPrefix}-serviceDate`}
                  name="serviceDate"
                  value={values.serviceDate}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label htmlFor={`${idPrefix}-serviceTime`}>{t('booking.form.time')}</label>
                <select
                  id={`${idPrefix}-serviceTime`}
                  name="serviceTime"
                  value={values.serviceTime}
                  onChange={handleChange}
                  className="form-control"
                >
                  <option value="Morning (9:00 AM - 1:00 PM)">
                    {t('booking.form.timeMorning')}
                  </option>
                  <option value="Afternoon (1:00 PM - 5:00 PM)">
                    {t('booking.form.timeAfternoon')}
                  </option>
                  <option value="Evening (5:00 PM - 8:00 PM)">
                    {t('booking.form.timeEvening')}
                  </option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor={`${idPrefix}-serviceNotes`}>{t('booking.form.desc')}</label>
              <textarea
                id={`${idPrefix}-serviceNotes`}
                name="serviceNotes"
                value={values.serviceNotes}
                onChange={handleChange}
                className="form-control"
                placeholder={t('booking.form.descPlh')}
              />
            </div>

            <div className="form-actions-stack">
              <button
                type="submit"
                className="btn btn-gold btn-block"
                disabled={isSubmitting}
              >
                <CalendarCheck size={17} aria-hidden="true" />
                <span>
                  {isSubmitting
                    ? pick('Preparing Request...', 'अनुरोध तैयार हो रहा है...')
                    : t('booking.form.submit')}
                </span>
              </button>

              <button
                type="button"
                className="btn btn-whatsapp btn-block"
                onClick={handleDirectWhatsApp}
                disabled={isSubmitting}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>{t('booking.form.waDirect')}</span>
              </button>
            </div>

            <div className="form-note">
              <Lock size={13} aria-hidden="true" />
              <span>
                {t('booking.form.privacy')}{' '}
                {!backendEnabled && `(${t('booking.form.modeNote')})`}
              </span>
            </div>
          </div>
        </form>
      </div>

      <BookingModal modalData={modalData} onClose={closeModal} />
    </>
  );
}
