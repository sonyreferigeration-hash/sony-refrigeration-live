import { BUSINESS_INFO } from '../data/businessInfo';

/**
 * Generates a booking reference matching the original format: SONY-KUSH-XXXX
 */
export function generateBookingReference() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SONY-KUSH-${randomDigits}`;
}

export function formatWhatsAppUrl(rawMessage) {
  const encoded = encodeURIComponent(rawMessage);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encoded}`;
}

export function buildBookingWhatsAppMessage({
  bookingRef,
  customerName,
  customerPhone,
  serviceType,
  serviceAddress,
  serviceDate,
  serviceTime,
  serviceNotes,
}) {
  const displayDate = serviceDate || 'Immediate / Today';
  const displayTime = serviceTime || 'Anytime';
  const displayNotes = (serviceNotes || '').trim() || 'Standard diagnostic visit';

  return (
    `*New Service Booking - Sony Refrigeration*\n` +
    `---------------------------\n` +
    `*Ref ID:* ${bookingRef}\n` +
    `*Customer:* ${customerName}\n` +
    `*Phone:* ${customerPhone}\n` +
    `*Appliance:* ${serviceType}\n` +
    `*Address:* ${serviceAddress}\n` +
    `*Preferred Slot:* ${displayDate} (${displayTime})\n` +
    `*Issue:* ${displayNotes}\n` +
    `---------------------------\n` +
    `_Booked via Sony Refrigeration & Spares (Est. ${BUSINESS_INFO.established}) Padrauna Website_`
  );
}

export function buildReviewWhatsAppMessage({ reviewerName, reviewerLoc, reviewerComments }) {
  return (
    `*Customer Feedback / Review for Sony Refrigeration*\n` +
    `*Name:* ${reviewerName} (${reviewerLoc})\n` +
    `*Feedback:* "${reviewerComments}"\n` +
    `_Submitted via Padrauna Website Authentic Feedback Form_`
  );
}
