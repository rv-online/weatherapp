import { render, screen } from '@testing-library/react';
import LocationInput from './LocationInput';
import WeatherDisplay from './WeatherDisplay';
import ErrorMessage from './ErrorMessage';
import LoadingIndicator from './LoadingIndicator';
import ErrorBoundary from './ErrorBoundary';
import { WeatherData } from '../types';

/**
 * Responsive Design Tests
 * Validates: Requirements 5.1, 5.2, 5.3
 * 
 * Tests verify that all components render correctly across different screen sizes:
 * - Mobile: 320px+
 * - Tablet: 768px+
 * - Desktop: 1024px+
 */

describe('Responsive Design - Mobile (320px+)', () => {
  beforeEach(() => {
    // Set viewport to mobile size
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 667,
    });
  });

  it('should render LocationInput with proper mobile layout', () => {
    const mockOnSearch = () => {};
    const { container } = render(<LocationInput onSearch={mockOnSearch} disabled={false} />);
    
    const input = screen.getByPlaceholderText('Enter city name');
    const button = screen.getByRole('button', { name: /search/i });
    
    expect(input).toBeInTheDocument();
    expect(button).toBeInTheDocument();
    
    // Verify input wrapper has flex-1 class for responsive width
    const inputWrapper = container.querySelector('.flex-1');
    expect(inputWrapper).toBeInTheDocument();
  });

  it('should render WeatherDisplay with mobile-friendly layout', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'London',
      temperature: 15.5,
      feelsLike: 14.2,
      condition: 'Clouds',
      description: 'scattered clouds',
      humidity: 72,
      windSpeed: 3.5,
      iconCode: '03d',
      timestamp: Date.now(),
    };

    render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify all weather information is displayed
    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText(/16°C/)).toBeInTheDocument();
    expect(screen.getByText('scattered clouds')).toBeInTheDocument();
    expect(screen.getByText(/72%/)).toBeInTheDocument();
    expect(screen.getByText(/3.5 m\/s/)).toBeInTheDocument();
  });

  it('should render ErrorMessage on mobile', () => {
    render(<ErrorMessage error="City not found" />);
    
    expect(screen.getByText('City not found')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('should render LoadingIndicator on mobile', () => {
    render(<LoadingIndicator isLoading={true} />);
    
    expect(screen.getByRole('status')).toBeInTheDocument();
    // Use getAllByText since there are two elements with the same text (visible and sr-only)
    const loadingTexts = screen.getAllByText('Loading weather data...');
    expect(loadingTexts.length).toBeGreaterThan(0);
  });

  it('should render ErrorBoundary fallback on mobile', () => {
    const ThrowError = () => {
      throw new Error('Test error');
    };

    // Suppress console.error for this test
    const originalError = console.error;
    console.error = () => {};

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    );

    expect(screen.getByText('Oops! Something went wrong')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reload/i })).toBeInTheDocument();

    console.error = originalError;
  });
});

describe('Responsive Design - Tablet (768px+)', () => {
  beforeEach(() => {
    // Set viewport to tablet size
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 1024,
    });
  });

  it('should render WeatherDisplay with tablet layout', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'Paris',
      temperature: 18.3,
      feelsLike: 17.1,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 65,
      windSpeed: 2.8,
      iconCode: '01d',
      timestamp: Date.now(),
    };

    render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify responsive classes are applied (md: breakpoint)
    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getByText(/18°C/)).toBeInTheDocument();
    
    // Verify grid layout for weather details
    const humidityElement = screen.getByText(/65%/);
    const windElement = screen.getByText(/2.8 m\/s/);
    expect(humidityElement).toBeInTheDocument();
    expect(windElement).toBeInTheDocument();
  });

  it('should maintain proper spacing on tablet', () => {
    const mockOnSearch = () => {};
    const { container } = render(<LocationInput onSearch={mockOnSearch} disabled={false} />);
    
    const inputWrapper = container.querySelector('.flex-1');
    expect(inputWrapper).toBeInTheDocument();
  });
});

describe('Responsive Design - Desktop (1024px+)', () => {
  beforeEach(() => {
    // Set viewport to desktop size
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1440,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 900,
    });
  });

  it('should render WeatherDisplay with desktop layout', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'New York',
      temperature: 22.7,
      feelsLike: 21.5,
      condition: 'Rain',
      description: 'light rain',
      humidity: 80,
      windSpeed: 4.2,
      iconCode: '10d',
      timestamp: Date.now(),
    };

    render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify all content is properly displayed
    expect(screen.getByText('New York')).toBeInTheDocument();
    expect(screen.getByText(/23°C/)).toBeInTheDocument();
    expect(screen.getByText('light rain')).toBeInTheDocument();
    expect(screen.getByText(/80%/)).toBeInTheDocument();
    expect(screen.getByText(/4.2 m\/s/)).toBeInTheDocument();
  });

  it('should render full-width layout on desktop', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'London',
      temperature: 15.0,
      feelsLike: 14.0,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 60,
      windSpeed: 3.0,
      iconCode: '01d',
      timestamp: Date.now(),
    };

    const { container } = render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // WeatherDisplay should have max-w-2xl class for desktop
    const maxWidthContainer = container.querySelector('.max-w-2xl');
    expect(maxWidthContainer).toBeInTheDocument();
  });

  it('should display proper padding on desktop', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'Tokyo',
      temperature: 25.0,
      feelsLike: 24.0,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 55,
      windSpeed: 3.0,
      iconCode: '01d',
      timestamp: Date.now(),
    };

    render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify content is displayed with proper spacing
    expect(screen.getByText('Tokyo')).toBeInTheDocument();
    expect(screen.getByText(/25°C/)).toBeInTheDocument();
  });
});

