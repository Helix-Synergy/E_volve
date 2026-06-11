const express = require('express');
const router = express.Router();
const Visitor = require('../model/Visitor');

// @route GET /api/visitors/increment
// @desc Increment and get the total visitor count
router.get('/increment', async (req, res) => {
  try {
    // Attempt to find and increment the single visitor document atomically
    let visitor = await Visitor.findOneAndUpdate(
      {}, // matches the first document
      { $inc: { count: 1 } }, // increment count by 1
      { new: true, upsert: true } // return updated doc, create if it doesn't exist
    );

    // If it was just created (upserted), it starts at 1000 + 1. But wait:
    // If the default is 1000, upsert with $inc will create it at 1. 
    // To ensure it starts at 1000 if it doesn't exist, we must check.
    // However, findOneAndUpdate with upsert might bypass the schema default for $inc.
    // So let's handle initialization explicitly if count is unexpectedly low.
    if (visitor.count < 1000) {
      visitor.count = 1000 + visitor.count;
      await visitor.save();
    }

    res.status(200).json({ count: visitor.count });
  } catch (error) {
    console.error('Error incrementing visitor count:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route GET /api/visitors
// @desc Just get the total visitor count without incrementing
router.get('/', async (req, res) => {
  try {
    let visitor = await Visitor.findOne({});
    if (!visitor) {
      visitor = await Visitor.create({ count: 1000 });
    }
    res.status(200).json({ count: visitor.count });
  } catch (error) {
    console.error('Error fetching visitor count:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
