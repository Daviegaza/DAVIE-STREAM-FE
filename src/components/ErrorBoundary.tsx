import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="min-h-screen bg-netflix-black flex items-center justify-center">
            <div className="text-center glass p-12 rounded-xl max-w-md">
              <h1 className="text-4xl font-bold text-netflix-red mb-4">Oops!</h1>
              <p className="text-white/70 mb-6">Something went wrong. Please try again.</p>
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.href = '/';
                }}
                className="btn-netflix-danger"
              >
                Go Home
              </button>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
