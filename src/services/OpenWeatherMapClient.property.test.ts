import * as fc from 'fast-check';
import { OpenWeatherMapClient } from './OpenWeatherMapClient';

/**
 * Property-based tests for OpenWeatherMapClient
 * These tests verify universal properties across randomized inputs
 */

describe('OpenWeatherMapClient - Property Tests', () => {
  describe('Property 1: API Request Formation', () => {
    /**
     * Feature: weather-app, Property 1: For any city name submitted by the user,
     * the API client should construct a request that includes both the city name
     * as a query parameter and a valid API key.
     * 
     * **Validates: Requirements 1.2, 3.2**
     */
    it('should construct request URL with city name and API key parameters for any city name', async () => {
      // Mock fetch to capture the request URL
      const capturedUrls: string[] = [];
      global.fetch = jest.fn((url: string | URL | Request) => {
        const urlString = typeof url === 'string' ? url : url.toString();
        capturedUrls.push(urlString);
        
        // Return a mock successful response
        return Promise.resolve({
          ok: true,
          json: async () => ({
            coord: { lon: 0, lat: 0 },
            weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
            main: { temp: 20, feels_like: 19, humidity: 50, pressure: 1013 },
            wind: { speed: 5 },
            name: 'TestCity',
            dt: Date.now() / 1000,
          }),
        } as Response);
      });

      const testApiKey = 'test-api-key-12345';
      const client = new OpenWeatherMapClient(testApiKey);

      // Property: For any city name, the request URL should contain both city name and API key
      await fc.assert(
        fc.asyncProperty(
          // Generate various city name patterns
          fc.oneof(
            fc.string({ minLength: 1, maxLength: 50 }), // Random strings
            fc.stringOf(fc.char(), { minLength: 1, maxLength: 30 }), // Alphanumeric
            fc.constantFrom('New York', 'São Paulo', 'München', 'Tokyo', 'Москва'), // Real cities with special chars
            fc.string({ minLength: 1, maxLength: 20 }).map(s => s + ' City'), // Cities with spaces
          ),
          async (cityName) => {
            // Skip empty or whitespace-only strings
            if (!cityName || cityName.trim().length === 0) {
              return true;
            }

            capturedUrls.length = 0; // Clear previous URLs
            
            try {
              await client.getCurrentWeather(cityName);
              
              // Verify we made exactly one request
              expect(capturedUrls.length).toBe(1);
              
              const requestUrl = capturedUrls[0];
              const url = new URL(requestUrl);
              
              // Property assertion 1: URL must contain city name parameter (q)
              const cityParam = url.searchParams.get('q');
              expect(cityParam).toBeTruthy();
              expect(cityParam).toBe(cityName);
              
              // Property assertion 2: URL must contain API key parameter (appid)
              const apiKeyParam = url.searchParams.get('appid');
              expect(apiKeyParam).toBeTruthy();
              expect(apiKeyParam).toBe(testApiKey);
              
              return true;
            } catch (error) {
              // If there's an error, the test should still verify the URL was formed correctly
              if (capturedUrls.length > 0) {
                const requestUrl = capturedUrls[0];
                const url = new URL(requestUrl);
                
                expect(url.searchParams.get('q')).toBe(cityName);
                expect(url.searchParams.get('appid')).toBe(testApiKey);
              }
              return true;
            }
          }
        ),
        { numRuns: 100 } // Run 100 iterations as specified in design
      );
    });
  });

  describe('Property 2: API Response Parsing', () => {
    /**
     * Feature: weather-app, Property 2: For any valid OpenWeatherMap API response,
     * parsing the response should produce a WeatherData object that contains all
     * required fields (cityName, temperature, condition, description, humidity,
     * windSpeed, iconCode, timestamp).
     * 
     * **Validates: Requirements 3.3**
     */
    it('should parse any valid OpenWeatherMap response into WeatherData with all required fields', async () => {
      const testApiKey = 'test-api-key-12345';
      const client = new OpenWeatherMapClient(testApiKey);

      // Property: For any valid OpenWeatherMap response, all WeatherData fields should be present
      await fc.assert(
        fc.asyncProperty(
          // Generate random valid OpenWeatherMap API responses
          fc.record({
            coord: fc.record({
              lon: fc.double({ min: -180, max: 180 }),
              lat: fc.double({ min: -90, max: 90 }),
            }),
            weather: fc.array(
              fc.record({
                id: fc.integer({ min: 200, max: 899 }),
                main: fc.constantFrom('Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm', 'Drizzle', 'Mist'),
                description: fc.string({ minLength: 1, maxLength: 50 }),
                icon: fc.stringOf(fc.constantFrom('0', '1', '2', '3', '4', '9', 'd', 'n'), { minLength: 3, maxLength: 3 }),
              }),
              { minLength: 1, maxLength: 5 }
            ),
            main: fc.record({
              temp: fc.double({ min: -50, max: 50 }),
              feels_like: fc.double({ min: -50, max: 50 }),
              humidity: fc.integer({ min: 0, max: 100 }),
              pressure: fc.integer({ min: 900, max: 1100 }),
            }),
            wind: fc.record({
              speed: fc.double({ min: 0, max: 100 }),
            }),
            name: fc.string({ minLength: 1, maxLength: 50 }),
            dt: fc.integer({ min: 1000000000, max: 2000000000 }),
          }),
          async (mockResponse) => {
            // Mock fetch to return our generated response
            global.fetch = jest.fn(() =>
              Promise.resolve({
                ok: true,
                json: async () => mockResponse,
              } as Response)
            );

            const weatherData = await client.getCurrentWeather('TestCity');

            // Property assertions: All required WeatherData fields must be present and have correct types
            expect(weatherData).toBeDefined();
            expect(weatherData.cityName).toBeDefined();
            expect(typeof weatherData.cityName).toBe('string');
            expect(weatherData.cityName).toBe(mockResponse.name);

            expect(weatherData.temperature).toBeDefined();
            expect(typeof weatherData.temperature).toBe('number');
            expect(weatherData.temperature).toBe(mockResponse.main.temp);

            expect(weatherData.feelsLike).toBeDefined();
            expect(typeof weatherData.feelsLike).toBe('number');
            expect(weatherData.feelsLike).toBe(mockResponse.main.feels_like);

            expect(weatherData.condition).toBeDefined();
            expect(typeof weatherData.condition).toBe('string');
            expect(weatherData.condition).toBe(mockResponse.weather[0].main);

            expect(weatherData.description).toBeDefined();
            expect(typeof weatherData.description).toBe('string');
            expect(weatherData.description).toBe(mockResponse.weather[0].description);

            expect(weatherData.humidity).toBeDefined();
            expect(typeof weatherData.humidity).toBe('number');
            expect(weatherData.humidity).toBe(mockResponse.main.humidity);

            expect(weatherData.windSpeed).toBeDefined();
            expect(typeof weatherData.windSpeed).toBe('number');
            expect(weatherData.windSpeed).toBe(mockResponse.wind.speed);

            expect(weatherData.iconCode).toBeDefined();
            expect(typeof weatherData.iconCode).toBe('string');
            expect(weatherData.iconCode).toBe(mockResponse.weather[0].icon);

            expect(weatherData.timestamp).toBeDefined();
            expect(typeof weatherData.timestamp).toBe('number');
            expect(weatherData.timestamp).toBe(mockResponse.dt);

            return true;
          }
        ),
        { numRuns: 100 } // Run 100 iterations as specified in design
      );
    });
  });
});
