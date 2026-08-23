import Destination from '../models/Destination.js';

// Simple server-side in-memory cache
const weatherServerCache = new Map();
const SERVER_CACHE_TTL = 10 * 60 * 1000; // 10 minutes

// Indian destination coordinate fallbacks
const KNOWN_COORDINATES = {
  'dest-manali': { lat: 32.2432, lng: 77.1892, name: 'Manali' },
  'dest-goa': { lat: 15.2993, lng: 74.1240, name: 'Goa' },
  'dest-jaipur': { lat: 26.9124, lng: 75.7873, name: 'Jaipur' },
  'dest-munnar': { lat: 10.0889, lng: 77.0595, name: 'Munnar' },
  'dest-rishikesh': { lat: 30.0869, lng: 78.2676, name: 'Rishikesh' },
  'dest-ladakh': { lat: 34.1526, lng: 77.5771, name: 'Leh-Ladakh' },
  'dest-udaipur': { lat: 24.5854, lng: 73.7125, name: 'Udaipur' },
  'dest-alleppey': { lat: 9.4981, lng: 76.3388, name: 'Alleppey' },
  'dest-darjeeling': { lat: 27.0410, lng: 88.2663, name: 'Darjeeling' },
  'dest-varanasi': { lat: 25.3176, lng: 82.9739, name: 'Varanasi' },
  'dest-andaman': { lat: 11.9840, lng: 92.9876, name: 'Havelock Island' },
  'dest-shillong': { lat: 25.5788, lng: 91.8933, name: 'Shillong' },
  'dest-hampi': { lat: 15.3350, lng: 76.4600, name: 'Hampi' },
  'dest-coorg': { lat: 12.3375, lng: 75.8069, name: 'Coorg' },
  'dest-kaziranga': { lat: 26.5775, lng: 93.1711, name: 'Kaziranga' },
  'dest-bandhavgarh': { lat: 23.7000, lng: 81.0333, name: 'Bandhavgarh' },
};

/**
 * @desc    Get live weather & travel advisory for an Indian destination
 * @route   GET /api/weather/:destinationId
 * @access  Public
 */
export const getDestinationWeather = async (req, res) => {
  const { destinationId } = req.params;

  try {
    let lat = 20.5937;
    let lng = 78.9629;
    let destName = 'India';
    let destState = 'India';

    // 1. Try finding in MongoDB
    let dest = null;
    try {
      dest = await Destination.findOne({
        $or: [{ _id: destinationId.match(/^[0-9a-fA-F]{24}$/) ? destinationId : null }, { name: new RegExp(`^${destinationId}$`, 'i') }],
      });
    } catch (e) {
      // ignore
    }

    if (dest) {
      if (dest.country !== 'India') {
        return res.status(400).json({ message: 'TripSync only serves Indian travel destinations.' });
      }
      destName = dest.name;
      destState = dest.state || 'India';
      if (dest.coordinates?.lat && dest.coordinates?.lng) {
        lat = dest.coordinates.lat;
        lng = dest.coordinates.lng;
      }
    } else if (KNOWN_COORDINATES[destinationId]) {
      const known = KNOWN_COORDINATES[destinationId];
      lat = known.lat;
      lng = known.lng;
      destName = known.name;
    }

    const cacheKey = `backend_weather_${destName}_${lat}_${lng}`;
    const cached = weatherServerCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < SERVER_CACHE_TTL) {
      return res.json(cached.data);
    }

    // Fetch from Open-Meteo
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FKolkata&forecast_days=7`;

    const fetchResponse = await fetch(url);
    if (!fetchResponse.ok) {
      throw new Error(`Open-Meteo responded with HTTP ${fetchResponse.status}`);
    }

    const weatherData = await fetchResponse.json();

    const responsePayload = {
      destination: destName,
      state: destState,
      country: 'India',
      coordinates: { lat, lng },
      current: weatherData.current,
      daily: weatherData.daily,
      isLive: true,
      lastUpdated: new Date().toISOString(),
    };

    weatherServerCache.set(cacheKey, { data: responsePayload, timestamp: Date.now() });
    res.json(responsePayload);
  } catch (error) {
    console.warn(`Weather fetch error for ${destinationId}:`, error.message);
    res.status(200).json({
      destination: destinationId,
      country: 'India',
      isLive: false,
      message: 'Weather information is currently unavailable. Please check again later.',
    });
  }
};

export default {
  getDestinationWeather,
};
