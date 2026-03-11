import { validateCardNumber, formatCardNumber, validateExpiry, formatExpiry, validateCVC, validatePostalCode } from '../validators.js';
import { generateToken } from '../utils/tokenizer.js';
import { processPayment } from '../api/dummyPayment.js';
import { styles } from '../styles/base.js';

/**
 * PaymentCardInput Web Component
 * Framework-agnostic payment card collection component
 */
export class PaymentCardInput extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
    this.cardType = '';
    this.isProcessing = false;
    
    // Initialize form state
    this.formState = {
      cardNumber: { value: '', valid: false, error: '', touched: false },
      expiry: { value: '', valid: false, error: '', touched: false },
      cvc: { value: '', valid: false, error: '', touched: false },
      postalCode: { value: '', valid: false, error: '', touched: false }
    };
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
  }

  render() {
    this.shadow.innerHTML = `
      <style>${styles}</style>
      <div class="payment-form">
        <div class="form-row single">
          <div class="form-group">
            <label for="cardNumber">
              Card Number
              <span aria-hidden="true">*</span>
            </label>
            <div class="input-wrapper">
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                autocomplete="cc-number"
                inputmode="numeric"
                maxlength="19"
                aria-required="true"
                aria-invalid="false"
                aria-describedby="cardNumber-error"
              />
              <span class="card-type-indicator" id="card-type"></span>
            </div>
            <span class="error-message" id="cardNumber-error" role="alert" aria-live="polite"></span>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="expiry">
              Expiration
              <span aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="expiry"
              name="expiry"
              placeholder="MM/YY"
              autocomplete="cc-exp"
              inputmode="numeric"
              maxlength="5"
              aria-required="true"
              aria-invalid="false"
              aria-describedby="expiry-error"
            />
            <span class="error-message" id="expiry-error" role="alert" aria-live="polite"></span>
          </div>

          <div class="form-group">
            <label for="cvc">
              CVC
              <span aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="cvc"
              name="cvc"
              placeholder="123"
              autocomplete="cc-csc"
              inputmode="numeric"
              maxlength="4"
              aria-required="true"
              aria-invalid="false"
              aria-describedby="cvc-error"
            />
            <span class="error-message" id="cvc-error" role="alert" aria-live="polite"></span>
          </div>

          <div class="form-group">
            <label for="postalCode">
              Postal Code
              <span aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="postalCode"
              name="postalCode"
              placeholder="12345"
              autocomplete="postal-code"
              maxlength="10"
              aria-required="true"
              aria-invalid="false"
              aria-describedby="postalCode-error"
            />
            <span class="error-message" id="postalCode-error" role="alert" aria-live="polite"></span>
          </div>
        </div>

        <button type="button" class="submit-button" id="submit-btn">
          Pay Now
        </button>

        <div id="status" class="status"></div>
      </div>
    `;
  }

  attachEventListeners() {
    const cardNumberInput = this.shadow.getElementById('cardNumber');
    const expiryInput = this.shadow.getElementById('expiry');
    const cvcInput = this.shadow.getElementById('cvc');
    const postalCodeInput = this.shadow.getElementById('postalCode');
    const submitBtn = this.shadow.getElementById('submit-btn');

    // Card number validation
    cardNumberInput?.addEventListener('input', (e) => {
      const target = e.target;
      const rawValue = target.value.replace(/\s+/g, '');
      
      // Format as user types
      target.value = formatCardNumber(rawValue);
      
      this.formState.cardNumber.value = rawValue;
      this.validateField('cardNumber');
    });

    cardNumberInput?.addEventListener('blur', () => {
      this.formState.cardNumber.touched = true;
      this.validateField('cardNumber');
    });

    // Expiry validation
    expiryInput?.addEventListener('input', (e) => {
      const target = e.target;
      const rawValue = target.value.replace(/\D/g, '');
      
      target.value = formatExpiry(rawValue);
      
      this.formState.expiry.value = target.value;
      this.validateField('expiry');
    });

    expiryInput?.addEventListener('blur', () => {
      this.formState.expiry.touched = true;
      this.validateField('expiry');
    });

    // CVC validation
    cvcInput?.addEventListener('input', (e) => {
      const target = e.target;
      target.value = target.value.replace(/\D/g, '');
      
      this.formState.cvc.value = target.value;
      this.validateField('cvc');
    });

    cvcInput?.addEventListener('blur', () => {
      this.formState.cvc.touched = true;
      this.validateField('cvc');
    });

    // Postal code validation
    postalCodeInput?.addEventListener('input', (e) => {
      const target = e.target;
      this.formState.postalCode.value = target.value;
      this.validateField('postalCode');
    });

    postalCodeInput?.addEventListener('blur', () => {
      this.formState.postalCode.touched = true;
      this.validateField('postalCode');
    });

    // Submit button
    submitBtn?.addEventListener('click', () => this.handleSubmit());
  }

  validateField(fieldName) {
    const field = this.formState[fieldName];
    let result;

    switch (fieldName) {
      case 'cardNumber':
        result = validateCardNumber(field.value);
        if (result.type) {
          this.cardType = result.type;
          this.updateCardTypeIndicator(result.type);
        }
        break;
      case 'expiry':
        result = validateExpiry(field.value);
        break;
      case 'cvc':
        result = validateCVC(field.value, this.cardType);
        break;
      case 'postalCode':
        result = validatePostalCode(field.value);
        break;
      default:
        return;
    }

    field.valid = result.valid;
    field.error = result.error || '';

    this.updateFieldUI(fieldName);
    this.updateSubmitButton();

    // Emit change event
    this.dispatchEvent(new CustomEvent('field-change', {
      detail: {
        field: fieldName,
        valid: field.valid,
        value: field.value
      }
    }));
  }

  updateFieldUI(fieldName) {
    const field = this.formState[fieldName];
    const input = this.shadow.getElementById(fieldName);
    const errorSpan = this.shadow.getElementById(`${fieldName}-error`);

    if (!input) return;

    // Update input classes
    input.classList.remove('error', 'valid');
    
    if (field.touched && field.value) {
      if (field.valid) {
        input.classList.add('valid');
        input.setAttribute('aria-invalid', 'false');
      } else {
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
      }
    }

    // Update error message
    if (errorSpan) {
      errorSpan.textContent = field.touched && field.error ? field.error : '';
    }
  }

  updateCardTypeIndicator(type) {
    const indicator = this.shadow.getElementById('card-type');
    if (indicator) {
      indicator.textContent = type !== 'unknown' ? type : '';
    }
  }

  updateSubmitButton() {
    const submitBtn = this.shadow.getElementById('submit-btn');
    if (!submitBtn) return;

    const allValid = Object.values(this.formState).every(field => field.valid);
    submitBtn.disabled = !allValid || this.isProcessing;
  }

  async handleSubmit() {
    // Mark all fields as touched
    Object.keys(this.formState).forEach(key => {
      this.formState[key].touched = true;
      this.validateField(key);
    });

    // Check if all fields are valid
    const allValid = Object.values(this.formState).every(field => field.valid);
    
    if (!allValid) {
      const errors = Object.entries(this.formState)
        .filter(([_, field]) => !field.valid)
        .map(([name, field]) => ({ field: name, error: field.error }));
      
      this.showStatus('error', '⚠ Validation Errors', 
        `<ul>${errors.map(err => `<li>${err.field}: ${err.error}</li>`).join('')}</ul>`);
      
      // Still emit event for advanced users
      this.dispatchEvent(new CustomEvent('validation-error', {
        detail: { errors }
      }));
      return;
    }

    // Start processing
    this.isProcessing = true;
    this.setLoadingState(true);

    try {
      // Generate token
      const cardData = {
        cardNumber: this.formState.cardNumber.value,
        expiry: this.formState.expiry.value,
        cvc: this.formState.cvc.value,
        postalCode: this.formState.postalCode.value
      };

      const token = generateToken(cardData);

      // Show token generated status
      this.showStatus('info', '✓ Token Generated', 
        `<pre>${JSON.stringify(token, null, 2)}</pre><p>Processing payment...</p>`);

      // Emit token generated event (optional for advanced users)
      this.dispatchEvent(new CustomEvent('token-generated', {
        detail: { token }
      }));

      // Process payment with dummy API
      const paymentResponse = await processPayment({ token: token.id });

      // Show payment result
      if (paymentResponse.success) {
        this.showStatus('success', '✓ Payment Successful!', 
          `<pre>${JSON.stringify(paymentResponse, null, 2)}</pre>`);
        
        // Clear form and status after 3 seconds
        setTimeout(() => {
          this.reset();
          this.clearStatus();
        }, 3000);
      } else {
        this.showStatus('error', '✗ Payment Failed', 
          `<pre>${JSON.stringify(paymentResponse, null, 2)}</pre>`);
      }

      // Emit payment response event (optional for advanced users)
      this.dispatchEvent(new CustomEvent('payment-response', {
        detail: paymentResponse
      }));

    } catch (error) {
      this.showStatus('error', '✗ Error', 
        `<p>${error instanceof Error ? error.message : 'Payment failed'}</p>`);
      
      this.dispatchEvent(new CustomEvent('payment-error', {
        detail: { error: error instanceof Error ? error.message : 'Payment failed' }
      }));
    } finally {
      this.isProcessing = false;
      this.setLoadingState(false);
    }
  }

  showStatus(type, title, content) {
    const statusDiv = this.shadow.getElementById('status');
    if (statusDiv) {
      statusDiv.className = `status ${type}`;
      statusDiv.innerHTML = `<h3>${title}</h3>${content}`;
    }
  }

  clearStatus() {
    const statusDiv = this.shadow.getElementById('status');
    if (statusDiv) {
      statusDiv.className = 'status';
      statusDiv.innerHTML = '';
    }
  }

  setLoadingState(loading) {
    const form = this.shadow.querySelector('.payment-form');
    const submitBtn = this.shadow.getElementById('submit-btn');
    
    if (form) {
      form.classList.toggle('loading', loading);
    }
    
    if (submitBtn) {
      submitBtn.textContent = loading ? 'Processing...' : 'Pay Now';
      submitBtn.disabled = loading;
    }
  }

  /**
   * Public API: Reset the form
   */
  reset() {
    // Reset form state
    Object.keys(this.formState).forEach(key => {
      const field = this.formState[key];
      field.value = '';
      field.valid = false;
      field.error = '';
      field.touched = false;
    });

    // Reset inputs
    const inputs = this.shadow.querySelectorAll('input');
    inputs.forEach(input => {
      input.value = '';
      input.classList.remove('error', 'valid');
      input.setAttribute('aria-invalid', 'false');
    });

    // Clear error messages
    const errorSpans = this.shadow.querySelectorAll('.error-message');
    errorSpans.forEach(span => {
      span.textContent = '';
    });

    // Clear card type
    this.cardType = '';
    this.updateCardTypeIndicator('');

    this.updateSubmitButton();
  }

  /**
   * Public API: Programmatically trigger submission
   */
  submit() {
    this.handleSubmit();
  }
}

// Register the custom element
customElements.define('payment-card-input', PaymentCardInput);
