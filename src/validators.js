/**
 * Card Number Validation (Luhn Algorithm)
 */
export function validateCardNumber(cardNumber) {
  const cleaned = cardNumber.replace(/\s+/g, '');
  
  if (cleaned.length === 0) {
    return { valid: false, error: 'Card number is required' };
  }
  
  if (!/^\d+$/.test(cleaned)) {
    return { valid: false, error: 'Card number must contain only digits' };
  }
  
  if (cleaned.length < 13 || cleaned.length > 19) {
    return { valid: false, error: 'Card number must be 13-19 digits' };
  }
  
  // Luhn algorithm
  let sum = 0;
  let isEven = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  const valid = sum % 10 === 0;
  
  if (!valid) {
    return { valid: false, error: 'Invalid card number' };
  }
  
  const type = getCardType(cleaned);
  return { valid: true, type };
}

export function getCardType(cardNumber) {
  const patterns = {
    visa: /^4/,
    mastercard: /^5[1-5]/,
    amex: /^3[47]/,
    discover: /^6(?:011|5)/,
  };
  
  for (const [type, pattern] of Object.entries(patterns)) {
    if (pattern.test(cardNumber)) {
      return type;
    }
  }
  
  return 'unknown';
}

export function formatCardNumber(value) {
  const cleaned = value.replace(/\s+/g, '');
  const chunks = cleaned.match(/.{1,4}/g) || [];
  return chunks.join(' ');
}

/**
 * Expiration Date Validation
 */
export function validateExpiry(expiry) {
  const cleaned = expiry.replace(/\s+/g, '');
  
  if (cleaned.length === 0) {
    return { valid: false, error: 'Expiration date is required' };
  }
  
  const match = cleaned.match(/^(\d{2})\/(\d{2}|\d{4})$/);
  
  if (!match) {
    return { valid: false, error: 'Invalid format (use MM/YY)' };
  }
  
  const month = parseInt(match[1], 10);
  let year = parseInt(match[2], 10);
  
  if (month < 1 || month > 12) {
    return { valid: false, error: 'Invalid month' };
  }
  
  if (year < 100) {
    year += 2000;
  }
  
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return { valid: false, error: 'Card has expired' };
  }
  
  if (year > currentYear + 10) {
    return { valid: false, error: 'Invalid expiration year' };
  }
  
  return { valid: true };
}

export function formatExpiry(value) {
  const cleaned = value.replace(/\D/g, '');
  
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
  }
  
  return cleaned;
}

/**
 * CVC Validation
 */
export function validateCVC(cvc, cardType) {
  const cleaned = cvc.replace(/\s+/g, '');
  
  if (cleaned.length === 0) {
    return { valid: false, error: 'CVC is required' };
  }
  
  if (!/^\d+$/.test(cleaned)) {
    return { valid: false, error: 'CVC must contain only digits' };
  }
  
  const expectedLength = cardType === 'amex' ? 4 : 3;
  
  if (cleaned.length !== expectedLength) {
    return { valid: false, error: `CVC must be ${expectedLength} digits` };
  }
  
  return { valid: true };
}

/**
 * Postal Code Validation
 */
export function validatePostalCode(postalCode) {
  const cleaned = postalCode.replace(/\s+/g, '');
  
  if (cleaned.length === 0) {
    return { valid: false, error: 'Postal code is required' };
  }
  
  if (cleaned.length < 3 || cleaned.length > 10) {
    return { valid: false, error: 'Invalid postal code length' };
  }
  
  if (!/^[a-zA-Z0-9]+$/.test(cleaned)) {
    return { valid: false, error: 'Invalid postal code format' };
  }
  
  return { valid: true };
}
