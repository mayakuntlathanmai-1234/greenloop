const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  certificateName: String,
  score: Number,
  issuedDate: { type: Date, default: Date.now },
  certificateNumber: String,
});

module.exports = mongoose.model('Certificate', CertificateSchema);
