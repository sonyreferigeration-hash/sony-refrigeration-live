import { useCallback, useState } from 'react';
import { enquiryService } from '../services/enquiryService';
import { whatsappService } from '../services/whatsappService';
import { useLanguage } from './useLanguage';
import { validateEnquiryForm } from '../utils/validators';
import { generateBookingReference } from '../utils/formatters';

const INITIAL_FORM_VALUES = {
  customerName: '',
  customerPhone: '',
  serviceType: '',
  serviceAddress: '',
  serviceDate: '',
  serviceTime: 'Morning (9:00 AM - 1:00 PM)',
  serviceNotes: '',
};

/**
 * Reusable booking / enquiry hook managing validation, loading state,
 * honest backend error reporting, and WhatsApp dispatch.
 */
export function useEnquiryForm(defaultService = '') {
  const { lang } = useLanguage();
  const [values, setValues] = useState({
    ...INITIAL_FORM_VALUES,
    serviceType: defaultService,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [modalData, setModalData] = useState(null);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
    setSubmitError('');
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      setIsSubmitting(true);
      setSubmitError('');

      try {
        const result = await enquiryService.submitServiceEnquiry(values, lang);

        if (!result.ok) {
          if (result.mode === 'validation-error') {
            setErrors(result.errors || {});
            setSubmitError(result.message || '');
          } else {
            // Backend failed explicitly — do NOT pretend DB save succeeded; surface error + WhatsApp fallback
            setSubmitError(
              result.message ||
                'Unable to reach server. Please use Direct WhatsApp below to book immediately.'
            );
            if (result.whatsappUrl) {
              setModalData({
                bookingRef: result.bookingRef,
                payload: result.payload,
                whatsappUrl: result.whatsappUrl,
                backendPersisted: false,
                backendFailedMessage: result.message,
              });
            }
          }
          return;
        }

        setErrors({});
        setModalData({
          bookingRef: result.bookingRef,
          payload: result.payload,
          whatsappUrl: result.whatsappUrl,
          backendPersisted: result.backendPersisted,
          backendFailedMessage: '',
        });
        setValues({
          ...INITIAL_FORM_VALUES,
          serviceType: defaultService,
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, lang, defaultService]
  );

  const handleDirectWhatsApp = useCallback(() => {
    const validation = validateEnquiryForm(values, lang);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitError(
        lang === 'hi'
          ? 'व्हाट्सएप संदेश तैयार करने के लिए कृपया नाम, मोबाइल, सेवा और पता भरें।'
          : 'Please complete your Name, 10-digit Mobile, Service & Address to launch WhatsApp.'
      );
      return;
    }

    const bookingRef = generateBookingReference();
    const waUrl = whatsappService.buildBookingLink({
      bookingRef,
      customerName: values.customerName.trim(),
      customerPhone: validation.normalizedPhone,
      serviceType: values.serviceType.trim(),
      serviceAddress: values.serviceAddress.trim(),
      serviceDate: values.serviceDate || 'Immediate / Today',
      serviceTime: values.serviceTime || 'Morning (9:00 AM - 1:00 PM)',
      serviceNotes: values.serviceNotes.trim() || 'Standard diagnostic visit',
    });

    whatsappService.openUrl(waUrl);
  }, [values, lang]);

  const closeModal = useCallback(() => {
    setModalData(null);
  }, []);

  return {
    values,
    errors,
    isSubmitting,
    submitError,
    modalData,
    backendEnabled: enquiryService.isBackendEnabled(),
    handleChange,
    handleSubmit,
    handleDirectWhatsApp,
    closeModal,
  };
}
