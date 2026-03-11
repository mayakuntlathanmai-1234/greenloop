const mongoose = require('mongoose');

const ExamSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: Number,
    }
  ],
  passingScore: { type: Number, default: 60 },
  coinsReward: { type: Number, default: 100 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Exam', ExamSchema);
