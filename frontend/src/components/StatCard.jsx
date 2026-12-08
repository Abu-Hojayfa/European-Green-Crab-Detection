export default function StatCard({ label, value, accent = "data" }) {
  const accentStyles = {
    data:    "text-ink",
    accent:  "text-accent",
    danger:  "text-alert",
  };

  return (
    <div className="border border-ink bg-sheet px-4 py-3">
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-faint">
        {label}
      </p>
      <p className={`mt-1 text-2xl font-extrabold tracking-tight ${accentStyles[accent] || accentStyles.data}`}>
        {value}
      </p>
    </div>
  );
}
