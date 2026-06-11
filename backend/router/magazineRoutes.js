const express = require('express');
const router = express.Router();
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;
const Magazine = require('../model/Magazine');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure Multer to use Memory Storage
const upload = multer({ storage: multer.memoryStorage() });

// @route POST /api/magazines/upload
// @desc Upload a new magazine PDF
router.post('/upload', upload.single('pdfFile'), async (req, res, next) => {
  try {
    const { title, vertical, coverImageUrl } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'No PDF file uploaded' });
    }

    // Upload to Cloudinary via upload_stream
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'magazines',
        resource_type: 'auto'
      },
      async (error, result) => {
        if (error) {
          console.error("Cloudinary Upload Error:", error);
          return res.status(500).json({ message: 'Cloudinary Upload Failed', error: error.message });
        }

        try {
          // Save to database
          const newMagazine = new Magazine({
            title,
            vertical: vertical || 'EVolve',
            pdfUrl: result.secure_url,
            coverImageUrl: coverImageUrl || '',
          });

          const savedMagazine = await newMagazine.save();
          res.status(201).json({ message: 'Magazine uploaded successfully', magazine: savedMagazine });
        } catch (dbError) {
          console.error("Database Save Error:", dbError);
          res.status(500).json({ message: 'Database Save Failed' });
        }
      }
    );

    // End the stream with the file buffer
    uploadStream.end(req.file.buffer);

  } catch (error) {
    console.error('Error in upload route:', error);
    next(error);
  }
});

// @route GET /api/magazines/:vertical
// @desc Get all magazines for a specific vertical
router.get('/:vertical', async (req, res) => {
  try {
    const magazines = await Magazine.find({ vertical: req.params.vertical }).sort({ createdAt: -1 });
    res.status(200).json(magazines);
  } catch (error) {
    console.error('Error fetching magazines:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route DELETE /api/magazines/:id
// @desc Delete a magazine
router.delete('/:id', async (req, res) => {
  try {
    const magazine = await Magazine.findById(req.params.id);
    if (!magazine) {
      return res.status(404).json({ message: 'Magazine not found' });
    }
    await Magazine.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Magazine deleted successfully' });
  } catch (error) {
    console.error('Error deleting magazine:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
