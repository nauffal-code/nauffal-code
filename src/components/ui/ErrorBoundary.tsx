import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onResetHome?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error.message, info.componentStack?.slice(0, 240));
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  private handleHome = () => {
    this.setState({ hasError: false });
    this.props.onResetHome?.();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center">
        <p className="font-heading text-sm font-semibold text-[#c53030]">Unexpected error</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2a2d3e]">
          Something went wrong
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#555b6e]">
          This section ran into an unexpected display issue. You can reload this view or return
          to the home page.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={this.handleRetry}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0a66c2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084e96]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <button
            type="button"
            onClick={this.handleHome}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#e4e6eb] bg-white px-5 py-2.5 text-sm font-semibold text-[#2a2d3e] transition-colors hover:border-[#2a2d3e]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </button>
        </div>
      </div>
    );
  }
}
