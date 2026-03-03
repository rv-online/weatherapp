# Design Document: Weather App

## Overview

The weather application is a React-based web application that allows users to search for current weather conditions by city name. The system integrates with the OpenWeatherMap API to retrieve real-time weather data and presents it through a responsive user interface.

The application follows a component-based architecture with clear separation between:
- UI components for user interaction and data presentation
- API client layer for external service communication
- State management for application data flow

Key design decisions:
- **React with Hooks**: Modern functional components with useState and useEffect for state management
- **Fetch API**: Native browser API for HTTP requests (no external HTTP library needed)
- **CSS Framework**: Tailwind CSS for responsive design and rapid styling
- **Error Boundaries**: React error boundaries for graceful error handling

## Architecture

The application follows a layered architecture:

```mermaid
graph TD
    A[User Interface Layer] --> B[State Management Layer]
    B --> C[API Client Layer]
    C --> D[OpenWeatherMap API]
    
    A1[LocationInput Component] --> A
    A2[WeatherDisplay Component] --> A
    A3[LoadingIndicator Component] --> A
    A4[ErrorMessage Component] --> A
```

### Component Hierarchy

```
App (Root Component)
├── LocationInput
├── LoadingIndicator
├── WeatherDisplay
└── ErrorMessage
```

### Data Flow

1. User enters city name in LocationInput component
2. App component receives input and updates state
3. App component triggers API call via API client
4. Loading state is set to true
5. API client fetches data from OpenWeatherMap
6. Response is parsed and state is updated
7. WeatherDisplay renders the weather data
8. Loading state is set to false

## Components and Interfaces

### UI Components

#### App Component
The root component that manages application state and coordinates child components.

**State:**
```typescript
interface AppState {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  cityName: string;
}
```

**Methods:**
- `handleCitySearch(cityName: string): void` - Initiates weather data fetch
- `handleError(error: Error): void` - Processes and displays errors

#### LocationInput Component

**Props:**
```typescript
interface LocationInputProps {
  onSearch: (cityName: string) => void;
  disabled: boolean;
}
```

**Responsibilities:**
- Render text input field for city name
- Validate non-empty input
- Trigger search on form submission or button click
- Disable input during loading state

#### WeatherDisplay Component

**Props:**
```typescript
interface WeatherDisplayProps {
  weatherData: WeatherData | null;
}
```

**Responsibilities:**
- Display temperature, condition, humidity, wind speed
- Show weather icon based on condition code
- Render welcome message when no data is present
- Apply responsive styling for different screen sizes

#### LoadingIndicator Component

**Props:**
```typescript
interface LoadingIndicatorProps {
  isLoading: boolean;
}
```

**Responsibilities:**
- Show spinner or loading animation when isLoading is true
- Hide when isLoading is false

#### ErrorMessage Component

**Props:**
```typescript
interface ErrorMessageProps {
  error: string | null;
}
```

**Responsibilities:**
- Display error message when error is not null
- Style error messages appropriately
- Hide when error is null

### API Client Layer

#### WeatherAPIClient

**Interface:**
```typescript
interface WeatherAPIClient {
  getCurrentWeather(cityName: string): Promise<WeatherData>;
}
```

**Implementation:**
```typescript
class OpenWeatherMapClient implements WeatherAPIClient {
  private apiKey: string;
  private baseUrl: string = 'https://api.openweathermap.org/data/2.5/weather';
  
  constructor(apiKey: string);
  async getCurrentWeather(cityName: string): Promise<WeatherData>;
  private parseResponse(response: Response): Promise<WeatherData>;
  private handleAPIError(response: Response): Error;
}
```

**Error Handling:**
- 400: Invalid request (validation error)
- 401: Invalid API key
- 404: City not found
- 429: Rate limit exceeded
- Network errors: Connection failures

## Data Models

### WeatherData

The internal representation of weather information used throughout the application.

```typescript
interface WeatherData {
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
```

### OpenWeatherMap API Response

The raw response structure from the OpenWeatherMap API:

```typescript
interface OpenWeatherMapResponse {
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
```

### API Error Response

