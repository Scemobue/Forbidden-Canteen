import React from "react";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  onResetHome?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error("UI ErrorBoundary:", error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-lg mx-auto my-12 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-paper)] p-6 sm:p-8 text-center space-y-4 shadow-[var(--paper-shadow)]">
          <div className="w-12 h-12 rounded-full border border-[var(--accent-vermilion)]/50 bg-[var(--accent-vermilion-soft)] text-[var(--accent-vermilion)] flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-editorial text-xl font-bold text-[var(--ink-primary)]">
              Si è verificato un imprevisto
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
              La sezione ha riscontrato un errore temporaneo. I tuoi progressi salvati sono al sicuro.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-b from-[#dfb85d] to-[#b58b32] text-[#14110a] text-xs font-bold cursor-pointer hover:brightness-105"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Riprova</span>
            </button>
            {this.props.onResetHome && (
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false });
                  this.props.onResetHome?.();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-ink-well)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer hover:border-[var(--accent-ochre)]"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Torna alla Home</span>
              </button>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
