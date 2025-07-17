const express = require("express");
const router = express.Router();
const Forecast = require("../models/WeatherForecast");

router.get("/", async (req, res) => {
  const { id, hours = 24 } = req.query;

  if (!id) return res.status(400).json({ error: "Missing airport id." });

  try {
    const doc = await Forecast.findOne().sort({ timestamp: -1 });

    if (!doc || !doc.forecasts || !doc.forecasts[id]) {
      return res.status(404).json({ error: "No forecast data found for this airport." });
    }

    const forecastData = doc.forecasts[id];
    const forecastLength = Math.min(parseInt(hours, 10), forecastData.length);
    const predicted = forecastData.slice(0, forecastLength);

    // Round base timestamp to previous full hour
    const baseTime = new Date(doc.timestamp);
    baseTime.setMinutes(0, 0, 0);

    const forecast_times = predicted.map((entry, i) => {
      const time = new Date(baseTime);
      time.setHours(time.getHours() + (entry.hour || i + 1)); // +1 hour, clean hour
      return time.toISOString();
    });

    const metrics = doc.metrics?.[id] || null;

    res.json({
      forecast_temperature: predicted,
      forecast_times,
      metrics,
    });

  } catch (err) {
    console.error("❌ Forecast fetch error:", err);
    res.status(500).json({ error: "Failed to fetch forecast." });
  }
});

module.exports = router;
