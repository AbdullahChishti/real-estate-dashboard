import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

export function ErrorBoundary({ children, fallback }: Props) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = (error: ErrorEvent) => {
      setHasError(true);
      console.error('ErrorBoundary caught an error:', error.error);
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      setHasError(true);
      console.error('ErrorBoundary caught an unhandled promise rejection:', event.reason);
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  if (hasError) {
    return (
      fallback || (
        <div className="error-boundary">
          <div className="error-state">
            <h2>Something went wrong</h2>
            <p>We encountered an unexpected error. Please refresh the page.</p>
            <button
              onClick={() => window.location.reload()}
              className="error-retry-button"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )
    );
  }

  return <>{children}</>;
}
