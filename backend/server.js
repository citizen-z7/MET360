const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

//const fetchWeatherForAirports = require('./cron/weatherJob');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { dbName: "weatherdb" })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ✅ Routes
app.use('/api/forecast', require('./routes/forecast'));
app.use('/api/airports', require('./routes/airports'));
app.use('/api/latest', require('./routes/latest')); // ✅ Add this line back!

// Start the cron job
//fetchWeatherForAirports();

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
