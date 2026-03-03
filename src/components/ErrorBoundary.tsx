import { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary component catches rendering errors in the component tree
 * Implements React error boundary pattern using class component
 * Validates: Requirements 6.4
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  /**
   * Lifecycle method that catches errors in child components
   * @param error - The error that was thrown
   */
  componentDidCatch(error: Error): void {
    this.setState({
      hasError: true,
      error: error,
    });
  }

  /**
   * Handles reload button click to recover from error
   */
  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // Fallback UI when an error is caught
      return (
        <div className="min-h-screen bg-gradient-to-br from-md-error-50 via-md-background to-md-error-100 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl">
            <div className="bg-md-surface rounded-2xl shadow-md-4 p-6 md:p-8">
              <div className="text-center">
                <span className="material-icons text-8xl text-md-error-600 mb-4 block">error_outline</span>
                <h1 className="text-headline-large font-medium text-md-primary-900 mb-4">
                  Oops! Something went wrong
                </h1>
                <p className="text-body-large text-md-primary-700 mb-6">
                  {this.state.error?.message || 'An unexpected error occurred'}
                </p>
                <button
                  onClick={this.handleReload}
                  className="bg-md-error-600 hover:bg-md-error-700 text-md-surface font-medium py-3 px-6 rounded-xl transition-all duration-md-short4 shadow-md-2 hover:shadow-md-3 active:scale-95 inline-flex items-center gap-2"
                >
                  <span className="material-icons">refresh</span>
                  Reload
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
