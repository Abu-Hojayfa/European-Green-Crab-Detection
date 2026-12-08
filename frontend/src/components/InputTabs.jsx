import { Film, Image, Link2 } from "lucide-react";

const tabs = [
  { id: "image", label: "Image", icon: Image },
  { id: "local-video", label: "Video", icon: Film },
  { id: "video-url", label: "URL", icon: Link2 },
];

export default function InputTabs({ activeTab, onChange }) {
  return (
    <div
      className="flex flex-wrap border border-ink bg-sheet"
      role="tablist"
      aria-label="Detection mode"
    >
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(id)}
            className={`relative flex items-center justify-center gap-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.13em] transition-colors focus-visible:outline-none ${
              isActive
                ? "bg-accent text-white"
                : "text-inksoft hover:bg-hover hover:text-ink"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
