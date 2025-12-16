require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Initialize App
const app = express();
// Import Routes
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');

// Middleware
app.use(express.json()); // Allows server to accept JSON data
app.use(cors()); // Allows your React frontend to talk to this backend
// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);

// Database Connection
const connectDB = async () => {
  try {
    // We will fix the MONGO_URI in the next step
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('Database connection error:', err.message);
    process.exit(1);
  }
};

connectDB();

// Simple Test Route (To check if server is working)
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));