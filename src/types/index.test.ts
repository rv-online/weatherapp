import { WeatherData, OpenWeatherMapResponse, APIError } from './index';

describe('Type Definitions', () => {
  describe('WeatherData', () => {
    it('should accept valid WeatherData object', () => {
      const weatherData: WeatherData = {
        cityName: 'London',
        temperature: 15.5,
        feelsLike: 14.2,
        condition: 'Clouds',
        description: 'scattered clouds',
        humidity: 72,
        windSpeed: 3.5,
        iconCode: '03d',
        timestamp: 1234567890,
      };

      expect(weatherData.cityName).toBe('London');
      expect(weatherData.temperature).toBe(15.5);
      expect(weatherData.humidity).toBe(72);
    });
  });

  describe('OpenWeatherMapResponse', () => {
    it('should accept valid OpenWeatherMap API response structure', () => {
      const response: OpenWeatherMapResponse = {
        coord: { lon: -0.1257, lat: 51.5085 },
        weather: [
          {
            id: 803,
            main: 'Clouds',
            description: 'scattered clouds',
            icon: '03d',
          },
        ],
        main: {
          temp: 15.5,
          feels_like: 14.2,
          humidity: 72,
          pressure: 1013,
        },
        wind: {
          speed: 3.5,
        },
        name: 'London',
        dt: 1234567890,
      };

      expect(response.name).toBe('London');
      expect(response.main.temp).toBe(15.5);
      expect(response.weather[0].main).toBe('Clouds');
    });
  });

  describe('APIError', () => {
    it('should accept valid API error structure', () => {
      const error: APIError = {
        cod: '404',
        message: 'city not found',
      };

      expect(error.cod).toBe('404');
      expect(error.message).toBe('city not found');
    });

    it('should accept numeric cod value', () => {
      const error: APIError = {
        cod: 404,
        message: 'city not found',
      };

      expect(error.cod).toBe(404);
    });
  });
});
