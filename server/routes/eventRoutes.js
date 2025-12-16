const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const upload = require('../config/cloudinary'); 

// Import ALL functions
const { 
  createEvent, 
  getEvents, 
  rsvpEvent, 
  deleteEvent 
} = require('../controllers/eventController');

// Define Routes
router.get('/', getEvents);
router.post('/', auth, upload.single('image'), createEvent);
router.put('/:id/rsvp', auth, rsvpEvent);
router.delete('/:id', auth, deleteEvent);

module.exports = router;