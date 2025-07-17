const AWS = require('aws-sdk');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: 'us-east-1',
});

const BUCKET = process.env.S3_BUCKET;
const PREFIX = 'metar_data/';

const getLatestMetarFromS3 = async () => {
  const listed = await s3.listObjectsV2({
    Bucket: BUCKET,
    Prefix: PREFIX,
  }).promise();

  const sortedFiles = listed.Contents.sort(
    (a, b) => new Date(b.LastModified) - new Date(a.LastModified)
  );

  const latestKey = sortedFiles[0]?.Key;
  if (!latestKey) throw new Error('No METAR files found in S3');

  const file = await s3.getObject({
    Bucket: BUCKET,
    Key: latestKey,
  }).promise();

  const json = JSON.parse(file.Body.toString('utf-8'));
  return json;
};

module.exports = { getLatestMetarFromS3 };
