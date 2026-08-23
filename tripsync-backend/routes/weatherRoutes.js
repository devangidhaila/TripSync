import express from 'express';
import { getDestinationWeather } from '../controllers/weatherController.js';

const router = express.Router();

// GET /api/weather/:destinationId
router.get('/:destinationId', getDestinationWeather);

export default router;
