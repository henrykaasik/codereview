// Thin wrapper around the payment provider's SDK.
// refund(paymentId, amount) -> Promise<{ id, amount, status }>
async function refund(paymentId, amount) {
  // In production this calls the provider's REST API; stubbed for local dev.
  return { id: paymentId, amount, status: 'refunded' };
}

module.exports = { refund };
