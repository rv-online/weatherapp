/**
 * Core type definitions for the Weather App
 */

/**
 * Internal representation of weather information used throughout the application
 */
export interface WeatherData {
  cityName: string;
  temperature: number;        // in Celsius
  feelsLike: number;         // in Celsius
  condition: string;         // e.g., "Clear", "Clouds", "Rain"
  description: string;       // e.g., "clear sky", "light rain"
  humidity: number;          // percentage
  windSpeed: number;         // meters per second
  iconCode: string;          // OpenWeatherMap icon code
  timestamp: number;         // Unix timestamp
}

/**
 * Raw response structure from the OpenWeatherMap API
 */
export interface OpenWeatherMapResponse {
  coord: {
    lon: number;
    lat: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  name: string;
  dt: number;
}

/**
 * API error response structure
 */
export interface APIError {
  cod: string | number;
  message: string;
}
