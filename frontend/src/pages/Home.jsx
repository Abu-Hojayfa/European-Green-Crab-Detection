import { Link } from "react-router-dom";
import { ArrowRight, Crosshair, Database, Cpu, Radar, AlertTriangle } from "lucide-react";
import StatCard from "@/components/StatCard.jsx";
import { LINKS } from "@/App.jsx";

const SPECIES = [
  {
    name: "European Green Crab",
    latin: "Carcinus maenas",
    role: "Invasive target",
    accent: "danger",
    text: "The species this system was built to find. A highly invasive shore crab that damages eelgrass beds, shellfish and native crab populations where it spreads.",
  },
  {
    name: "Rock Crab",
    latin: "Cancer irroratus",
    role: "Native look-alike",
    accent: "data",
    text: "A native crab that is easy to confuse with the target at a glance. The model learns it as its own class so native crabs are not counted as invaders.",
  },
  {
    name: "Jonah Crab",
    latin: "Cancer borealis",
    role: "Native look-alike",
    accent: "data",
    text: "Another native Cancer crab included as a separate class, so field counts can separate Jonah crabs from both rock crabs and European green crabs.",
  },
];

const STEPS = [
  { icon: Database, title: "1. Collect & label", text: "2,889 base images from five sources were merged and labelled in COCO format across the three species." },
  { icon: Cpu, title: "2. Train RF-DETR", text: "An RF-DETR Medium detector was trained on Kaggle, with the train split augmented 5x to 10,110 images." },
  { icon: Crosshair, title: "3. Detect & count", text: "The trained model finds and counts each species in new images and videos, served through a serverless workflow." },
];

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero */}
      <section className="border-b border-border-strong">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-12 lg:py-20">
          <p className="font-tech text-xs text-accent uppercase tracking-widest flex items-center gap-2">
            <Radar className="h-4 w-4" /> Crab Vision
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-text-primary sm:text-5xl">
            Detecting the invasive European green crab with computer vision
          </h1>
          <p className="mt-5 max-w-2xl text-base text-text-secondary">
            Crab Vision is an object-detection system that identifies and counts three crab species in images
            and videos: the invasive European green crab, and the native rock crab and Jonah crab it is most
            often confused with.
          </p>
          <p className="mt-4 max-w-2xl text-base text-text-secondary">
            The European green crab is one of the world&apos;s most damaging invasive marine species: it uproots
            eelgrass, preys on shellfish, and out-competes native crabs. Finding it early, in traps and survey
            photos, is slow manual work — this model was trained to do that first pass automatically.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/demo" className="group flex items-center gap-3 border border-accent bg-accent/10 px-5 py-3 font-tech text-xs uppercase tracking-[0.2em] text-accent transition-all hover:bg-accent hover:text-surface-base">
              Try the demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/how-it-was-built" className="flex items-center gap-3 border border-border-default bg-surface-raised px-5 py-3 font-tech text-xs uppercase tracking-[0.2em] text-text-secondary transition-colors hover:border-accent hover:text-accent">
              How it was built
            </Link>
            <Link to="/model" className="flex items-center gap-3 border border-border-default bg-surface-raised px-5 py-3 font-tech text-xs uppercase tracking-[0.2em] text-text-secondary transition-colors hover:border-accent hover:text-accent">
              Model card
            </Link>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-b border-border-default bg-surface-raised/50">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-3 px-4 py-6 lg:grid-cols-4">
          <StatCard label="mAP@50 (validation)" value="99.2%" accent="accent" />
          <StatCard label="Species" value="3" />
          <StatCard label="Images (final dataset)" value="10,977" />
          <StatCard label="Base images" value="2,889" />
        </div>
        <p className="mx-auto w-full max-w-[1200px] px-4 pb-6 font-tech text-[10px] uppercase tracking-wider text-text-tertiary flex items-center gap-2">
          <AlertTriangle className="h-3 w-3 shrink-0" />
          Headline mAP is on the validation split. See the model page for the full, labelled breakdown.
        </p>
      </section>

      {/* Species */}
      <section className="mx-auto w-full max-w-[1200px] px-4 py-12">
        <h2 className="font-tech text-sm text-accent uppercase tracking-widest">The three species</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {SPECIES.map((s) => (
            <article key={s.name} className="border border-border-default bg-surface-raised p-5">
              <p className={`font-tech text-[10px] uppercase tracking-[0.2em] ${s.accent === "danger" ? "text-danger-text" : "text-data-text"}`}>{s.role}</p>
              <h3 className="mt-2 text-xl font-semibold text-text-primary">{s.name}</h3>
              <p className="font-tech text-xs italic text-text-tertiary">{s.latin}</p>
              <p className="mt-3 text-sm text-text-secondary">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border-default bg-surface-raised/50">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-12">
          <h2 className="font-tech text-sm text-accent uppercase tracking-widest">How it works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border border-border-default bg-surface-base p-5">
                <Icon className="h-5 w-5 text-accent" />
                <h3 className="mt-3 font-tech text-xs uppercase tracking-widest text-text-primary">{title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/demo" className="group flex items-center gap-3 border border-accent bg-accent/10 px-5 py-3 font-tech text-xs uppercase tracking-[0.2em] text-accent transition-all hover:bg-accent hover:text-surface-base">
              Open the demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/how-it-was-built" className="flex items-center gap-3 border border-border-default bg-surface-raised px-5 py-3 font-tech text-xs uppercase tracking-[0.2em] text-text-secondary transition-colors hover:border-accent hover:text-accent">
              Read the full training story
            </Link>
          </div>
          <p className="mt-8 font-tech text-[10px] uppercase tracking-wider text-text-tertiary">
            Code, weights and data:{" "}
            <a className="text-text-secondary hover:text-accent" href={LINKS.githubRepo} target="_blank" rel="noopener noreferrer">GitHub</a>{" · "}
            <a className="text-text-secondary hover:text-accent" href={LINKS.hfModel} target="_blank" rel="noopener noreferrer">Hugging Face model</a>{" · "}
            <a className="text-text-secondary hover:text-accent" href={LINKS.hfDataset} target="_blank" rel="noopener noreferrer">Hugging Face dataset</a>{" · "}
            <a className="text-text-secondary hover:text-accent" href={LINKS.kaggle} target="_blank" rel="noopener noreferrer">Kaggle notebook</a>
          </p>
        </div>
      </section>
    </main>
  );
}
