import { useEffect, useRef, useState, useCallback } from "react";
import { CheckCircle2, SlidersHorizontal } from "lucide-react";
import StatCard from "./StatCard.jsx";

const IS_EUROPEAN = (cls) => {
  const normalized = (cls || "").toLowerCase();
  return (normalized.includes("european") || normalized.includes("green")) && normalized.includes("crab");
};

/* ─── canvas drawing ─────────────────────────────────────── */
function drawBoxes(canvas, imageSrc, predictions) {
  if (!canvas || !imageSrc) return;
  const img = new window.Image();
  img.onload = () => {
    canvas.width  = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    if (!predictions?.length) return;

    let europeanIndex = 0;
    predictions.forEach((p) => {
      if (!IS_EUROPEAN(p.class)) return;
      europeanIndex++;

      const x   = p.x - p.width  / 2;
      const y   = p.y - p.height / 2;
      const pct = Math.round((p.confidence || 0) * 100);

      // box — the site accent, the instrument's one colour
      ctx.strokeStyle = "#0B6B57";
      ctx.lineWidth   = Math.max(2, img.naturalWidth * 0.003);
      ctx.strokeRect(x, y, p.width, p.height);

      // box corners accents
      const cl = ctx.lineWidth * 3;
      ctx.lineWidth = ctx.lineWidth * 2;
      ctx.beginPath();
      ctx.moveTo(x - cl, y); ctx.lineTo(x, y); ctx.lineTo(x, y - cl);
      ctx.moveTo(x + p.width + cl, y); ctx.lineTo(x + p.width, y); ctx.lineTo(x + p.width, y - cl);
      ctx.moveTo(x - cl, y + p.height); ctx.lineTo(x, y + p.height); ctx.lineTo(x, y + p.height + cl);
      ctx.moveTo(x + p.width + cl, y + p.height); ctx.lineTo(x + p.width, y + p.height); ctx.lineTo(x + p.width, y + p.height + cl);
      ctx.stroke();

      // label background
      const fontSize = Math.max(12, img.naturalWidth * 0.016);
      const font  = `600 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`;
      ctx.font    = font;
      const label = `OBJ-${europeanIndex} [${pct}%]`;
      const tw    = ctx.measureText(label).width;
      const pad   = 6;
      const lh    = fontSize + 4;

      ctx.fillStyle = "rgba(250, 249, 246, 0.92)";
      ctx.beginPath();
      const lx = x;
      const ly = y - lh - pad;
      const lw = tw + pad * 2;
      const lhh = lh + pad;
      ctx.rect(lx, ly, lw, lhh);
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeRect(lx, ly, lw, lhh);

      // label text
      ctx.fillStyle = "#0B6B57";
      ctx.fillText(label, x + pad, y - pad - 1);
    });
  };
  img.src = imageSrc;
}

