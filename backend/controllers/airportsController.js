const { getLatestMetarFromS3 } = require('../utils/s3Utils');

// ✅ GET all airports
const getAllAirports = async (req, res) => {
  try {
    const data = await getLatestMetarFromS3();
    const features = data.features || data;

    const airports = features.map(f => ({
      id: f.properties.id,
      airportName: f.properties.site,
      lat: f.geometry.coordinates[1],
      lng: f.geometry.coordinates[0],
      city: f.properties.site.split(',')[0].trim(),
      weatherIcon: '01d',
    }));

    res.json(airports);
  } catch (err) {
    console.error('Error in getAllAirports:', err);
    res.status(500).json({ error: 'Failed to fetch airports' });
  }
};

// ✅ GET /api/airports?state=Alaska
const getAirportsByState = async (req, res) => {
  const state = req.query.state;
  if (!state) return res.status(400).json({ error: 'Missing state query' });

  try {
    const data = await getLatestMetarFromS3();
    const features = data.features || data;

    const airports = features
      .filter(f => {
        const site = f.properties?.site || '';
        const siteState = site.split(',')[1]?.trim();
        return siteState && state.toLowerCase().includes(siteState.toLowerCase());
      })
      .map(f => ({
        id: f.properties.id,
        airportName: f.properties.site,
        lat: f.geometry.coordinates[1],
        lng: f.geometry.coordinates[0],
        city: f.properties.site.split(',')[0].trim(),
        weatherIcon: '01d',
      }));

    res.json(airports);
  } catch (err) {
    console.error('Error in getAirportsByState:', err);
    res.status(500).json({ error: 'Failed to fetch airports by state' });
  }
};

// ✅ GET /api/airports/:id
const getAirportById = async (req, res) => {
  const id = req.params.id;

  try {
    const data = await getLatestMetarFromS3();
    const features = data.features || data;

    const airport = features.find(f => f.properties?.id === id);
    if (!airport) {
      return res.status(404).json({ error: 'Airport not found' });
    }

    const props = airport.properties;
    const coords = airport.geometry.coordinates;

    res.json({
      id: props.id,
      airportName: props.site,
      city: props.site.split(',')[0].trim(),
      lat: coords[1],
      lng: coords[0],
      weatherIcon: '01d',
      temp: props.temp,
      time: props.obsTime,
      raw_text: props.rawOb,
      taf: props.rawTaf,
    });
  } catch (err) {
    console.error('Error in getAirportById:', err);
    res.status(500).json({ error: 'Failed to fetch airport' });
  }
};

module.exports = {
  getAllAirports,
  getAirportsByState,
  getAirportById,
};
