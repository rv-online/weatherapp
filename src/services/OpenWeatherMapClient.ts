import { WeatherData, OpenWeatherMapResponse, APIError } from '../types';

/**
 * Client for interacting with the OpenWeatherMap API
 */
export class OpenWeatherMapClient {
  private apiKey: string;
  private baseUrl: string = 'https://api.openweathermap.org/data/2.5/weather';

  /**
   * Creates a new OpenWeatherMapClient instance
   * @param apiKey - The OpenWeatherMap API key
   */
  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Fetches current weather data for a given city
   * @param cityName - The name of the city to fetch weather for
   * @returns Promise resolving to WeatherData
   * @throws Error with descriptive message for various failure scenarios
   */
  async getCurrentWeather(cityName: string): Promise<WeatherData> {
    try {
      const url = `${this.baseUrl}?q=${encodeURIComponent(cityName)}&appid=${this.apiKey}&units=metric`;
      
      const response = await fetch(url);

      if (!response.ok) {
        throw await this.handleAPIError(response);
      }

      return await this.parseResponse(response);
    } catch (error) {
      // If it's already an Error we threw, re-throw it
      if (error instanceof Error) {
        throw error;
      }
      
      // Handle network errors (connection failures, timeouts, etc.)
      throw new Error('Network error. Please check your connection.');
    }
  }

  /**
   * Parses the OpenWeatherMap API response into WeatherData format
   * @param response - The fetch Response object
   * @returns Promise resolving to WeatherData
   */
  private async parseResponse(response: Response): Promise<WeatherData> {
    const data: OpenWeatherMapResponse = await response.json();

    return {
      cityName: data.name,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      iconCode: data.weather[0].icon,
      timestamp: data.dt,
    };
  }

  /**
   * Handles API error responses and returns appropriate Error objects
   * @param response - The fetch Response object with an error status
   * @returns Promise resolving to an Error with appropriate message
   */
  private async handleAPIError(response: Response): Promise<Error> {
    const status = response.status;

    // Try to parse error response
    let errorMessage = '';
    try {
      const errorData: APIError = await response.json();
      errorMessage = errorData.message || '';
    } catch {
      // If parsing fails, use default messages
    }

    switch (status) {
      case 400:
        return new Error('Invalid request');
      case 401:
        return new Error('Invalid API key. Please check configuration.');
      case 404:
        return new Error('City not found. Please check the spelling.');
      case 429:
        return new Error('Rate limit exceeded. Please try again later.');
      default:
        if (status >= 500) {
          return new Error('Weather service is temporarily unavailable.');
        }
        return new Error(errorMessage || `API error: ${status}`);
    }
  }
}
