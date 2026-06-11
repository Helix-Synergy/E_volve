const mongoose = require('mongoose');

const magazineSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  pdfUrl: {
    type: String,
    required: true,
  },
  coverImageUrl: {
    type: String,
  },
  vertical: {
    type: String,
    default: 'EVolve',
  },
}, { timestamps: true });

module.exports = mongoose.model('Magazine', magazineSchema);