```typescript
interface APIError {
  cod: string | number;
  message: string;
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: API Request Formation

*For any* city name submitted by the user, the API client should construct a request that includes both the city name as a query parameter and a valid API key.

**Validates: Requirements 1.2, 3.2**

### Property 2: API Response Parsing

*For any* valid OpenWeatherMap API response, parsing the response should produce a WeatherData object that contains all required fields (cityName, temperature, condition, description, humidity, windSpeed, iconCode, timestamp).

**Validates: Requirements 3.3**

### Property 3: Weather Display Completeness

*For any* WeatherData object received, the rendered weather display should contain all required information: temperature, weather condition description, humidity percentage, wind speed, and weather icon.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5, 1.3**

### Property 4: Loading State Lifecycle

*For any* weather data request, the loading indicator should be visible (loading = true) when the request is initiated, and should be hidden (loading = false) when the request completes (either successfully or with an error).

**Validates: Requirements 4.1, 4.2**

### Property 5: Error Display

*For any* error condition (invalid city, API error, network failure), the application should display an appropriate error message to the user.

**Validates: Requirements 1.4, 6.4**

### Property 6: Network Error Handling

*For any* network failure during an API request, the API client should return an error status rather than throwing an unhandled exception.

**Validates: Requirements 3.4**

## Error Handling

The application implements comprehensive error handling at multiple layers:

### Input Validation Layer

**Empty City Name:**
- Validation occurs before API call
- Error message: "Please enter a city name"
- Input field remains focused for correction

**Whitespace-Only Input:**
- Trimmed before validation
- Treated as empty input
- Same error handling as empty input

### API Client Layer

**HTTP Status Codes:**
- 400 Bad Request → "Invalid request"
- 401 Unauthorized → "Invalid API key. Please check configuration."
- 404 Not Found → "City not found. Please check the spelling."
- 429 Too Many Requests → "Rate limit exceeded. Please try again later."
- 500+ Server Errors → "Weather service is temporarily unavailable."

**Network Errors:**
- Connection timeout → "Network error. Please check your connection."
- DNS resolution failure → "Network error. Please check your connection."
- Request abortion → "Request cancelled."

### Application Layer

**Error State Management:**
```typescript
interface ErrorState {
  message: string;
  type: 'validation' | 'api' | 'network';
  timestamp: number;
}
```

**Error Recovery:**
- Errors are clearable by user action (new search)
- Previous valid weather data remains visible during error state
- Loading state is always cleared when error occurs

**Error Boundaries:**
- React error boundary wraps the App component
- Catches rendering errors in child components
- Displays fallback UI with error message
- Provides "Reload" button for recovery

### User Feedback

All error messages should:
- Be displayed prominently in the UI
- Use clear, non-technical language
- Suggest corrective action when possible
- Be dismissible or auto-clear on next action
- Be styled distinctly from normal content (red color, icon)

## Testing Strategy

The weather app will use a dual testing approach combining unit tests and property-based tests for comprehensive coverage.

### Testing Framework Setup

**Unit Testing:**
- Framework: Jest + React Testing Library
- Focus: Component rendering, user interactions, specific examples

**Property-Based Testing:**
- Framework: fast-check (JavaScript property-based testing library)
- Configuration: Minimum 100 iterations per property test
- Focus: Universal properties across all inputs

### Unit Tests

Unit tests will cover specific examples, edge cases, and integration points:

**LocationInput Component:**
- Renders input field and submit button
- Calls onSearch with trimmed city name on submit
- Prevents submission of empty input
- Disables input when disabled prop is true
- Handles Enter key press for submission

**WeatherDisplay Component:**
- Shows welcome message when weatherData is null
- Renders all weather fields when data is present
- Displays correct weather icon based on iconCode
- Formats temperature with degree symbol
- Formats wind speed with units

**ErrorMessage Component:**
- Hides when error is null
- Displays error message when error is present
- Applies error styling (red color, icon)

**LoadingIndicator Component:**
- Shows spinner when isLoading is true
- Hides when isLoading is false

**App Component Integration:**
- Initial state has no weather data, no error, not loading
- Clicking search triggers API call
- Successful API response updates weather data
- API error updates error state
- Loading state transitions correctly

**API Client:**
- Constructs correct URL with city name and API key
- Handles 404 response with "City not found" error
- Handles 401 response with "Invalid API key" error
- Handles 429 response with rate limit error
- Handles network errors appropriately
- Parses successful response into WeatherData format

### Property-Based Tests

Each property test will run a minimum of 100 iterations with randomized inputs and will reference the corresponding design property.

**Property 1: API Request Formation**
```javascript
// Feature: weather-app, Property 1: For any city name submitted by the user, 
// the API client should construct a request that includes both the city name 
// as a query parameter and a valid API key.
```
- Generate: Random city name strings (alphanumeric, with spaces, special chars)
- Test: Verify request URL contains city name and API key parameters
- Assert: Both parameters are present and correctly encoded

**Property 2: API Response Parsing**
```javascript
// Feature: weather-app, Property 2: For any valid OpenWeatherMap API response, 
// parsing the response should produce a WeatherData object that contains all 
// required fields.
```
- Generate: Random valid OpenWeatherMap API response structures
- Test: Parse response into WeatherData
- Assert: All required fields exist and have correct types

**Property 3: Weather Display Completeness**
```javascript
// Feature: weather-app, Property 3: For any WeatherData object received, 
// the rendered weather display should contain all required information.
```
- Generate: Random WeatherData objects with varying values
- Test: Render WeatherDisplay component
- Assert: Output contains temperature, condition, humidity, wind speed, and icon

**Property 4: Loading State Lifecycle**
```javascript
// Feature: weather-app, Property 4: For any weather data request, 
// the loading indicator should follow proper lifecycle.
```
- Generate: Random city names triggering requests
- Test: Monitor loading state before, during, and after request
- Assert: loading=true during request, loading=false after completion

**Property 5: Error Display**
```javascript
// Feature: weather-app, Property 5: For any error condition, 
// the application should display an appropriate error message.
```
- Generate: Random error conditions (API errors, network errors, validation errors)
- Test: Trigger error condition
- Assert: Error message is displayed and non-empty

**Property 6: Network Error Handling**
```javascript
// Feature: weather-app, Property 6: For any network failure during an API request, 
// the API client should return an error status.
```
- Generate: Random network failure scenarios (timeout, connection refused, DNS failure)
- Test: Attempt API call with mocked network failure
- Assert: Returns error status without throwing unhandled exception

### Test Coverage Goals

- Unit test coverage: >80% for all components and API client
- Property test coverage: All 6 correctness properties implemented
- Integration test coverage: Complete user flows (search → display, search → error)
- Edge case coverage: Empty input, special characters, rate limiting, network failures

### Mocking Strategy

**API Mocking:**
- Use MSW (Mock Service Worker) for API mocking in tests
- Mock successful responses with varied weather data
- Mock error responses (404, 401, 429, 500)
- Mock network failures and timeouts

**Environment Variables:**
- Mock API key in test environment
- Use test-specific configuration

### Continuous Integration

- Run all tests on every commit
- Fail build if any test fails
- Generate coverage reports
- Property tests run with 100 iterations in CI
- Consider running extended property tests (1000+ iterations) nightly

