/**
 * Weather Service for TripSync (India Travel Platform)
 * Connects to Open-Meteo Real-Time and Forecast Weather API
 * Includes caching, fallback mechanisms, and coordinate parsing.
 */

import { evaluateWeatherAlert, WMO_CODE_MAP } from './weatherAlertService.js';

// In-memory cache: key -> { data, timestamp }
const weatherCache = new Map();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache

/**
 * Coordinate mapping fallback for Indian destinations
 */
export const INDIAN_DESTINATION_COORDINATES = {
  'dest-mussoorie': { lat: 30.4598, lng: 78.0644, name: 'Mussoorie', state: 'Uttarakhand' },
  'dest-landour': { lat: 30.4650, lng: 78.0750, name: 'Landour', state: 'Uttarakhand' },
  'dest-nainital': { lat: 29.3803, lng: 79.4636, name: 'Nainital', state: 'Uttarakhand' },
  'dest-dehradun': { lat: 30.3165, lng: 78.0322, name: 'Dehradun', state: 'Uttarakhand' },
  'dest-haridwar': { lat: 29.9457, lng: 78.1642, name: 'Haridwar', state: 'Uttarakhand' },
  'dest-auli': { lat: 30.5302, lng: 79.5663, name: 'Auli', state: 'Uttarakhand' },
  'dest-jim-corbett': { lat: 29.5300, lng: 78.7747, name: 'Jim Corbett', state: 'Uttarakhand' },
  'dest-chopta': { lat: 30.4800, lng: 79.1800, name: 'Chopta', state: 'Uttarakhand' },
  'dest-dhanaulti': { lat: 30.4350, lng: 78.2550, name: 'Dhanaulti', state: 'Uttarakhand' },
  'dest-kanatal': { lat: 30.4100, lng: 78.3200, name: 'Kanatal', state: 'Uttarakhand' },
  'dest-chakrata': { lat: 30.7000, lng: 77.8700, name: 'Chakrata', state: 'Uttarakhand' },
  'dest-lansdowne': { lat: 29.8375, lng: 78.6827, name: 'Lansdowne', state: 'Uttarakhand' },
  'dest-munsiyari': { lat: 30.0667, lng: 80.2333, name: 'Munsiyari', state: 'Uttarakhand' },
  'dest-valley-of-flowers': { lat: 30.7280, lng: 79.6050, name: 'Valley of Flowers', state: 'Uttarakhand' },
  'dest-binsar': { lat: 29.6600, lng: 79.7300, name: 'Binsar', state: 'Uttarakhand' },
  'dest-mukteshwar': { lat: 29.4700, lng: 79.6500, name: 'Mukteshwar', state: 'Uttarakhand' },
  'dest-shimla': { lat: 31.1048, lng: 77.1734, name: 'Shimla', state: 'Himachal Pradesh' },
  'dest-dharamshala': { lat: 32.2427, lng: 76.3233, name: 'Dharamshala', state: 'Himachal Pradesh' },
  'dest-spiti-valley': { lat: 32.5930, lng: 78.0130, name: 'Spiti Valley', state: 'Himachal Pradesh' },
  'dest-jodhpur': { lat: 26.2389, lng: 73.0243, name: 'Jodhpur', state: 'Rajasthan' },
  'dest-jaisalmer': { lat: 26.9157, lng: 70.9083, name: 'Jaisalmer', state: 'Rajasthan' },
  'dest-pondicherry': { lat: 11.9416, lng: 79.8083, name: 'Pondicherry', state: 'Puducherry' },
  'dest-wayanad': { lat: 11.6854, lng: 76.1320, name: 'Wayanad', state: 'Kerala' },
  'dest-amritsar': { lat: 31.6340, lng: 74.8723, name: 'Amritsar', state: 'Punjab' },
  'dest-agra': { lat: 27.1751, lng: 78.0421, name: 'Agra', state: 'Uttar Pradesh' },
  'dest-manali': { lat: 32.2432, lng: 77.1892, name: 'Manali', state: 'Himachal Pradesh' },
  'dest-goa': { lat: 15.2993, lng: 74.1240, name: 'Goa', state: 'Goa' },
  'dest-jaipur': { lat: 26.9124, lng: 75.7873, name: 'Jaipur', state: 'Rajasthan' },
  'dest-munnar': { lat: 10.0889, lng: 77.0595, name: 'Munnar', state: 'Kerala' },
  'dest-rishikesh': { lat: 30.0869, lng: 78.2676, name: 'Rishikesh', state: 'Uttarakhand' },
  'dest-ladakh': { lat: 34.1526, lng: 77.5771, name: 'Leh-Ladakh', state: 'Ladakh' },
  'dest-udaipur': { lat: 24.5854, lng: 73.7125, name: 'Udaipur', state: 'Rajasthan' },
  'dest-alleppey': { lat: 9.4981, lng: 76.3388, name: 'Alleppey', state: 'Kerala' },
  'dest-darjeeling': { lat: 27.0410, lng: 88.2663, name: 'Darjeeling', state: 'West Bengal' },
  'dest-varanasi': { lat: 25.3176, lng: 82.9739, name: 'Varanasi', state: 'Uttar Pradesh' },
  'dest-andaman': { lat: 11.9840, lng: 92.9876, name: 'Havelock Island', state: 'Andaman & Nicobar' },
  'dest-shillong': { lat: 25.5788, lng: 91.8933, name: 'Shillong', state: 'Meghalaya' },
  'dest-hampi': { lat: 15.3350, lng: 76.4600, name: 'Hampi', state: 'Karnataka' },
  'dest-coorg': { lat: 12.3375, lng: 75.8069, name: 'Coorg', state: 'Karnataka' },
  'dest-kaziranga': { lat: 26.5775, lng: 93.1711, name: 'Kaziranga', state: 'Assam' },
  'dest-bandhavgarh': { lat: 23.7000, lng: 81.0333, name: 'Bandhavgarh', state: 'Madhya Pradesh' },
};

