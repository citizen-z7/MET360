const { S3Client, ListObjectsV2Command, GetObjectCommand } = require('@aws-sdk/client-s3');
const { Readable } = require('stream');

const s3 = new S3Client({ region: 'us-east-1' }); // adjust if needed
const BUCKET = 'weather-metar-data';
const PREFIX = 'metar_data/';

async function getPastHourlyJsons(n = 48) {
  const listed = await s3.send(new ListObjectsV2Command({
    Bucket: BUCKET,
    Prefix: PREFIX,
  }));

  if (!listed?.Contents?.length) {
    console.error('❌ No files found in S3 bucket with prefix:', PREFIX);
    return [];
  }

  // Sort all files by LastModified
  const files = listed.Contents
    .filter(obj => obj.Key.endsWith('.json'))
    .sort((a, b) => new Date(a.LastModified) - new Date(b.LastModified))
    .slice(-n); // Get last N

  const data = await Promise.all(
    files.map(async (file) => {
      try {
        const obj = await s3.send(new GetObjectCommand({
          Bucket: BUCKET,
          Key: file.Key
        }));

        const body = await streamToString(obj.Body);
        return JSON.parse(body);
      } catch (err) {
        console.warn(`⚠️ Failed to load ${file.Key}:`, err.message);
        return null;
      }
    })
  );

  return data.filter(Boolean); // remove nulls
}

function streamToString(stream) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    stream.on("data", chunk => chunks.push(chunk));
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")));
    stream.on("error", reject);
  });
}

module.exports = getPastHourlyJsons;
