import { useState } from 'react';
import { WeatherData } from './types';
import { OpenWeatherMapClient } from './services/OpenWeatherMapClient';
import LocationInput from './components/LocationInput';
import LoadingIndicator from './components/LoadingIndicator';
import ErrorMessage from './components/ErrorMessage';
import WeatherDisplay from './components/WeatherDisplay';

/**
 * Application state interface
 * Defines the shape of the application's state for type safety and documentation
 */
export interface AppState {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  cityName: string;
}

function App() {
  // State management following AppState interface structure
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize API client with API key from environment variable
  // Use a fallback for testing environments
  const apiKey = typeof import.meta !== 'undefined' && import.meta.env 
    ? import.meta.env.VITE_OPENWEATHER_API_KEY || '' 
    : '';
  const apiClient = new OpenWeatherMapClient(apiKey);

  /**
   * Handles city search by triggering API call
   * @param city - The city name to search for
   */
  const handleCitySearch = async (city: string) => {
    // Clear previous error and weather data
    setError(null);
    setLoading(true);

    try {
      const data = await apiClient.getCurrentWeather(city);
      setWeatherData(data);
    } catch (err) {
      handleError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Processes and displays errors
   * @param err - The error object to process
   */
  const handleError = (err: Error) => {
    setError(err.message);
    setWeatherData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-md-primary-50 via-md-background to-md-secondary-50 flex items-center justify-center p-4 animate-in fade-in duration-md-long2">
      <div className="w-full max-w-4xl animate-in slide-in-from-bottom-8 duration-md-medium4">
        <div className="bg-md-surface rounded-2xl shadow-md-5 p-6 md:p-8 transition-all duration-md-medium3 hover:shadow-md-5">
          <h1 className="text-headline-large md:text-display-small font-normal text-md-primary-800 mb-6 text-center flex items-center justify-center gap-2 tracking-tight">
            <span className="material-icons text-4xl text-md-secondary-600 animate-pulse">wb_cloudy</span>
            Weather App
          </h1>
          
          {/* Location Input */}
          <LocationInput onSearch={handleCitySearch} disabled={loading} />
          
          {/* Loading Indicator */}
          <LoadingIndicator isLoading={loading} />
          
          {/* Error Message */}
          {error && <div className="mt-4"><ErrorMessage error={error} /></div>}
          
          {/* Weather Display */}
          {!loading && !error && <WeatherDisplay weatherData={weatherData} />}
        </div>
      </div>
    </div>
  );
}

export default App;
