export const styles = `
  .status {
    margin-top: 20px;
    padding: 15px;
    border-radius: 8px;
    display: none;
  }

  .status.success {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
    display: block;
  }

  .status.error {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
    display: block;
  }

  .status.info {
    background: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
    display: block;
  }

  .status h3 {
    margin-bottom: 8px;
    font-size: 14px;
  }

  .status pre {
    background: rgba(0, 0, 0, 0.05);
    padding: 10px;
    border-radius: 4px;
    font-size: 12px;
    overflow-x: auto;
  }


:host {
  display: block;
  font-family: var(--payment-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif);
  font-size: var(--payment-font-size, 14px);
}

* {
  box-sizing: border-box;
}

.payment-form {
  background: var(--payment-bg-color, #ffffff);
  border: 1px solid var(--payment-border-color, #e0e0e0);
  border-radius: var(--payment-border-radius, 8px);
  padding: var(--payment-padding, 24px);
  max-width: 100%;
}

.form-row {
  display: flex;
  gap: var(--payment-gap, 12px);
  margin-bottom: 16px;
}

.form-row.single {
  display: block;
}

.form-group {
  flex: 1;
  min-width: 0;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  color: var(--payment-label-color, #333333);
  font-weight: 500;
  font-size: 13px;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--payment-input-border, #d0d0d0);
  border-radius: var(--payment-input-radius, 6px);
  font-size: 14px;
  font-family: inherit;
  color: var(--payment-input-text, #1a1a1a);
  background: var(--payment-input-bg, #ffffff);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-group input::placeholder {
  color: var(--payment-input-placeholder, #999999);
}

.form-group input:focus {
  outline: none;
  border-color: var(--payment-focus-color, #0066ff);
  box-shadow: 0 0 0 3px var(--payment-focus-shadow, rgba(0, 102, 255, 0.1));
}

.form-group input.error {
  border-color: var(--payment-error-color, #ff3b30);
}

.form-group input.valid {
  border-color: var(--payment-success-color, #34c759);
}

.error-message {
  display: block;
  margin-top: 4px;
  color: var(--payment-error-color, #ff3b30);
  font-size: 12px;
  min-height: 18px;
}

.card-type-indicator {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: var(--payment-label-color, #666666);
  text-transform: uppercase;
  font-weight: 600;
}

.input-wrapper {
  position: relative;
}

.submit-button {
  width: 100%;
  padding: 14px;
  background: var(--payment-button-bg, #0066ff);
  color: var(--payment-button-text, #ffffff);
  border: none;
  border-radius: var(--payment-input-radius, 6px);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
  margin-top: 8px;
}

.submit-button:hover:not(:disabled) {
  background: var(--payment-button-hover, #0052cc);
}

.submit-button:disabled {
  background: var(--payment-button-disabled, #cccccc);
  cursor: not-allowed;
}

.submit-button:focus {
  outline: none;
  box-shadow: 0 0 0 3px var(--payment-focus-shadow, rgba(0, 102, 255, 0.2));
}

.loading {
  opacity: 0.6;
  pointer-events: none;
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .form-group input {
    border-width: 2px;
  }
  
  .form-group input:focus {
    border-width: 3px;
  }
}
`;
