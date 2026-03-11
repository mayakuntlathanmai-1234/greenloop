const express = require('express');
const Exam = require('../models/Exam');
const Certificate = require('../models/Certificate');
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Create exam (admin)
router.post('/', adminAuth, async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    res.json({ message: 'Exam created successfully', exam });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all exams
router.get('/', async (req, res) => {
  try {
    const exams = await Exam.find({}, '-questions.correctAnswer');
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit exam answers
router.post('/:id/submit', auth, async (req, res) => {
  try {
    const { answers } = req.body;
    const exam = await Exam.findById(req.params.id);
    
    let score = 0;
    answers.forEach((answer, index) => {
      if (exam.questions[index].correctAnswer === answer) {
        score++;
      }
    });

    const percentage = (score / exam.questions.length) * 100;
    const passed = percentage >= exam.passingScore;

    if (passed) {
      const certificate = new Certificate({
        userId: req.userId,
        examId: req.params.id,
        certificateName: exam.title,
        score: percentage,
        certificateNumber: `CERT-${Date.now()}`
      });

      await certificate.save();

      await User.findByIdAndUpdate(
        req.userId,
        {
          $inc: { coins: exam.coinsReward },
          $push: { certificatesEarned: certificate._id }
        }
      );
    }

    res.json({
      passed,
      score,
      percentage,
      message: passed ? 'Exam passed!' : 'Exam failed. Please try again.',
      certificate: passed ? { id: certificate._id, number: certificate.certificateNumber } : null
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
