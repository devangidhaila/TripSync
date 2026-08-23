/**
 * Weather Alert & Travel Advisory Service
 * Evaluates real-time weather and forecast data against safety thresholds
 * and generates structured travel advisory alerts.
 */

// Configurable Thresholds
export const WEATHER_THRESHOLDS = {
  // Precipitation (mm/hr or mm/day)
  HEAVY_RAIN_MM: 15,
  SEVERE_RAIN_MM: 35,
  VERY_HIGH_RAIN_PROBABILITY: 75, // percentage
  EXTREME_RAIN_PROBABILITY: 90,

  // Wind Speed (km/h)
  STRONG_WIND_KMH: 40,
  SEVERE_WIND_KMH: 60,

  // Temperature (°C)
  EXTREME_HEAT_C: 42,
  EXTREME_COLD_C: -10,
  FREEZING_C: 0,
};

// Alert Levels Enum
export const ALERT_LEVELS = {
  NORMAL: 'NORMAL',
  INFORMATION: 'INFORMATION',
  WARNING: 'WARNING',
  SEVERE: 'SEVERE',
};

/**
 * WMO Weather Interpretation Codes (WW)
 * Standard meteorological codes used by Open-Meteo & WMO
 */
export const WMO_CODE_MAP = {
  0: { label: 'Clear Sky', severity: ALERT_LEVELS.NORMAL, icon: 'Sun' },
  1: { label: 'Mainly Clear', severity: ALERT_LEVELS.NORMAL, icon: 'Sun' },
  2: { label: 'Partly Cloudy', severity: ALERT_LEVELS.NORMAL, icon: 'CloudSun' },
  3: { label: 'Overcast', severity: ALERT_LEVELS.NORMAL, icon: 'Cloud' },
  45: { label: 'Fog', severity: ALERT_LEVELS.INFORMATION, icon: 'CloudFog', advisory: 'Dense morning fog may impact mountain road visibility.' },
  48: { label: 'Depositing Rime Fog', severity: ALERT_LEVELS.INFORMATION, icon: 'CloudFog', advisory: 'Icy fog conditions. Drive with caution on high-altitude passes.' },
  51: { label: 'Light Drizzle', severity: ALERT_LEVELS.INFORMATION, icon: 'CloudDrizzle', advisory: 'Light drizzle expected. Consider carrying an umbrella or light rainwear.' },
  53: { label: 'Moderate Drizzle', severity: ALERT_LEVELS.INFORMATION, icon: 'CloudDrizzle', advisory: 'Intermittent drizzle expected. Carry waterproof gear for outdoor trails.' },
  55: { label: 'Dense Drizzle', severity: ALERT_LEVELS.INFORMATION, icon: 'CloudDrizzle', advisory: 'Continuous drizzle may make footpaths slippery.' },
  61: { label: 'Slight Rain', severity: ALERT_LEVELS.INFORMATION, icon: 'CloudRain', advisory: 'Light rain showers expected. Consider carrying rain protection.' },
  63: { label: 'Moderate Rain', severity: ALERT_LEVELS.WARNING, icon: 'CloudRain', advisory: 'Moderate continuous rain expected. Outdoor activities and treks may be affected.' },
  65: { label: 'Heavy Rain', severity: ALERT_LEVELS.WARNING, icon: 'CloudRain', advisory: 'Heavy rainfall is expected. Outdoor activities and road transit may experience delays.' },
  71: { label: 'Slight Snowfall', severity: ALERT_LEVELS.INFORMATION, icon: 'Snowflake', advisory: 'Light snowfall forecast. Warm thermal layers recommended.' },
  73: { label: 'Moderate Snowfall', severity: ALERT_LEVELS.WARNING, icon: 'Snowflake', advisory: 'Moderate snowfall may cause slippery mountain roads and pass closures.' },
  75: { label: 'Heavy Snowfall', severity: ALERT_LEVELS.WARNING, icon: 'Snowflake', advisory: 'Heavy snowfall expected. High-altitude passes may be restricted. Check local travel advisories.' },
  77: { label: 'Snow Grains', severity: ALERT_LEVELS.INFORMATION, icon: 'Snowflake', advisory: 'Cold conditions with light frozen precipitation.' },
  80: { label: 'Slight Rain Showers', severity: ALERT_LEVELS.INFORMATION, icon: 'CloudRain', advisory: 'Passing rain showers expected during the day.' },
  81: { label: 'Moderate Rain Showers', severity: ALERT_LEVELS.WARNING, icon: 'CloudRain', advisory: 'Frequent rain showers. Plan indoor or covered attractions.' },
  82: { label: 'Violent Rain Showers', severity: ALERT_LEVELS.WARNING, icon: 'CloudRain', advisory: 'Intense rain showers expected. Water activities and rafting may be suspended.' },
  85: { label: 'Slight Snow Showers', severity: ALERT_LEVELS.INFORMATION, icon: 'Snowflake', advisory: 'Intermittent snow flurries forecast.' },
  86: { label: 'Heavy Snow Showers', severity: ALERT_LEVELS.WARNING, icon: 'Snowflake', advisory: 'Heavy snow showers may impact visibility and mountain hiking trails.' },
  95: { label: 'Thunderstorm', severity: ALERT_LEVELS.WARNING, icon: 'CloudLightning', advisory: 'Thunderstorm forecast. Outdoor adventures and paragliding/rafting may be temporarily halted.' },
  96: { label: 'Thunderstorm with Slight Hail', severity: ALERT_LEVELS.SEVERE, icon: 'CloudLightning', advisory: 'Thunderstorm with hail forecast. Seek sturdy shelter and avoid high-altitude exposed ridgelines.' },
  99: { label: 'Severe Thunderstorm with Heavy Hail', severity: ALERT_LEVELS.SEVERE, icon: 'CloudLightning', advisory: 'Severe thunderstorm with heavy hail and turbulent winds. Postpone outdoor activities and check official local advisories.' },
};

