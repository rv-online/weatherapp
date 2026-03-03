import { WeatherData } from '../types';

interface WeatherDisplayProps {
  weatherData: WeatherData | null;
}

export default function WeatherDisplay({ weatherData }: WeatherDisplayProps) {
  // Show welcome message when no weather data is present
  if (!weatherData) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-8 p-8 text-center animate-in fade-in zoom-in duration-md-medium4">
        <div className="text-gray-600">
          <span className="material-icons text-6xl text-md-secondary mb-4 block animate-bounce">cloud</span>
          <h2 className="text-headline-medium font-normal mb-2 text-md-primary-700 animate-in slide-in-from-top-4 duration-md-medium3">Welcome to Weather App</h2>
          <p className="text-body-large text-md-primary-400 font-normal animate-in slide-in-from-bottom-4 duration-md-medium3 delay-100">Enter a city name above to get started</p>
        </div>
      </div>
    );
  }

  // Get weather icon URL from OpenWeatherMap
  const iconUrl = `https://openweathermap.org/img/wn/${weatherData.iconCode}@2x.png`;

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-md-medium4">
      <div className="bg-gradient-to-br from-md-secondary-50 via-md-surface to-md-primary-50 rounded-2xl shadow-md-4 p-6 md:p-8 transition-all duration-md-medium3 hover:shadow-md-5">
        {/* City name and weather icon */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 animate-in fade-in slide-in-from-left-4 duration-md-medium2">
          <h2 className="text-headline-medium md:text-headline-large font-normal text-md-primary-800 mb-4 sm:mb-0 flex items-center gap-2">
            <span className="material-icons text-md-secondary-600 animate-in zoom-in duration-md-medium2">location_on</span>
            {weatherData.cityName}
          </h2>
          <img
            src={iconUrl}
            alt={weatherData.description}
            className="w-20 h-20 md:w-24 md:h-24 drop-shadow-lg transition-transform duration-md-medium2 hover:scale-110 animate-in zoom-in duration-md-medium3"
          />
        </div>

        {/* Temperature display */}
        <div className="text-center mb-6 bg-md-surface/80 rounded-xl p-6 backdrop-blur-sm shadow-md-2 transition-all duration-md-medium2 hover:shadow-md-3 animate-in fade-in zoom-in duration-md-medium3 delay-100">
          <div className="text-display-medium md:text-display-large font-light text-md-primary-900 mb-2 tracking-tight">
            {Math.round(weatherData.temperature)}°C
          </div>
          <div className="text-title-large md:text-headline-small font-normal text-md-primary-700 capitalize mb-2">
            {weatherData.description}
          </div>
          <div className="text-body-large text-md-primary-600 font-normal flex items-center justify-center gap-1">
            <span className="material-icons text-base">thermostat</span>
            Feels like {Math.round(weatherData.feelsLike)}°C
          </div>
        </div>

        {/* Weather details grid */}
        <div className="grid grid-cols-2 gap-4 md:gap-6 mt-6">
          {/* Humidity */}
          <div className="flex flex-col items-center p-4 bg-md-surface rounded-xl shadow-md-2 transition-all duration-md-medium2 hover:shadow-md-4 hover:scale-105 cursor-pointer animate-in fade-in slide-in-from-left-4 duration-md-medium3 delay-200">
            <span className="material-icons text-4xl text-md-secondary-600 mb-2 transition-transform duration-md-medium2 hover:scale-110 hover:rotate-12">water_drop</span>
            <div className="text-label-large font-medium text-md-primary-600 mb-1">Humidity</div>
            <div className="text-headline-small font-normal text-md-primary-900">
              {weatherData.humidity}%
            </div>
          </div>

          {/* Wind Speed */}
          <div className="flex flex-col items-center p-4 bg-md-surface rounded-xl shadow-md-2 transition-all duration-md-medium2 hover:shadow-md-4 hover:scale-105 cursor-pointer animate-in fade-in slide-in-from-right-4 duration-md-medium3 delay-200">
            <span className="material-icons text-4xl text-md-secondary-600 mb-2 transition-transform duration-md-medium2 hover:scale-110 hover:rotate-12">air</span>
            <div className="text-label-large font-medium text-md-primary-600 mb-1">Wind Speed</div>
            <div className="text-headline-small font-normal text-md-primary-900">
              {weatherData.windSpeed.toFixed(1)} m/s
            </div>
          </div>
        </div>

        {/* Condition badge */}
        <div className="mt-6 text-center animate-in fade-in zoom-in duration-md-medium3 delay-300">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-md-primary-600 text-md-surface rounded-full text-label-large font-medium shadow-md-3 transition-all duration-md-medium2 hover:shadow-md-4 hover:scale-105">
            <span className="material-icons text-sm animate-pulse">wb_sunny</span>
            {weatherData.condition}
          </span>
        </div>
      </div>
    </div>
  );
}
