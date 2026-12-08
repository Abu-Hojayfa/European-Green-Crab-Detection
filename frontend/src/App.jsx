import { Link, NavLink, Outlet } from "react-router-dom";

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
    <footer className="mt-16 border-t-2 border-ink bg-paper">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-7">
        <div className="flex flex-wrap items-start gap-7 py-6">
          <span className="flex items-center gap-2.5 text-[15px] font-extrabold uppercase tracking-[0.04em] text-ink">
            <span className="h-[9px] w-[9px] flex-none bg-accent" aria-hidden="true" />
            Crab Vision
          </span>
          <nav className="ml-auto flex flex-wrap gap-x-6 gap-y-2" aria-label="External records">
            <a className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent" href={LINKS.githubRepo} target="_blank" rel="noopener noreferrer">GitHub — Source</a>
            <a className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent" href={LINKS.hfModel} target="_blank" rel="noopener noreferrer">Hugging Face — Model</a>
            <a className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent" href={LINKS.hfDataset} target="_blank" rel="noopener noreferrer">Hugging Face — Dataset</a>
            <a className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent" href={LINKS.kaggle} target="_blank" rel="noopener noreferrer">Kaggle — Training run</a>
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-rule py-4 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
          <span>Built by Abu Hojayfa — UIU, Dhaka</span>
          <span>Record CV-RFDETR-M-01 · Rev. 2026.12</span>
          <span>Model Apache-2.0 · Dataset CC-BY 4.0</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="border-t-[3px] border-ink border-b border-b-ink bg-paper relative z-20">
        <div className="mx-auto flex min-h-[58px] w-full max-w-[1180px] flex-wrap items-center px-5 sm:px-7">
          <Link to="/" className="flex items-center gap-3 border-r border-rule py-2 pr-6 text-[19px] font-extrabold uppercase tracking-[0.04em] text-ink">
            <span className="h-[11px] w-[11px] flex-none bg-accent" aria-hidden="true" />
            Crab&nbsp;Vision
          </Link>

          <nav className="order-3 flex w-full flex-wrap items-center gap-1 pb-2 sm:order-2 sm:w-auto sm:pb-0 sm:pl-4 lg:ml-auto" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-accent" : "text-ink hover:text-accent"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/demo"
            className="order-2 ml-auto bg-accent px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-accent-dark sm:order-3 sm:ml-4"
          >
            Open the detector
          </Link>
        </div>
      </header>

      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>

      <SiteFooter />
    </div>
  );
}
