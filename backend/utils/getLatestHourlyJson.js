const {
  S3Client,
  ListObjectsV2Command,
  GetObjectCommand,
} = require('@aws-sdk/client-s3');
const { Readable } = require('stream');

const s3 = new S3Client({ region: 'us-east-1' }); // adjust if needed
const BUCKET = 'weather-metar-data';
const PREFIX = 'metar_data/';

// Helper to read stream to string
async function streamToString(stream) {
  return await new Promise((resolve, reject) => {
    const chunks = [];
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('error', reject);
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')));
  });
}

async function getLatestHourlyJson() {
  const listed = await s3.send(
    new ListObjectsV2Command({
      Bucket: BUCKET,
      Prefix: PREFIX,
    })
  );

  if (!listed.Contents || listed.Contents.length === 0) {
    throw new Error('No files found in S3 bucket');
  }

  const files = listed.Contents.sort(
    (a, b) => new Date(b.LastModified) - new Date(a.LastModified)
  );

  const latestKey = files[0].Key;
  const result = await s3.send(
    new GetObjectCommand({ Bucket: BUCKET, Key: latestKey })
  );

  const jsonString = await streamToString(result.Body);
  return JSON.parse(jsonString);
}

module.exports = getLatestHourlyJson;
