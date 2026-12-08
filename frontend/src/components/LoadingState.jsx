import { Activity } from "lucide-react";

export default function LoadingState({ message, detail }) {
  return (
    <div
      className="border border-ink bg-sheet p-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-4">
        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <Activity
            className="h-5 w-5 animate-pulse-subtle text-accent"
            aria-hidden="true"
          />
        </div>
        <div className="w-full">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
            {message}
          </p>
          {detail && (
            <p className="mt-1 text-[12px] text-faint">
              {detail}
            </p>
          )}
          <div className="relative mt-4 h-0.5 w-full overflow-hidden bg-rule">
            <div className="animate-indeterminate-progress absolute left-0 top-0 h-full w-1/3 bg-accent"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
