/**
 * Generate a mock secure token (simulates Stripe/Braintree tokenization)
 */
export function generateToken(_cardData) {
  // In production, this would send to a secure tokenization service
  // Here we simulate it by generating a secure random token
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  const tokenId = `tok_${timestamp}_${random}`;
  
  // Clear sensitive data from memory (simulate secure handling)
  // In real implementation, card data would never be stored
  
  return {
    id: tokenId,
    type: 'card',
    created: timestamp,
    used: false
  };
}