/**
 * Extract lat/lng numbers from a destination object
 */
export function extractCoordinates(destination) {
  if (!destination) return null;

  // 1. Direct object coordinates
  if (destination.coordinates?.lat && destination.coordinates?.lng) {
    return {
      lat: Number(destination.coordinates.lat),
      lng: Number(destination.coordinates.lng),
    };
  }

  // 2. Known Indian destination dictionary lookup
  if (destination.id && INDIAN_DESTINATION_COORDINATES[destination.id]) {
    const known = INDIAN_DESTINATION_COORDINATES[destination.id];
    return { lat: known.lat, lng: known.lng };
  }

  // 3. Parse string "32.2432° N, 77.1892° E"
  const coordStr = destination.map?.coordinates || destination.coordinates;
  if (typeof coordStr === 'string') {
    const parts = coordStr.split(',');
    if (parts.length === 2) {
      const lat = parseFloat(parts[0]);
      const lng = parseFloat(parts[1]);
      if (!isNaN(lat) && !isNaN(lng)) {
        return { lat, lng };
      }
    }
  }

  // Default coordinate (Center of India)
  return { lat: 20.5937, lng: 78.9629 };
}

/**
 * Fetch live weather and 7-day forecast from Open-Meteo
 * @param {Object} destination - Indian destination object
 * @returns {Promise<Object>} Formatted weather object with alert evaluation
 */
