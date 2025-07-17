const mongoose = require('mongoose');

// Forecast structure per airport
const forecastEntrySchema = new mongoose.Schema({
  hour: Number,
  temp: Number,
  dewp: Number,
  visib: Number,
  wspd: Number,
  wdir: Number,
  cover: String,
  fltcat: String
}, { _id: false });

// Metrics structure per airport
const metricSchema = new mongoose.Schema({
  rmse: Number,
  mae: Number,
  r2: Number
}, { _id: false });

// Full forecast document schema
const weatherForecastSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  forecasts: {
    type: Map,
    of: [forecastEntrySchema]
  },
  metrics: {
    type: Map,
    of: metricSchema
  }
});

module.exports = mongoose.model('WeatherForecast', weatherForecastSchema, 'weather_forecasts');
