const express = require('express');
const Event = require('../models/Event');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Create event (admin)
router.post('/', adminAuth, async (req, res) => {
  try {
    const { title, description, date, location, capacity } = req.body;
    
    const event = new Event({
      title,
      description,
      date,
      location,
      capacity,
      createdBy: req.userId
    });

    await event.save();
    res.json({ message: 'Event created successfully', event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().populate('createdBy', 'name');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Attend event
router.post('/:id/attend', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event.attendees.includes(req.userId)) {
      event.attendees.push(req.userId);
      await event.save();
    }
    res.json({ message: 'Event attendance recorded', event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