export async function getDestinationWeather(destination) {
  if (!destination) {
    throw new Error('Destination is required');
  }

  const destId = destination.id || destination.name;
  const coords = extractCoordinates(destination);
  const cacheKey = `weather_${destId}_${coords.lat.toFixed(2)}_${coords.lng.toFixed(2)}`;

  // Check in-memory cache
  const cached = weatherCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FKolkata&forecast_days=7`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Open-Meteo Weather API responded with HTTP ${response.status}`);
    }

    const data = await response.json();
    const current = data.current || {};
    const daily = data.daily || {};

    const weatherCode = current.weather_code ?? 0;
    const wmoInfo = WMO_CODE_MAP[weatherCode] || { label: 'Clear Sky', icon: 'Sun' };

    // Format current normalized weather
    const currentWeatherData = {
      weatherCode,
      condition: wmoInfo.label,
      temperature: Math.round(current.temperature_2m ?? 24),
      feelsLike: Math.round(current.apparent_temperature ?? current.temperature_2m ?? 24),
      humidity: `${current.relative_humidity_2m ?? 55}%`,
      windSpeed: Math.round(current.wind_speed_10m ?? 12),
      precipitation: current.precipitation ?? 0,
      precipitationProbability: daily.precipitation_probability_max?.[0] ?? 0,
      rainfall: current.precipitation > 0 ? `${current.precipitation} mm` : 'None',
      uvIndex: '5 Moderate',
      isLive: true,
      lastUpdated: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    // Format 7-Day Forecast Days
    const forecastDays = [];
    if (daily.time && Array.isArray(daily.time)) {
      for (let i = 0; i < daily.time.length; i++) {
        const dayCode = daily.weather_code?.[i] ?? 0;
        const dayWmo = WMO_CODE_MAP[dayCode] || { label: 'Clear', icon: 'Sun' };
        const dayProb = daily.precipitation_probability_max?.[i] ?? 0;
        const dayRain = daily.precipitation_sum?.[i] ?? 0;
        const dayWind = Math.round(daily.wind_speed_10m_max?.[i] ?? 10);
        const dayMax = Math.round(daily.temperature_2m_max?.[i] ?? 28);
        const dayMin = Math.round(daily.temperature_2m_min?.[i] ?? 18);

        const dayAlert = evaluateWeatherAlert(
          {
            weatherCode: dayCode,
            condition: dayWmo.label,
            temperature: dayMax,
            precipitation: dayRain,
            precipitationProbability: dayProb,
            windSpeed: dayWind,
          },
          destination.name,
          new Date(daily.time[i]).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })
        );

        forecastDays.push({
          date: daily.time[i],
          dayName: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : new Date(daily.time[i]).toLocaleDateString('en-IN', { weekday: 'short' }),
          formattedDate: new Date(daily.time[i]).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
          weatherCode: dayCode,
          condition: dayWmo.label,
          tempMax: dayMax,
          tempMin: dayMin,
          precipitationProbability: dayProb,
          precipitationSum: dayRain,
          windSpeedMax: dayWind,
          alert: dayAlert,
        });
      }
    }

    // Evaluate overall / current alert
    const activeAlert = evaluateWeatherAlert(currentWeatherData, destination.name);

    const result = {
      destinationId: destId,
      destinationName: destination.name,
      state: destination.state,
      country: 'India',
      coordinates: coords,
      current: currentWeatherData,
      forecast: forecastDays,
      activeAlert, // Current active weather alert (null if normal)
      isAvailable: true,
    };

    // Store in cache
    weatherCache.set(cacheKey, { data: result, timestamp: Date.now() });
    return result;
  } catch (error) {
    console.warn(`[TripSync Weather] Using fallback data for ${destination.name}:`, error.message);

    // Fallback gracefully to destination default weather properties
    const defaultWeather = destination.weather || {
      currentTemp: '24°C',
      condition: 'Pleasant Indian Climate',
      humidity: '55%',
      uvIndex: '5 Moderate',
      rainfall: 'Low',
    };

    const tempNum = parseInt(defaultWeather.currentTemp) || 24;
    const fallbackCurrent = {
      weatherCode: 1,
      condition: defaultWeather.condition || 'Pleasant',
      temperature: tempNum,
      feelsLike: tempNum,
      humidity: defaultWeather.humidity || '55%',
      windSpeed: 10,
      precipitation: 0,
      precipitationProbability: 10,
      rainfall: defaultWeather.rainfall || 'Low',
      uvIndex: defaultWeather.uvIndex || '5 Moderate',
      isLive: false,
      lastUpdated: 'Standard Seasonal Averages',
    };

    const fallbackAlert = evaluateWeatherAlert(fallbackCurrent, destination.name);

    const fallbackResult = {
      destinationId: destId,
      destinationName: destination.name,
      state: destination.state,
      country: 'India',
      coordinates: coords,
      current: fallbackCurrent,
      forecast: [],
      activeAlert: fallbackAlert,
      isAvailable: false,
      unavailableMessage: 'Live weather information is currently unavailable. Displaying seasonal averages.',
    };

    return fallbackResult;
  }
}

/**
 * Check forecast for a specific planned travel date
 * @param {Object} destination - Destination object
 * @param {string} dateString - Target travel date (e.g. '2026-10-15')
 * @returns {Promise<Object|null>} Alert object for the target date or general evaluation
 */
export async function evaluateItineraryWeather(destination, dateString) {
  if (!destination) return null;

  try {
    const weatherData = await getDestinationWeather(destination);
    if (!weatherData || !weatherData.forecast || weatherData.forecast.length === 0) {
      return weatherData?.activeAlert || null;
    }

    // Try finding the exact date in forecast
    if (dateString) {
      const targetDateOnly = dateString.split('T')[0];
      const matchDay = weatherData.forecast.find((f) => f.date === targetDateOnly);
      if (matchDay && matchDay.alert) {
        return matchDay.alert;
      }
    }

    // If no exact match (date is beyond 7-day window), check if current weather has active alert
    return weatherData.activeAlert;
  } catch (err) {
    return null;
  }
}

export default {
  getDestinationWeather,
  evaluateItineraryWeather,
  extractCoordinates,
  INDIAN_DESTINATION_COORDINATES,
};
