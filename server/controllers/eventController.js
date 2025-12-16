const Event = require('../models/Event');

// 1. CREATE EVENT
exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, location, capacity } = req.body;
    
    let imageUrl = '';
    if (req.file) {
      imageUrl = req.file.path;
    }

    const newEvent = new Event({
      title,
      description,
      date,
      location,
      capacity,
      image: imageUrl,
      organizer: req.user.id
    });

    const event = await newEvent.save();
    res.json(event);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// 2. GET ALL EVENTS
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 });
    res.json(events);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// 3. RSVP TO EVENT
exports.rsvpEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const userId = req.user.id;

    const event = await Event.findOneAndUpdate(
      { 
        _id: eventId, 
        $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] } 
      },
      { $addToSet: { attendees: userId } },
      { new: true }
    );

    if (!event) {
      const checkEvent = await Event.findById(eventId);
      if (checkEvent && checkEvent.attendees.includes(userId)) {
        return res.status(400).json({ msg: 'You have already joined this event' });
      }
      return res.status(400).json({ msg: 'Event is full or does not exist' });
    }

    res.json(event.attendees);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// 4. DELETE EVENT (This was likely missing or broken)
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Check permissions
    if (event.organizer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await event.deleteOne();
    res.json({ msg: 'Event removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};