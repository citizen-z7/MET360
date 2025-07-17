// backend/routes/latest.js
const express = require("express");
const AWS = require("aws-sdk");
const router = express.Router();

const BUCKET = "weather-metar-data";
const PREFIX = "metar_data/";

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: "us-east-1",
});

const s3 = new AWS.S3();

router.get("/", async (req, res) => {
  try {
    const { id } = req.query;

    // List all files under the prefix to get the most recent
    const listed = await s3.listObjectsV2({
      Bucket: BUCKET,
      Prefix: PREFIX,
    }).promise();

    const sortedFiles = listed.Contents.sort(
      (a, b) => new Date(b.LastModified) - new Date(a.LastModified)
    );

    const latestKey = sortedFiles[0]?.Key;
    if (!latestKey) {
      return res.status(404).json({ error: "No METAR files found." });
    }

    // Fetch and parse latest file
    const file = await s3.getObject({
      Bucket: BUCKET,
      Key: latestKey,
    }).promise();

    const json = JSON.parse(file.Body.toString("utf-8"));
    const features = json.features || [];

    // If airport ID is specified, return specific object
    if (id) {
      const match = features.find(f => f.properties?.id === id);
      return res.json(match || {});
    }

    // Flattened response for all airports
    const flatData = features.map(f => ({
      id: f.properties.id,
      site: f.properties.site,
      temp: f.properties.temp,
      time: f.properties.obsTime,
      coordinates: f.geometry.coordinates,
    }));

    res.json(flatData);
  } catch (err) {
    console.error("❌ S3 fetch error:", err);
    res.status(500).json({ error: "Failed to fetch latest METAR data from S3." });
  }
});

module.exports = router;
