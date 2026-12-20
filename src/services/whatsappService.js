import { BUSINESS_INFO } from '../data/businessInfo';
import {
  buildBookingWhatsAppMessage,
  buildReviewWhatsAppMessage,
  formatWhatsAppUrl,
} from '../utils/formatters';

export const whatsappService = {
  buildQuickLink(customText = 'Hello Sony Refrigeration & Spares, I need appliance repair service in Padrauna.') {
    return formatWhatsAppUrl(customText);
  },

  buildBookingLink(payload) {
    const message = buildBookingWhatsAppMessage(payload);
    return formatWhatsAppUrl(message);
  },

  buildReviewLink(payload) {
    const message = buildReviewWhatsAppMessage(payload);
    return formatWhatsAppUrl(message);
  },

  openUrl(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  },

  getDirectNumber() {
    return BUSINESS_INFO.phoneDisplay;
  },
};
