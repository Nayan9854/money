const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction.js');

// GET all transactions
router.get('/', async (req, res) => {
  const transactions = await Transaction.find();
  res.json(transactions);
});

// POST a new transaction
router.post('/', async (req, res) => {
  const { title, amount, datetime, description } = req.body;
  const transaction = await Transaction.create({ title, amount, datetime, description });
  res.json(transaction);
});

// ✅ DELETE a transaction by ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deletedTx = await Transaction.findByIdAndDelete(id);
    if (!deletedTx) return res.status(404).json({ error: 'Transaction not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
});

module.exports = router;
