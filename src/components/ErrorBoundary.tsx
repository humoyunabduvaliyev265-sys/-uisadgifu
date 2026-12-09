import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('HUMOYUN SHOP error boundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f3f6fc] dark:bg-[#05070e] p-6 text-slate-900 dark:text-slate-100">
          <div className="glass-surface max-w-md rounded-2xl p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Kutilmagan xatolik yuz berdi
            </h1>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Sahifani yangilab ko‘ring yoki Telegram orqali bog‘laning (@humoyun_me1).
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
            >
              Sahifani yangilash
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