/**
 * Evaluate Weather Condition & Generate Alert
 * @param {Object} weatherData - Normalized weather data (current or forecast)
 * @param {string} destinationName - Name of the Indian destination (e.g. Rishikesh)
 * @param {string} [targetDate] - Optional date (e.g., '2026-10-15' or 'Tomorrow')
 * @returns {Object|null} Alert object or null if weather is normal
 */
export function evaluateWeatherAlert(weatherData, destinationName = 'this destination', targetDate = null) {
  if (!weatherData) return null;

  const {
    weatherCode = 0,
    condition = '',
    temperature = 25,
    precipitation = 0,
    precipitationProbability = 0,
    windSpeed = 10,
    isSevereWarning = false,
    warningDescription = '',
  } = weatherData;

  const locationName = destinationName || 'this destination';
  const timeQualifier = targetDate ? ` on ${targetDate}` : '';

  // 1. Check for API-flagged Severe Weather Warning or Code 96/99
  if (isSevereWarning || weatherCode === 96 || weatherCode === 99 || windSpeed >= WEATHER_THRESHOLDS.SEVERE_WIND_KMH) {
    return {
      level: ALERT_LEVELS.SEVERE,
      badge: 'Severe Weather Alert',
      title: `🚨 Severe Weather Advisory for ${locationName}${timeQualifier}`,
      message:
        warningDescription ||
        `Severe weather conditions (gale-force winds, intense storm or heavy hail) are forecast for ${locationName}${timeQualifier}. Avoid outdoor activities and check official local district advisories before travelling.`,
      recommendations: [
        'Postpone outdoor adventure sports (rafting, paragliding, high altitude treks).',
        'Avoid travel along landslide-prone ghats or mountain passes during active storms.',
        'Check local state disaster management / IMD advisories before departure.',
      ],
      details: {
        condition: WMO_CODE_MAP[weatherCode]?.label || condition || 'Severe Storm',
        temperature: `${temperature}°C`,
        windSpeed: `${windSpeed} km/h`,
        precipitationProbability: `${precipitationProbability}%`,
      },
    };
  }

  // 2. Check for Warning Level Conditions (Heavy Rain, Thunderstorm, Strong Winds, Extreme Heat, Heavy Snow)
  const isThunderstorm = weatherCode === 95 || /thunderstorm/i.test(condition);
  const isHeavyRain =
    weatherCode === 65 ||
    weatherCode === 82 ||
    precipitation >= WEATHER_THRESHOLDS.HEAVY_RAIN_MM ||
    precipitationProbability >= WEATHER_THRESHOLDS.VERY_HIGH_RAIN_PROBABILITY ||
    /heavy rain|downpour|monsoon surge/i.test(condition);
  const isHeavySnow = weatherCode === 75 || weatherCode === 86 || /heavy snow|blizzard/i.test(condition);
  const isStrongWind = windSpeed >= WEATHER_THRESHOLDS.STRONG_WIND_KMH;
  const isExtremeHeat = temperature >= WEATHER_THRESHOLDS.EXTREME_HEAT_C;
  const isExtremeCold = temperature <= WEATHER_THRESHOLDS.EXTREME_COLD_C;

  if (isThunderstorm || isHeavyRain || isHeavySnow || isStrongWind || isExtremeHeat || isExtremeCold) {
    let specificCause = 'Heavy rainfall';
    let specificTip = 'Outdoor activities and water sports may be affected. Consider checking the forecast before travelling.';

    if (isThunderstorm) {
      specificCause = 'Thunderstorm activity';
      specificTip = 'Outdoor excursions and mountain trails may be temporarily interrupted. Stay indoors during lightning.';
    } else if (isHeavyRain) {
      specificCause = 'Heavy rainfall';
      specificTip = 'Outdoor activities may be affected. River rafting and trekking trails may face temporary restrictions.';
    } else if (isHeavySnow) {
      specificCause = 'Heavy snowfall';
      specificTip = 'High-altitude mountain passes and roads may face temporary traffic regulation or snow accumulation.';
    } else if (isStrongWind) {
      specificCause = `Strong winds (${windSpeed} km/h)`;
      specificTip = 'Cable cars, paragliding, and rooftop sightseeing may be restricted during peak gusts.';
    } else if (isExtremeHeat) {
      specificCause = `Extreme heat (${temperature}°C)`;
      specificTip = 'High daytime temperatures. Schedule monument visits for early morning or evening and stay well hydrated.';
    } else if (isExtremeCold) {
      specificCause = `Sub-zero freezing temperatures (${temperature}°C)`;
      specificTip = 'Heavy sub-zero chill. Ensure heavy layered thermal clothing and check road frost conditions.';
    }

    return {
      level: ALERT_LEVELS.WARNING,
      badge: 'Weather Alert',
      title: `⚠️ Weather Alert for ${locationName}${timeQualifier}`,
      message: `${specificCause} is expected in ${locationName}${timeQualifier}. ${specificTip}`,
      recommendations: [
        'Check real-time local weather updates prior to departure.',
        'Keep flexible indoor alternatives in your daily schedule.',
        'Carry appropriate protective weather gear (rainwear, windcheater, or thermal layers).',
      ],
      details: {
        condition: WMO_CODE_MAP[weatherCode]?.label || condition || specificCause,
        temperature: `${temperature}°C`,
        windSpeed: `${windSpeed} km/h`,
        precipitationProbability: `${precipitationProbability}%`,
      },
    };
  }

  // 3. Check for Information Level Conditions (Light Rain, Drizzle, Dense Fog, Moderate Wind)
  const isLightRain =
    weatherCode === 51 ||
    weatherCode === 53 ||
    weatherCode === 55 ||
    weatherCode === 61 ||
    weatherCode === 80 ||
    (precipitationProbability >= 40 && precipitationProbability < WEATHER_THRESHOLDS.VERY_HIGH_RAIN_PROBABILITY) ||
    /drizzle|light rain|passing shower/i.test(condition);
  const isFog = weatherCode === 45 || weatherCode === 48 || /fog|mist/i.test(condition);
  const isLightSnow = weatherCode === 71 || weatherCode === 77 || weatherCode === 85 || /light snow/i.test(condition);

  if (isLightRain || isFog || isLightSnow) {
    let infoTitle = `ℹ️ Weather Notice for ${locationName}${timeQualifier}`;
    let infoMessage = `Light rain is expected in ${locationName}${timeQualifier}. Consider carrying an umbrella or light rainwear for outdoor sightseeing.`;

    if (isFog) {
      infoMessage = `Morning fog or mist is expected in ${locationName}${timeQualifier}. Allow extra time for early mountain road transit.`;
    } else if (isLightSnow) {
      infoMessage = `Light snowfall is forecast in ${locationName}${timeQualifier}. Carry warm layers for comfortable exploration.`;
    }

    return {
      level: ALERT_LEVELS.INFORMATION,
      badge: 'Weather Information',
      title: infoTitle,
      message: infoMessage,
      recommendations: [
        'Carry a compact umbrella or light rain jacket.',
        'Wear comfortable non-slip walking shoes.',
      ],
      details: {
        condition: WMO_CODE_MAP[weatherCode]?.label || condition || 'Light precipitation',
        temperature: `${temperature}°C`,
        windSpeed: `${windSpeed} km/h`,
        precipitationProbability: `${precipitationProbability}%`,
      },
    };
  }

  // 4. Normal / Pleasant weather — No Alert Banner needed
  return null;
}

export default {
  WEATHER_THRESHOLDS,
  ALERT_LEVELS,
  WMO_CODE_MAP,
  evaluateWeatherAlert,
};
