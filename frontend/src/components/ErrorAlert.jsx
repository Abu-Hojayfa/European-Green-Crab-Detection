import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorAlert({ message, onRetry }) {
  return (
    <div
      className="flex items-start gap-4 border border-ink bg-hover p-4"
      role="alert"
      aria-live="assertive"
    >
      <AlertTriangle
        className="mt-0.5 h-5 w-5 shrink-0 text-ink"
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[13.5px] font-medium leading-relaxed text-ink">{message}</p>
        <button
          onClick={onRetry}
          className="mt-3 inline-flex items-center gap-2 border border-ink px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          System retry
        </button>
      </div>
    </div>
  );
}
