const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

const getPastHourlyJsons = require('../utils/getPastHourlyJsons');
const extractTimeSeriesByAirport = require('../utils/extractTimeSeriesByAirport');

(async () => {
  console.log("📦 Fetching last 72 snapshots...");
  const snapshots = await getPastHourlyJsons(72);
  console.log(`✅ Retrieved ${snapshots.length}`);

  const airportSeries = extractTimeSeriesByAirport(snapshots);
  const outPath = path.join(__dirname, '../../ml/airport_timeseries.json');
  fs.writeFileSync(outPath, JSON.stringify(airportSeries, null, 2));
  console.log(`✅ Saved time series for ${Object.keys(airportSeries).length} airports to airport_timeseries.json`);
})();
