interface LoadingIndicatorProps {
  isLoading: boolean;
}

export default function LoadingIndicator({ isLoading }: LoadingIndicatorProps) {
  if (!isLoading) {
    return null;
  }

  return (
    <div className="flex flex-col justify-center items-center py-8 animate-in fade-in duration-md-medium2" role="status" aria-live="polite">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-md-primary-200 rounded-full shadow-md-1 animate-pulse"></div>
        <div className="w-16 h-16 border-4 border-md-primary-600 rounded-full border-t-transparent animate-spin absolute top-0 left-0 shadow-md-2" style={{ animationDuration: '1s' }}></div>
      </div>
      <p className="mt-4 text-body-medium text-md-primary-700 font-medium animate-pulse">Loading weather data...</p>
      <span className="sr-only">Loading weather data...</span>
    </div>
  );
}
