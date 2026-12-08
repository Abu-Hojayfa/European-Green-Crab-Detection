import { Link, NavLink, Outlet } from "react-router-dom";
import { Radar, Shield, ExternalLink } from "lucide-react";

const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/how-it-was-built", label: "How It Was Built" },
  { to: "/demo", label: "Demo" },
  { to: "/model", label: "Model" },
];

export const LINKS = {
  githubRepo: "https://github.com/Abu-Hojayfa/European-Green-Crab-Detection",
  githubProfile: "https://github.com/Abu-Hojayfa",
  hfModel: "https://huggingface.co/hojayfa-sir/european-green-crab-detection",
  hfDataset: "https://huggingface.co/datasets/hojayfa-sir/European_Green_Crab",
  kaggle: "https://www.kaggle.com/code/khatmenubuwwat/european-green-crab-rf-detr",
};

export function SiteFooter() {
  return (
    <footer className="border-t border-border-strong bg-surface-raised z-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-4 py-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-tech text-[10px] uppercase tracking-widest text-text-secondary">Crab Vision System</p>
          <p className="mt-1 font-tech text-[10px] uppercase tracking-widest text-text-ghost">Status: Online</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 font-tech text-[10px] uppercase tracking-wider text-text-secondary" aria-label="External links">
          <a className="hover:text-accent" href={LINKS.githubRepo} target="_blank" rel="noopener noreferrer">GitHub Repo</a>
          <a className="hover:text-accent" href={LINKS.hfModel} target="_blank" rel="noopener noreferrer">HF Model</a>
          <a className="hover:text-accent" href={LINKS.hfDataset} target="_blank" rel="noopener noreferrer">HF Dataset</a>
          <a className="hover:text-accent" href={LINKS.kaggle} target="_blank" rel="noopener noreferrer">Kaggle Notebook</a>
        </nav>
      </div>
      <div className="border-t border-border-default px-4 py-2 text-center font-tech text-[10px] uppercase tracking-widest text-text-ghost">
        <span>CRAB VISION SYSTEM</span>
        <span className="mx-3">/</span>
        <span>STATUS: ONLINE</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-base">
      <header className="border-b border-border-default bg-surface-raised relative z-20">
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border border-accent/40 bg-accent/10">
              <Radar className="h-4 w-4 text-accent" />
            </span>
            <span>
              <span className="block text-sm font-bold tracking-widest text-text-primary uppercase">
                Crab Vision <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse-subtle align-middle" />
              </span>
              <span className="block font-tech text-[10px] text-text-secondary uppercase tracking-[0.2em]">EU-Green-Crab Det. V2.0</span>
            </span>
          </Link>

          <nav className="order-3 flex w-full flex-wrap gap-1 sm:order-2 sm:w-auto sm:ml-4" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `border px-3 py-1.5 font-tech text-[10px] uppercase tracking-wider transition-colors ${
                    isActive
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-transparent text-text-secondary hover:border-border-default hover:text-text-primary"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto order-2 sm:order-3 flex items-center gap-4">
            <span className="hidden md:flex items-center gap-1.5 font-tech text-[10px] text-text-tertiary uppercase tracking-wider">
              <Shield className="h-3 w-3 text-accent" />
              Secure-Pipe
            </span>
            <a
              href={LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-border-default bg-surface-overlay px-3 py-1.5 text-[10px] font-tech uppercase tracking-wider text-text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <ExternalLink className="h-3 w-3" />
              GitHub
            </a>
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>

      <SiteFooter />
    </div>
  );
}
