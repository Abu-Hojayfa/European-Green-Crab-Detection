import StatCard from "./StatCard.jsx";

export default function VideoResult({ result, videoSrc }) {
  return (
    <section className="space-y-4" aria-label="Video processing results">
      <div className="relative overflow-hidden border border-ink bg-plate">
        <video controls className="relative z-20 aspect-video w-full" src={videoSrc}>
          <track kind="captions" />
        </video>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard
          label="Unique crabs tracked"
          value={result.uniqueCrabCount ?? 0}
          accent="accent"
        />
        <StatCard
          label="Frames processed"
          value={(result.processedFrames ?? 0).toLocaleString()}
          accent="data"
        />
      </div>

      <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-faint">
        Backend tracking workflow completed
      </p>
    </section>
  );
}
