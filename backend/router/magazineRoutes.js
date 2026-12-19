const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const cloudinary = require('cloudinary').v2;
const Magazine = require('../model/Magazine');
const requireAdmin = require('../middleware/requireAdmin');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024, files: 1 },
  fileFilter(req, file, cb) {
    if (path.extname(file.originalname).toLowerCase() !== '.pdf' || file.mimetype !== 'application/pdf') {
      return cb(new Error('Only a PDF file is allowed.'));
    }
    return cb(null, true);
  }
});

router.post('/upload', requireAdmin, upload.single('pdfFile'), async (req, res) => {
  try {
    const { title, vertical, coverImageUrl } = req.body || {};
    if (!req.file || !req.file.buffer.subarray(0, 5).equals(Buffer.from('%PDF-'))) {
      return res.status(400).json({ message: 'A valid PDF file is required.' });
    }
    if (typeof title !== 'string' || !title.trim() || title.length > 200) {
      return res.status(400).json({ message: 'A title of at most 200 characters is required.' });
    }
    if (coverImageUrl && !/^https:\/\//i.test(coverImageUrl)) {
      return res.status(400).json({ message: 'Cover image URL must use HTTPS.' });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: 'magazines', resource_type: 'raw', format: 'pdf' },
      async (error, result) => {
        if (error) {
          console.error('Cloudinary upload failed:', error.message);
          return res.status(502).json({ message: 'Magazine file upload failed.' });
        }
        try {
          const magazine = await Magazine.create({
            title: title.trim(),
            vertical: typeof vertical === 'string' && vertical.trim() ? vertical.trim() : 'EVolve',
            pdfUrl: result.secure_url,
            coverImageUrl: coverImageUrl || ''
          });
          return res.status(201).json({ message: 'Magazine uploaded successfully.', magazine });
        } catch (dbError) {
          console.error('Magazine record save failed:', dbError.message);
          return res.status(500).json({ message: 'Magazine record could not be saved.' });
        }
      }
    );
    uploadStream.end(req.file.buffer);
  } catch (error) {
    console.error('Magazine upload failed:', error.message);
    return res.status(500).json({ message: 'Magazine upload failed.' });
  }
});

router.get('/:vertical', async (req, res) => {
  try {
    const magazines = await Magazine.find({ vertical: req.params.vertical }).sort({ createdAt: -1 });
    return res.status(200).json(magazines);
  } catch (error) {
    console.error('Magazine lookup failed:', error.message);
    return res.status(500).json({ message: 'Server error.' });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const magazine = await Magazine.findByIdAndDelete(req.params.id);
    if (!magazine) return res.status(404).json({ message: 'Magazine not found.' });
    return res.status(200).json({ message: 'Magazine deleted successfully.' });
  } catch (error) {
    console.error('Magazine deletion failed:', error.message);
    return res.status(400).json({ message: 'Invalid magazine identifier.' });
  }
});

module.exports = router;
