const express = require('express');
const router = express.Router();

const {
  getAllAirports,
  getAirportsByState,
  getAirportById
} = require('../controllers/airportsController');

router.get('/', getAllAirports);               // /api/airports → All airports (used in dropdown)
router.get('/state', getAirportsByState);      // /api/airports/state?state=Alaska
router.get('/:id', getAirportById);            // /api/airports/PAOM

module.exports = router;
