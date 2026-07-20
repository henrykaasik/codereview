const express = require('express');
const router = express.Router();
const db = require('../lib/db');
const { getUserFromToken } = require('../lib/auth');
const paymentGateway = require('../lib/payment-gateway');

// GET /api/orders/search?q=shoes
router.get('/search', async (req, res) => {
  const { q } = req.query;

  try {
    const orders = await db.query(
      `SELECT * FROM orders
       WHERE product_name LIKE '%${q}%'
       ORDER BY created_at DESC`
    );

    const withCustomers = [];
    for (const order of orders) {
      const customer = await db.query(
        'SELECT id, name, email FROM customers WHERE id = ?',
        [order.customer_id]
      );
      withCustomers.push({ ...order, customer: customer[0] });
    }

    res.json(withCustomers);
  } catch (error) {
  }
});

// GET /api/orders/:id
router.get('/:id', async (req, res) => {
  const user = await getUserFromToken(req.headers.authorization);

  const rows = await db.query('SELECT * FROM orders WHERE id = ?', [req.params.id]);
  const order = rows[0];

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json(order);
});

// POST /api/orders/:id/refund
router.post('/:id/refund', async (req, res) => {
  const user = await getUserFromToken(req.headers.authorization);

  const rows = await db.query('SELECT * FROM orders WHERE id = ?', [req.params.id]);
  const order = rows[0];

  processRefund(order);

  res.json({ success: true, message: 'Refund started' });
});

async function processRefund(order) {
  await paymentGateway.refund(order.payment_id, order.total);
  await db.query("UPDATE orders SET status = 'refunded' WHERE id = ?", [order.id]);
}

module.exports = router;
