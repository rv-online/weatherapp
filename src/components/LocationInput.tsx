import { useState, FormEvent } from 'react';

interface LocationInputProps {
  onSearch: (cityName: string) => void;
  disabled: boolean;
}

export default function LocationInput({ onSearch, disabled }: LocationInputProps) {
  const [cityName, setCityName] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const trimmedCity = cityName.trim();
    
    if (!trimmedCity) {
      setValidationError('Please enter a city name');
      return;
    }
    
    setValidationError('');
    onSearch(trimmedCity);
  };

  const handleInputChange = (value: string) => {
    setCityName(value);
    if (validationError) {
      setValidationError('');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={cityName}
              onChange={(e) => handleInputChange(e.target.value)}
              disabled={disabled}
              placeholder="Enter city name"
              className="w-full px-4 py-3 bg-md-surface-variant border-0 rounded-xl text-body-large text-md-primary-900 placeholder:text-md-primary-400 focus:outline-none focus:ring-2 focus:ring-md-primary-600 focus:shadow-md-3 focus:bg-md-surface disabled:bg-md-primary-100 disabled:cursor-not-allowed transition-all duration-md-medium2 shadow-md-1"
              aria-label="City name"
              aria-invalid={!!validationError}
              aria-describedby={validationError ? 'city-error' : undefined}
            />
          </div>
          <button
            type="submit"
            disabled={disabled}
            className="relative overflow-hidden px-6 py-3 bg-md-primary-600 text-md-surface font-medium rounded-xl hover:bg-md-primary-700 hover:shadow-md-4 focus:outline-none focus:ring-2 focus:ring-md-primary-400 focus:ring-offset-2 disabled:bg-md-primary-200 disabled:cursor-not-allowed transition-all duration-md-medium2 active:scale-95 shadow-md-3 before:absolute before:inset-0 before:bg-white before:opacity-0 hover:before:opacity-10 before:transition-opacity before:duration-md-short4"
          >
            <span className="material-icons align-middle relative z-10">search</span>
          </button>
        </div>
        {validationError && (
          <p id="city-error" className="text-md-error text-body-small px-1 flex items-center gap-1" role="alert">
            <span className="material-icons text-sm">error</span>
            {validationError}
          </p>
        )}
      </form>
    </div>
  );
}
