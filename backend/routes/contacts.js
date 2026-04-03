const express = require('express');
const auth = require('../middleware/auth');
const Contact = require('../models/Contact');
const router = express.Router();

// GET /api/contacts
router.get('/', auth, async (req, res) => {
  try {
    const contacts = await Contact.find({ userId: req.user.id });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/contacts
router.post('/', auth, async (req, res) => {
  try {
    const { name, email, phone, relationship, alertEnabled } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });
    const contact = new Contact({ userId: req.user.id, name, email, phone, relationship, alertEnabled });
    await contact.save();
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/contacts/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const contact = await Contact.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/contacts/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await Contact.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Contact removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
