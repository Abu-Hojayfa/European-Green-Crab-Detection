import { Link2 } from "lucide-react";

export default function VideoUrlForm({ value, onChange }) {
  return (
    <div className="border border-ink bg-sheet p-4">
      <label
        htmlFor="video-url"
        className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink"
      >
        <span className="h-1.5 w-1.5 bg-accent"></span>
        Target video URL
      </label>
      <div className="relative">
        <Link2
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
          aria-hidden="true"
        />
        <input
          id="video-url"
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          className="w-full border border-rule bg-paper py-3 pl-10 pr-4 font-mono text-[13px] text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed text-faint">
        Requires a direct link to an MP4, MOV, WEBM, or M4V file.{" "}
        <span className="font-semibold text-ink">YouTube/Vimeo pages are not supported.</span>
      </p>
    </div>
  );
}
