import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Erro inesperado ao carregar o aplicativo.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#1A1512] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E6DDD0] rounded-2xl p-6 sm:p-8 space-y-4 text-center shadow-sm">
            <h1 className="font-display text-2xl font-bold text-[#1A1512]">
              Não foi possível carregar o cardápio
            </h1>
            <p className="text-sm text-[#675B52]">
              Verifique sua conexão com a internet e tente recarregar a página.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C43121] hover:bg-[#A52517] text-white text-sm font-semibold transition-colors"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
