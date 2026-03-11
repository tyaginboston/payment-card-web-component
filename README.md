# 💳 Payment Card Input Web Component

A modern, framework-agnostic payment card input component built with Web Components. Features real-time validation, card type detection, automatic formatting, and seamless integration with vanilla JavaScript and React.

## ✨ Features

- **Framework-Agnostic**: Works seamlessly with vanilla JavaScript, React, Vue, Angular, or any framework
- **Real-Time Validation**: Instant feedback with Luhn algorithm validation for card numbers
- **Card Type Detection**: Automatically detects and displays Visa, Mastercard, Amex, and Discover
- **Smart Formatting**: Auto-formats card numbers (spaces) and expiry dates (MM/YY)
- **Accessibility**: Built with ARIA attributes and keyboard navigation support
- **Shadow DOM**: Encapsulated styles prevent CSS conflicts
- **Event-Driven**: Custom events for token generation, payment responses, and validation errors
- **Zero Dependencies**: Pure Web Components - no external libraries required
- **Responsive Design**: Mobile-friendly interface with modern UI

## 🚀 Live Demo

[View Live Demo on GitHub Pages](https://tyaginboston.github.io/payment-card-web-component/)

## 🛠️ Tech Stack

- **Web Components API** - Native browser component technology
- **Shadow DOM** - Style encapsulation and DOM isolation
- **Vite** - Build tool and development server
- **Vanilla JavaScript** - No framework dependencies
- **ES Modules** - Modern JavaScript module system

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
# Run dev server with demo
npm run dev
```

Open http://localhost:5173 to see the demo.

## 🏗️ Build

```bash
npm run build
```

Output: 
- `dist/payment-card.js` (ES module)
- `dist/payment-card.umd.js` (UMD for browser compatibility)

## 💻 Usage

### Vanilla JavaScript

```html
<script type="module" src="dist/payment-card.js"></script>
<payment-card-input></payment-card-input>
```

That's it! The component is self-contained and shows all status messages internally.

**Optional: Listen to events for custom logic**

```html
<script>
  const payment = document.querySelector('payment-card-input');
  
  payment.addEventListener('token-generated', (e) => {
    console.log('Token:', e.detail.token);
    // Send to your backend
  });
  
  payment.addEventListener('payment-response', (e) => {
    console.log('Payment Response:', e.detail);
    // Handle payment result
  });
</script>
```

### React

See `reactDemo/` for a complete example.

```jsx
import '@plymouthrock/payment-card-input';

function App() {
  return <payment-card-input />;
}
```

To run React demo:
```bash
cd reactDemo
npm install
npm run dev
```

## 📡 Events

The component emits custom events for advanced use cases:

| Event | Description | Payload |
|-------|-------------|---------|
| `token-generated` | Card tokenized successfully | `{ token: string }` |
| `payment-response` | Payment API response received | `{ success: boolean, message: string }` |
| `validation-error` | Form validation failed | `{ field: string, error: string }` |
| `field-change` | Field value changed | `{ field: string, value: string }` |

## 🧪 Test Cards

Use these test card numbers for development (all pass Luhn algorithm):

- **Visa**: `4532015112830366`
- **Mastercard**: `5425233430109903`
- **Amex**: `374245455400126`
- **Expiry**: Any future date (e.g., `12/26`)
- **CVC**: `123` (Visa/Mastercard) or `1234` (Amex)

## 🎯 Key Features Explained

### Real-Time Validation
- Card numbers validated using the Luhn algorithm
- Expiry dates checked for validity and expiration
- CVC length validated based on card type (3 for Visa/MC, 4 for Amex)
- Postal code format validation

### Card Type Detection
Automatically detects card type based on the first digits:
- **Visa**: Starts with `4`
- **Mastercard**: Starts with `51-55`
- **Amex**: Starts with `34` or `37`
- **Discover**: Starts with `6011` or `65`

### Smart Formatting
- Card numbers automatically formatted with spaces (e.g., `4532 0151 1283 0366`)
- Expiry dates formatted as `MM/YY`
- Input restrictions prevent invalid characters

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   └── PaymentCardInput.js    # Main Web Component
│   ├── validators.js               # Validation logic (Luhn, expiry, etc.)
│   ├── utils/
│   │   └── tokenizer.js            # Token generation
│   ├── api/
│   │   └── dummyPayment.js         # Mock payment API
│   ├── styles/
│   │   └── base.js                 # Component styles
│   └── index.js                    # Component export
├── reactDemo/                      # React integration example
├── index.html                      # Vanilla JS demo
└── vite.config.js                  # Vite configuration
```

## 🌐 GitHub Pages Deployment

This project is configured for automatic deployment to GitHub Pages via GitHub Actions.

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select "GitHub Actions" as the source
4. The workflow will automatically deploy on push to `main` branch

The live demo will be available at:
```
https://yourusername.github.io/payment-card-web-component/
```

## 📝 License

MIT License - feel free to use this project in your portfolio or commercial projects.

## 👨‍💻 Author

Built as a portfolio project demonstrating modern Web Components development.

---

**Note**: This is a demo project. For production use, integrate with a real payment processor (Stripe, PayPal, etc.) and implement proper security measures.
