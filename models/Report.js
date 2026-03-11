const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  category: { type: String, enum: ['littering', 'pollution', 'illegal-dumping', 'other'] },
  image: String,
  status: { type: String, enum: ['pending', 'reviewed', 'resolved'], default: 'pending' },
  adminComment: String,
  coinsRewarded: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Report', ReportSchema);
