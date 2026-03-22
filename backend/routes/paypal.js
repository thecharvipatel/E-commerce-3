const express = require('express');
const router = express.Router();

// Get PayPal client ID for frontend
router.get('/config', (req, res) => {
  res.json({ clientId: process.env.PAYPAL_CLIENT_ID });
});

module.exports = router;
