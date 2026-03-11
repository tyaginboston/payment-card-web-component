/**
 * Dummy Payment API
 * Simulates a payment processing endpoint
 */

/**
 * Process payment with token
 */
export async function processPayment(request) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Validate token format
  if (!request.token || !request.token.startsWith('tok_')) {
    return {
      success: false,
      message: 'Invalid token',
      timestamp: Date.now()
    };
  }
  
  // Simulate 90% success rate
  const success = Math.random() > 0.1;
  
  if (success) {
    return {
      success: true,
      transactionId: `txn_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      message: 'Payment processed successfully',
      timestamp: Date.now()
    };
  } else {
    return {
      success: false,
      message: 'Payment declined - insufficient funds',
      timestamp: Date.now()
    };
  }
}
