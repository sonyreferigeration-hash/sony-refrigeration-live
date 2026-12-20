import { envConfig } from '../config/env';
import { apiClient } from './apiClient';
import { submitEnquiryToFirebase } from './firebaseAdapter';
import { whatsappService } from './whatsappService';
import { generateBookingReference } from '../utils/formatters';
import { validateEnquiryForm, validateReviewForm } from '../utils/validators';

/**
 * Enquiry & Review Submission Service.
 *
 * IMPORTANT:
 * - Backend submission is disabled by default (`VITE_BACKEND_ENABLED=false`).
 * - We NEVER simulate successful database submissions.
 * - In no-backend mode, validated requests are prepared strictly for direct
 *   WhatsApp dispatch (`backendPersisted: false`, `mode: 'whatsapp-dispatch'`).
 */
export const enquiryService = {
  isBackendEnabled() {
    return envConfig.backendEnabled;
  },

  getBackendConfigSummary() {
    return {
      enabled: envConfig.backendEnabled,
      provider: envConfig.backendProvider,
      configured:
        envConfig.backendProvider === 'firebase'
          ? Boolean(envConfig.firebase.projectId && envConfig.firebase.apiKey)
          : Boolean(envConfig.apiBaseUrl),
    };
  },

  async submitServiceEnquiry(formValues, lang = 'en') {
    const validation = validateEnquiryForm(formValues, lang);
    if (!validation.isValid) {
      return {
        ok: false,
        mode: 'validation-error',
        backendPersisted: false,
        errors: validation.errors,
        message: lang === 'hi' ? 'कृपया फॉर्म की सभी आवश्यक जानकारी सही से भरें।' : 'Please check the highlighted form fields.',
      };
    }

    const bookingRef = generateBookingReference();
    const payload = {
      bookingRef,
      customerName: formValues.customerName.trim(),
      customerPhone: validation.normalizedPhone,
      serviceType: formValues.serviceType.trim(),
      serviceAddress: formValues.serviceAddress.trim(),
      serviceDate: formValues.serviceDate || 'Immediate / Today',
      serviceTime: formValues.serviceTime || 'Morning (9:00 AM - 1:00 PM)',
      serviceNotes: (formValues.serviceNotes || '').trim() || 'Standard diagnostic visit',
      language: lang,
      submittedAt: new Date().toISOString(),
    };

    const whatsappUrl = whatsappService.buildBookingLink(payload);

    // No-Backend Default Mode: Prepare honest WhatsApp dispatch without faking DB save
    if (!envConfig.backendEnabled) {
      return {
        ok: true,
        mode: 'whatsapp-dispatch',
        backendPersisted: false,
        bookingRef,
        whatsappUrl,
        payload,
      };
    }

    // Future Backend Mode (Node.js REST API or Firebase)
    try {
      let apiResponse = null;
      if (envConfig.backendProvider === 'firebase') {
        apiResponse = await submitEnquiryToFirebase(payload);
      } else {
        apiResponse = await apiClient.post('/enquiries', payload);
      }

      return {
        ok: true,
        mode: 'backend-persisted',
        backendPersisted: true,
        bookingRef: apiResponse?.bookingRef || bookingRef,
        whatsappUrl,
        payload,
        apiResponse,
      };
    } catch (error) {
      return {
        ok: false,
        mode: 'backend-error',
        backendPersisted: false,
        bookingRef,
        whatsappUrl,
        payload,
        message: error.message || 'Failed to submit enquiry to backend server.',
      };
    }
  },

  async submitAuthenticReview(formValues, lang = 'en') {
    const validation = validateReviewForm(formValues, lang);
    if (!validation.isValid) {
      return {
        ok: false,
        mode: 'validation-error',
        backendPersisted: false,
        errors: validation.errors,
      };
    }

    const payload = {
      reviewerName: formValues.reviewerName.trim(),
      reviewerLoc: formValues.reviewerLoc.trim(),
      reviewerComments: formValues.reviewerComments.trim(),
      submittedAt: new Date().toISOString(),
    };

    const whatsappUrl = whatsappService.buildReviewLink(payload);

    if (!envConfig.backendEnabled) {
      return {
        ok: true,
        mode: 'whatsapp-dispatch',
        backendPersisted: false,
        whatsappUrl,
        payload,
      };
    }

    try {
      const apiResponse = await apiClient.post('/reviews', payload);
      return {
        ok: true,
        mode: 'backend-persisted',
        backendPersisted: true,
        whatsappUrl,
        payload,
        apiResponse,
      };
    } catch (error) {
      return {
        ok: false,
        mode: 'backend-error',
        backendPersisted: false,
        whatsappUrl,
        payload,
        message: error.message || 'Unable to save feedback to server.',
      };
    }
  },
};