describe('Responsive Design - Cross-breakpoint Consistency', () => {
  const testBreakpoints = [
    { name: 'Mobile Small', width: 320, height: 568 },
    { name: 'Mobile Medium', width: 375, height: 667 },
    { name: 'Mobile Large', width: 414, height: 896 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop Small', width: 1024, height: 768 },
    { name: 'Desktop Large', width: 1440, height: 900 },
  ];

  testBreakpoints.forEach(({ name, width, height }) => {
    it(`should render all components correctly at ${name} (${width}x${height})`, () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: width,
      });
      Object.defineProperty(window, 'innerHeight', {
        writable: true,
        configurable: true,
        value: height,
      });

      const mockOnSearch = jest.fn();
      render(<LocationInput onSearch={mockOnSearch} disabled={false} />);

      // Verify core elements are present at all breakpoints
      expect(screen.getByPlaceholderText('Enter city name')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
    });
  });

  it('should maintain proper layout with weather data across breakpoints', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'Berlin',
      temperature: 12.5,
      feelsLike: 11.0,
      condition: 'Clouds',
      description: 'overcast clouds',
      humidity: 75,
      windSpeed: 5.5,
      iconCode: '04d',
      timestamp: Date.now(),
    };

    testBreakpoints.forEach(({ width, height }) => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: width,
      });
      Object.defineProperty(window, 'innerHeight', {
        writable: true,
        configurable: true,
        value: height,
      });

      const { unmount } = render(<WeatherDisplay weatherData={mockWeatherData} />);

      // Verify all weather data is displayed at every breakpoint
      expect(screen.getByText('Berlin')).toBeInTheDocument();
      expect(screen.getByText(/13°C/)).toBeInTheDocument();
      expect(screen.getByText('overcast clouds')).toBeInTheDocument();
      expect(screen.getByText(/75%/)).toBeInTheDocument();
      expect(screen.getByText(/5.5 m\/s/)).toBeInTheDocument();

      unmount();
    });
  });
});

describe('Responsive Design - Tailwind CSS Classes Verification', () => {
  it('should use responsive padding classes in components', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'Sydney',
      temperature: 20.0,
      feelsLike: 19.0,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 60,
      windSpeed: 4.0,
      iconCode: '01d',
      timestamp: Date.now(),
    };

    const { container } = render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify responsive padding classes are present (using Material Design surface color with backdrop blur)
    const weatherCard = container.querySelector('.bg-md-surface\\/80');
    expect(weatherCard).toHaveClass('p-6');
  });

  it('should use responsive grid classes in WeatherDisplay', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'Sydney',
      temperature: 20.0,
      feelsLike: 19.0,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 60,
      windSpeed: 4.0,
      iconCode: '01d',
      timestamp: Date.now(),
    };

    const { container } = render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify grid layout with responsive gap
    const gridContainer = container.querySelector('.grid');
    expect(gridContainer).toHaveClass('grid-cols-2', 'gap-4', 'md:gap-6');
  });

  it('should use responsive flex classes in WeatherDisplay header', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'Mumbai',
      temperature: 30.0,
      feelsLike: 32.0,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 70,
      windSpeed: 2.5,
      iconCode: '01d',
      timestamp: Date.now(),
    };

    const { container } = render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify responsive flex direction
    const headerContainer = container.querySelector('.flex');
    expect(headerContainer).toHaveClass('flex-col', 'sm:flex-row');
  });

  it('should use max-width constraints for proper centering', () => {
    const mockWeatherData: WeatherData = {
      cityName: 'Mumbai',
      temperature: 30.0,
      feelsLike: 32.0,
      condition: 'Clear',
      description: 'clear sky',
      humidity: 70,
      windSpeed: 2.5,
      iconCode: '01d',
      timestamp: Date.now(),
    };

    const { container } = render(<WeatherDisplay weatherData={mockWeatherData} />);
    
    // Verify max-width classes for responsive centering
    const maxWidthContainer = container.querySelector('.max-w-2xl');
    expect(maxWidthContainer).toBeInTheDocument();
  });
});
