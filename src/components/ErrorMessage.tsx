interface ErrorMessageProps {
  error: string | null;
}

export default function ErrorMessage({ error }: ErrorMessageProps) {
  if (!error) {
    return null;
  }

  return (
    <div className="bg-md-error-50 border-l-4 border-md-error-600 text-md-error-800 px-4 py-3 rounded-lg flex items-start gap-3 max-w-md mx-auto shadow-md-2 animate-in fade-in slide-in-from-top-4 duration-md-medium3 transition-all hover:shadow-md-3" role="alert">
      <span className="material-icons flex-shrink-0 mt-0.5 text-md-error-600 animate-pulse">error_outline</span>
      <span className="text-body-medium font-medium">{error}</span>
    </div>
  );
}
