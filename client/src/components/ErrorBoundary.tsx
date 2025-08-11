import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="min-h-screen flex items-center justify-center bg-neural-black text-white">
          <div className="text-center p-8">
            <h2 className="text-2xl font-space font-bold text-electric-cyan mb-4">
              Ups! Coś poszło nie tak
            </h2>
            <p className="text-silver-gray mb-6">
              Wystąpił błąd podczas ładowania aplikacji.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-neural px-6 py-3 rounded-xl text-white font-semibold"
            >
              Odśwież stronę
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;