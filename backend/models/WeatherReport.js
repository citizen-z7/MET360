const mongoose = require("mongoose");

const weatherReportSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  data: Object
});

module.exports = mongoose.model("WeatherReport", weatherReportSchema);