/* ─── component ──────────────────────────────────────────── */
export default function ImageResult({ result, originalSrc }) {
  const [threshold, setThreshold] = useState(0.5);

  const allPredictions      = result.predictions || [];
  const filtered            = allPredictions.filter(p => (p.confidence || 0) >= threshold);
  const europeanPredictions = filtered.filter(p => IS_EUROPEAN(p.class));
  const otherPredictions    = filtered.filter(p => !IS_EUROPEAN(p.class));

  const groupedOtherPredictions = otherPredictions.reduce((acc, p) => {
    const className = p.class.replace(/_/g, " ");
    acc[className] = (acc[className] || 0) + 1;
    return acc;
  }, {});

  const canvasRef = useRef(null);

  useEffect(() => {
    drawBoxes(canvasRef.current, originalSrc, filtered);
  }, [originalSrc, filtered]);

  // Update CSS custom property for range track fill
  const handleThreshold = useCallback((e) => {
    const val = parseFloat(e.target.value);
    setThreshold(val);
    e.target.style.setProperty("--range-progress", `${val * 100}%`);
  }, []);

  const sliderRef = useRef(null);
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.style.setProperty("--range-progress", `${threshold * 100}%`);
    }
  }, []);

  return (
    <section className="space-y-5" aria-label="Image detection results">

      {/* ── Confidence Slider ── */}
      <div className="flex flex-col gap-3 border border-ink bg-sheet px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
          <SlidersHorizontal className="h-4 w-4 text-accent" />
          Confidence limit:
          <span className="font-mono tabular-nums text-accent">
            {Math.round(threshold * 100)}%
          </span>
        </div>
        <input
          ref={sliderRef}
          type="range" min="0" max="1" step="0.01" value={threshold}
          onChange={handleThreshold}
          className="w-full sm:w-52"
          aria-label="Confidence threshold"
        />
      </div>

      {/* ── Side-by-side images ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-faint">
            Raw input
          </p>
          <div className="overflow-hidden border border-ink bg-plate">
            {originalSrc
              ? <img src={originalSrc} alt="Original uploaded image" className="w-full object-contain" />
              : <div className="flex h-32 items-center justify-center text-[12px] font-semibold uppercase tracking-[0.12em] text-faint">No preview</div>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-accent">
            Detected · {europeanPredictions.length} targets
          </p>
          <div className="relative overflow-hidden border border-ink bg-plate">
            {originalSrc
              ? <canvas ref={canvasRef} className="relative z-10 w-full object-contain" style={{ display: "block" }} />
              : <div className="flex h-32 items-center justify-center text-[12px] font-semibold uppercase tracking-[0.12em] text-faint">No image</div>}
          </div>
        </div>
      </div>

      {/* Screen-reader accessible detection summary */}
      <div className="sr-only" aria-live="polite">
        {europeanPredictions.length > 0
          ? `${europeanPredictions.length} European green crab${europeanPredictions.length > 1 ? "s" : ""} detected above ${Math.round(threshold * 100)}% confidence.`
          : `No European crabs detected above ${Math.round(threshold * 100)}% confidence.`}
        {Object.entries(groupedOtherPredictions).map(([cls, count]) =>
          `${count} ${cls} also detected.`
        ).join(" ")}
      </div>

      {/* ── Summary ── */}
      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard label="Targets found" value={europeanPredictions.length} accent="accent" />
        <StatCard
          label="Invasive status"
          value={europeanPredictions.length > 0 ? "Invasive" : "Clear"}
          accent={europeanPredictions.length > 0 ? "danger" : "accent"}
        />
      </div>

      {/* ── Detection log ── */}
      {filtered.length > 0 ? (
        <div className="border border-ink bg-sheet p-4 sm:p-5">
          <h3 className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-ink">
            Detection log{" "}
            <span className="font-mono text-[12.5px] font-medium tabular-nums">({filtered.length})</span>
          </h3>

          {/* European crabs — the instrument's own output, as a table */}
          {europeanPredictions.length > 0 && (
            <figure className="mt-4 min-w-0">
              <figcaption className="pb-2 text-[13px] font-semibold text-ink">
                Table 1. European green crab detections at or above the confidence threshold.
              </figcaption>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse border-y-2 border-ink text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink">
                      {["No.", "Class", "Confidence", "X", "Y", "W", "H"].map((h, j) => (
                        <th
                          key={h}
                          className={`px-3 py-2.5 pl-0 pr-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-faint last:pr-0 ${j >= 2 ? "text-right" : "text-left"}`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {europeanPredictions.map((p, i) => (
                      <tr key={i} className="border-b border-rule last:border-0">
                        <td className="py-2.5 pl-0 pr-3 font-mono text-[13.5px] tabular-nums text-ink">OBJ-{i + 1}</td>
                        <td className="py-2.5 pr-3 font-medium capitalize text-ink">{(p.class || "").replace(/_/g, " ")}</td>
                        <td className="py-2.5 pr-3 text-right font-mono text-[13.5px] tabular-nums text-ink">{Math.round((p.confidence || 0) * 100)}%</td>
                        <td className="py-2.5 pr-3 text-right font-mono text-[13.5px] tabular-nums text-ink">{Math.round(p.x || 0)}</td>
                        <td className="py-2.5 pr-3 text-right font-mono text-[13.5px] tabular-nums text-ink">{Math.round(p.y || 0)}</td>
                        <td className="py-2.5 pr-3 text-right font-mono text-[13.5px] tabular-nums text-ink">{Math.round(p.width || 0)}</td>
                        <td className="py-2.5 pr-0 text-right font-mono text-[13.5px] tabular-nums text-ink">{Math.round(p.height || 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[12.5px] text-faint">
                X, Y are box centres in image pixels; W, H are box width and height.
              </p>
            </figure>
          )}

          {/* Other detections, grouped as before */}
          {Object.keys(groupedOtherPredictions).length > 0 && (
            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                Other detections
              </p>
              <div className="mt-2 border-t border-rule">
                {Object.entries(groupedOtherPredictions).map(([className, count], i) => (
                  <div key={i} className="flex min-w-0 items-center justify-between gap-3 border-b border-rule py-2.5">
                    <span className="min-w-0 truncate text-[14px] capitalize text-inksoft">{className}</span>
                    <span className="font-mono text-[13.5px] tabular-nums text-ink">
                      x{count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-3 border border-ink bg-sheet px-4 py-3 text-[13px] font-medium text-ink">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
          No detections above {Math.round(threshold * 100)}% limit.
        </div>
      )}
    </section>
  );
}
