const { getLatestMetarFromS3 } = require('../utils/s3Utils');
const Forecast = require('../models/WeatherForecast');

// ✅ All airports with temp from latest S3
const getAirports = async (req, res) => {
  try {
    const data = await getLatestMetarFromS3();
    const features = data.features || data;

    const airports = features.map((f, i) => ({
      id: f.properties.id || i,
      name: f.properties.site,
      raw_text: f.properties.rawOb,
      coordinates: f.geometry.coordinates,
      city: f.properties.site?.split(',')[0] || '',
      weatherIcon: '01d',
      temp: f.properties.temp,
      time: f.properties.obsTime,
    }));

    res.json(airports);
  } catch (error) {
    console.error('❌ Error reading from S3:', error);
    res.status(500).json({ error: 'Failed to fetch airport data from S3' });
  }
};

// ✅ GET /api/airports/:id
const getWeatherByAirportId = async (req, res) => {
  const id = req.params.id;

  try {
    const data = await getLatestMetarFromS3();
    const features = data.features || data;

    const airport = features.find(f => f.properties?.id === id);
    if (!airport) {
      return res.status(404).json({ error: 'Airport ID not found' });
    }

    const props = airport.properties;
    const coords = airport.geometry.coordinates;

    res.json({
      id: props.id,
      airportName: props.site,
      city: props.site?.split(',')[0] || '',
      lat: coords[1],
      lng: coords[0],
      weatherIcon: '01d',
      temp: props.temp,
      time: props.obsTime,
      raw_text: props.rawOb,
      taf: props.rawTaf,
    });
  } catch (error) {
    console.error('❌ Error reading airport by ID from S3:', error);
    res.status(500).json({ error: 'Failed to fetch airport data' });
  }
};

// ✅ GET /api/forecast?id=PAOM
const getForecast = async (req, res) => {
  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ error: 'Missing airport ID' });
  }

  try {
    const result = await Forecast.findOne({ airportId: id }).sort({ timestamp: -1 });
    if (!result) {
      return res.status(404).json({ error: 'No forecast found for this airport' });
    }

    res.json({
      forecast_temperature: result.forecast,
      timestamp: result.timestamp,
      metrics: result.metrics || null,
    });
  } catch (err) {
    console.error('❌ Forecast fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch forecast' });
  }
};

module.exports = {
  getAirports,
  getWeatherByAirportId,
  getForecast,
};
