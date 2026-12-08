import { ImagePlus, Check } from "lucide-react";
import { useRef, useState } from "react";

export default function ImageUploader({ file, onFile }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  return (
    <div>
      <input
        ref={inputRef}
        className="sr-only"
        type="file"
        accept="image/*"
        aria-label="Choose an image file"
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
      />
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
            : file
              ? "border-ink bg-hover/50"
              : "border-dashed border-faint hover:border-ink hover:bg-hover/50"
        }`}
      >
        <span className={`mb-3 flex h-10 w-10 items-center justify-center border transition-colors duration-200 ${
          file
            ? "border-accent bg-accent/10 text-accent"
            : "border-ink bg-paper text-inksoft group-hover:border-accent group-hover:text-accent"
        }`}>
          {file ? <Check className="h-5 w-5" /> : <ImagePlus className="h-5 w-5" />}
        </span>
        <span className="max-w-full truncate text-[15px] font-semibold uppercase tracking-[0.06em] text-ink">
          {file ? <span className="font-mono text-[13px] normal-case tracking-normal">{file.name}</span> : "Drop image or browse"}
        </span>
        <span className="mt-1.5 text-[11px] uppercase tracking-[0.1em] text-faint">
          {file
            ? `${(file.size / 1024 / 1024).toFixed(1)} MB · Click to change`
            : "JPG, PNG, WEBP · Max 10 MB"}
        </span>
      </button>
    </div>
  );
}
