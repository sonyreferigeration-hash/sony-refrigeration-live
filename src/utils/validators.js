/**
 * Client-side validation utilities for enquiry & review forms.
 * Supports bilingual English & Hindi inline error feedback.
 */

/**
 * Normalize Indian mobile input to 10 digits when prefixed with +91 or 0.
 */
export function normalizeIndianPhone(rawPhone = '') {
  const digits = String(rawPhone).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(rawPhone = '') {
  const normalized = normalizeIndianPhone(rawPhone);
  return /^[6-9]\d{9}$/.test(normalized);
}

const VALIDATION_MESSAGES = {
  en: {
    nameRequired: 'Please enter your full name (at least 2 characters).',
    phoneInvalid: 'Please enter a valid 10-digit Indian mobile number (e.g., 7753054090).',
    serviceRequired: 'Please select the appliance or spare part enquiry type.',
    addressRequired: 'Please enter your area or service address in Padrauna / Kushinagar.',
    reviewNameRequired: 'Please enter your name.',
    reviewLocationRequired: 'Please enter your locality in Kushinagar / Padrauna.',
    reviewCommentsRequired: 'Please share at least a brief description of your real experience.',
  },
  hi: {
    nameRequired: 'कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।',
    phoneInvalid: 'कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें (उदा. 7753054090)।',
    serviceRequired: 'कृपया आवश्यक सेवा या स्पेयर पार्ट चुनें।',
    addressRequired: 'कृपया पडरौना / कुशीनगर में अपना पता या इलाका दर्ज करें।',
    reviewNameRequired: 'कृपया अपना नाम दर्ज करें।',
    reviewLocationRequired: 'कृपया पडरौना / कुशीनगर में अपना क्षेत्र दर्ज करें।',
    reviewCommentsRequired: 'कृपया अपने वास्तविक अनुभव के बारे में कम से कम कुछ शब्द लिखें।',
  },
};

export function validateEnquiryForm(values, lang = 'en') {
  const msg = VALIDATION_MESSAGES[lang] || VALIDATION_MESSAGES.en;
  const errors = {};

  const name = (values.customerName || '').trim();
  const phone = normalizeIndianPhone(values.customerPhone || '');
  const service = (values.serviceType || '').trim();
  const address = (values.serviceAddress || '').trim();

  if (name.length < 2) {
    errors.customerName = msg.nameRequired;
  }

  if (!isValidIndianMobile(phone)) {
    errors.customerPhone = msg.phoneInvalid;
  }

  if (!service) {
    errors.serviceType = msg.serviceRequired;
  }

  if (address.length < 3) {
    errors.serviceAddress = msg.addressRequired;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone: phone,
  };
}

export function validateReviewForm(values, lang = 'en') {
  const msg = VALIDATION_MESSAGES[lang] || VALIDATION_MESSAGES.en;
  const errors = {};

  const name = (values.reviewerName || '').trim();
  const location = (values.reviewerLoc || '').trim();
  const comments = (values.reviewerComments || '').trim();

  if (name.length < 2) {
    errors.reviewerName = msg.reviewNameRequired;
  }
  if (location.length < 2) {
    errors.reviewerLoc = msg.reviewLocationRequired;
  }
  if (comments.length < 8) {
    errors.reviewerComments = msg.reviewCommentsRequired;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
