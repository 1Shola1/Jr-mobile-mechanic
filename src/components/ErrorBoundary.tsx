import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BUSINESS } from '../data/business';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F5F6] text-[#111315] flex items-center justify-center px-6 py-20">
          <div className="max-w-lg w-full bg-white border border-[#DFE3E7] p-8 rounded-2xl space-y-5">
            <h1 className="text-2xl font-bold tracking-tight">
              Something interrupted this page.
            </h1>
            <p className="text-sm text-[#525860] leading-relaxed">
              You can reload the page or call {BUSINESS.name} directly at{' '}
              <a href={BUSINESS.phoneHref} className="text-[#111315] font-semibold underline underline-offset-4">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#111315] hover:bg-[#23272C] text-white font-semibold text-sm rounded-full transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
