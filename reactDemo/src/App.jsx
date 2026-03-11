import { useEffect, useRef } from 'react';
// Import the web component (from parent directory's src)
import '../../src/index.js';
// Import shared demo styles
import '../demo.css';

function App() {
  const paymentRef = useRef(null);

  useEffect(() => {
    const element = paymentRef.current;
    if (!element) return;

    // Optional: Listen for events if you need custom logic
    const handlePaymentResponse = (event) => {
      console.log('Payment Response:', event.detail);
      // You could: send to analytics, redirect, etc.
    };

    element.addEventListener('payment-response', handlePaymentResponse);

    return () => {
      element.removeEventListener('payment-response', handlePaymentResponse);
    };
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>💳 Payment Card Input</h1>
        <p>React Integration Demo</p>
      </div>

      <div className="demo-card">
        <payment-card-input ref={paymentRef} />

        <div className="test-cards">
          <h3>🧪 Test Card Numbers:</h3>
          <ul>
            <li>Visa: <code>4532015112830366</code></li>
            <li>Mastercard: <code>5425233430109903</code></li>
            <li>Amex: <code>374245455400126</code></li>
            <li>Expiry: Any future date (e.g., <code>12/26</code>)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
