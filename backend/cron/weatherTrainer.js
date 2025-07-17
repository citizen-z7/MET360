const mongoose = require("mongoose");
const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");
const os = require("os");

const getPastHourlyJsons = require("../utils/getPastHourlyJsons");
const extractTimeSeriesByAirport = require("../utils/extractTimeSeriesByAirport");

require("dotenv").config();

async function weatherTrainer() {
  try {
    console.log("🚀 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI, { dbName: "weatherdb" });

    console.log("📦 Fetching last 48 hourly METAR files...");
    const hourlyData = await getPastHourlyJsons(48);
    console.log(`✅ Retrieved ${hourlyData.length} snapshots`);

    const airportSeries = extractTimeSeriesByAirport(hourlyData);
    const airportCount = Object.keys(airportSeries).length;

    // 🔧 Write airport series to temp JSON file
    const inputPath = path.resolve(os.tmpdir(), "airport_input.json");
    fs.writeFileSync(inputPath, JSON.stringify(airportSeries));

    const scriptPath = path.resolve(__dirname, "../../ml/predict_lstm.py");
    const scriptDir = path.dirname(scriptPath);

    console.log(`🧠 Sending ${airportCount} airports to LSTM model...`);

    const py = spawn("python", [scriptPath, inputPath], {
      cwd: scriptDir,
      stdio: ["ignore", "inherit", "inherit"], // let Python print its own logs
    });

    py.on("close", (code) => {
      if (code !== 0) {
        console.error("❌ Forecast trainer failed with code:", code);
      } else {
        console.log("✅ Forecasts saved to MongoDB successfully.");
      }

      if (fs.existsSync(inputPath)) {
        fs.unlinkSync(inputPath);
      }

      console.log("📈 Forecast process completed.\n");
      process.exit(code);
    });
  } catch (err) {
    console.error("❌ Forecast trainer error:", err);
    process.exit(1);
  }
}

weatherTrainer();
