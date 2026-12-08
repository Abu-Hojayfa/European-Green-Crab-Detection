import { Film, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";

const accepted = "video/mp4,video/quicktime,video/webm,video/x-m4v";

export default function LocalVideoUploader({ file, previewUrl, onFile }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  return (
    <div>
      <input
        ref={inputRef}
        className="sr-only"
        type="file"
        accept={accepted}
        aria-label="Choose a video file"
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
      />
      {file ? (
        <div className="space-y-3">
          <div className="relative overflow-hidden border border-ink bg-plate">
            <video
              src={previewUrl}
              controls
              className="aspect-video max-h-[360px] w-full"
            >
              <track kind="captions" />
            </video>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex max-w-full items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-inksoft transition-colors hover:text-accent"
          >
            <UploadCloud className="h-4 w-4 shrink-0 text-accent" />
            <span className="truncate">
              <span className="font-mono text-[12px] normal-case tracking-normal">{file.name}</span>
              {" · "}{(file.size / 1024 / 1024).toFixed(1)} MB · Change input
            </span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const dropped = e.dataTransfer.files[0];
            if (dropped) onFile(dropped);
          }}
          onClick={() => inputRef.current?.click()}
          className={`group relative flex min-h-48 w-full flex-col items-center justify-center bg-sheet px-6 text-center transition-colors duration-200 ease-out border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
            dragOver
              ? "border-accent bg-hover"
              : "border-dashed border-faint hover:border-ink hover:bg-hover/50"
          }`}
        >
          <span className="mb-3 flex h-10 w-10 items-center justify-center border border-ink bg-paper text-inksoft transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
            <Film className="h-5 w-5" />
          </span>
          <span className="text-[15px] font-semibold uppercase tracking-[0.06em] text-ink">Drop video or browse</span>
          <span className="mt-1.5 text-[11px] uppercase tracking-[0.1em] text-faint">MP4, MOV, WEBM, M4V</span>
        </button>
      )}
    </div>
  );
}
