const express = require('express');
const Report = require('../models/Report');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Submit report
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, location, category, image } = req.body;
    
    const report = new Report({
      userId: req.userId,
      title,
      description,
      location,
      category,
      image
    });

    await report.save();
    res.json({ message: 'Report submitted successfully', report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's reports
router.get('/user/my-reports', auth, async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.userId });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all reports (admin)
router.get('/', auth, async (req, res) => {
  try {
    const reports = await Report.find().populate('userId', 'name email');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update report status
router.put('/:id', auth, async (req, res) => {
  try {
    const { status, adminComment, coinsRewarded } = req.body;
    
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status, adminComment, coinsRewarded },
      { new: true }
    );

    if (coinsRewarded > 0) {
      await User.findByIdAndUpdate(
        report.userId,
        { $inc: { coins: coinsRewarded } }
      );
    }

    res.json({ message: 'Report updated', report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
