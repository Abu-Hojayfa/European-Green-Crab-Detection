import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LINKS } from "@/App.jsx";

const PROGRESSION = [
  [0, "0.9840", "0.8225", "0.9015", "0.9537"],
  [1, "0.9868", "0.8398", "0.9205", "0.9713"],
  [2, "0.9874", "0.8439", "0.9277", "0.9748"],
  [3, "0.9893", "0.8465", "0.9325", "0.9755"],
  [4, "0.9879", "0.8542", "0.9341", "0.9747"],
  [5, "0.9920", "0.8590", "0.9361", "0.9800"],
  [6, "0.9914", "0.8544", "0.9293", "0.9780"],
  [7, "0.9912", "0.8548", "0.9216", "0.9767"],
  [8, "0.9912", "0.8532", "0.9277", "0.9760"],
  [9, "0.9906", "0.8533", "0.9304", "0.9797"],
  [10, "0.9896", "0.8581", "0.9390", "0.9805"],
  [11, "0.9897", "0.8576", "0.9264", "0.9811"],
  [12, "0.9895", "0.8552", "0.9271", "0.9801"],
  [13, "0.9874", "0.8557", "0.9305", "0.9786"],
  [14, "0.9876", "0.8541", "0.9286", "0.9768"],
  [15, "0.9879", "0.8550", "0.9302", "0.9793"],
];

function Table({ head, rows, highlightRow = -1 }) {
  return (
    <div className="overflow-x-auto border border-border-default">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead>
          <tr className="border-b border-border-strong bg-surface-overlay/60">
            {head.map((h) => (
              <th key={h} className="px-3 py-2 font-tech text-[10px] uppercase tracking-wider text-text-secondary">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={`border-b border-border-default last:border-0 ${i === highlightRow ? "bg-accent/10" : ""}`}>
              {row.map((cell, j) => (
                <td key={j} className={`px-3 py-2 ${j === 0 ? "text-text-primary" : "font-tech text-text-secondary"}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <section className="border border-border-default bg-surface-raised p-5 sm:p-6">
      <h2 className="font-tech text-sm font-bold text-accent uppercase tracking-widest">{title}</h2>
      <div className="mt-4 space-y-4 text-sm text-text-secondary">{children}</div>
    </section>
  );
}

const USAGE = `from huggingface_hub import hf_hub_download
from rfdetr import RFDETRMedium

weights = hf_hub_download(
    repo_id="hojayfa-sir/european-green-crab-detection",
    filename="checkpoint_best_total.pth",
)

model = RFDETRMedium(pretrain_weights=weights)
detections = model.predict("crab.jpg", threshold=0.5)
print(detections)`;

const BIBTEX = `@misc{crab-vision-rfdetr,
  title  = {European Green Crab Detection with RF-DETR},
  author = {Abu-Hojayfa},
  year   = {2026},
  url    = {https://huggingface.co/hojayfa-sir/european-green-crab-detection}
}`;

export default function Model() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-10 lg:py-14">
      <p className="font-tech text-xs text-accent uppercase tracking-widest">Model card</p>
      <h1 className="mt-3 text-3xl font-bold text-text-primary sm:text-4xl">RF-DETR Medium — crab detector</h1>
      <p className="mt-4 max-w-3xl text-text-secondary">
        Benchmarks for <span className="font-tech text-text-primary">checkpoint_best_total</span>, the best
        checkpoint from training (epoch 5), measured on the validation split and recorded in metrics.csv.
        Weights:{" "}
        <a className="text-accent hover:underline" href={LINKS.hfModel} target="_blank" rel="noopener noreferrer">Hugging Face model</a>
        {" · "}Training:{" "}
        <Link className="text-accent hover:underline" to="/how-it-was-built">How it was built</Link>
      </p>

      <div className="mt-10 grid gap-6">
        <Block title="Benchmarks — validation (from metrics.csv)">
          <Table
            head={["Checkpoint", "Split", "mAP@50", "mAP@50-95", "mAP@75", "F1", "Precision", "Recall"]}
            rows={[
              ["checkpoint_best_total (epoch 5)", "Validation", "0.9920", "0.8590", "0.9361", "0.9800", "0.9810", "0.9791"],
            ]}
          />
          <p className="font-tech text-[10px] uppercase tracking-wider text-text-tertiary">
            Author-reported test split — reported by the author, no test log in the model repo:
          </p>
          <Table
            head={["Checkpoint", "Split", "mAP@50", "mAP@50-95", "mAP@75"]}
            rows={[
              ["checkpoint_best_total", "Test (author-reported)", "0.9834", "0.8147", "0.8910"],
            ]}
          />
        </Block>

        <Block title="Full training progression (validation, 16 epochs)">
          <Table
            head={["Epoch", "mAP@50", "mAP@50-95", "mAP@75", "F1"]}
            rows={PROGRESSION.map(([e, a, b, c, d]) => [String(e), a, b, c, d])}
            highlightRow={5}
          />
          <p>Epoch 5 (highlighted) is the best checkpoint and the one published. Later epochs did not beat it, and early stopping ended training at epoch 15.</p>
        </Block>

        <Block title="Classes & inference order">
          <p>
            The model outputs class indices in this fixed inference order — note it is not the order used in
            the dataset tables:
          </p>
          <Table
            head={["Index", "Class"]}
            rows={[
              ["0", "Jonah Crab"],
              ["1", "Rock Crab"],
              ["2", "European Green Crab"],
            ]}
          />
        </Block>

        <Block title="Files">
          <Table
            head={["File", "Size", "What it is"]}
            rows={[
              ["checkpoint_best_total.pth", "133.8 MB", "Best checkpoint (epoch 5) — the published weights"],
              ["metrics.csv", "—", "Per-epoch validation metrics the tables above are taken from"],
            ]}
          />
          <p>
            Full file list and downloads are on the{" "}
            <a className="text-accent hover:underline" href={LINKS.hfModel} target="_blank" rel="noopener noreferrer">Hugging Face model page</a>.
          </p>
        </Block>

        <Block title="Usage">
          <pre className="overflow-x-auto border border-border-default bg-surface-input p-4 font-tech text-xs leading-relaxed text-text-primary"><code>{USAGE}</code></pre>
        </Block>

        <Block title="Limitations">
          <ul className="list-disc space-y-2 pl-5">
            <li>The headline numbers are validation-split numbers. The author-reported test numbers are lower (mAP@50-95 0.8147 vs 0.8590) and have no test log in the model repo to verify them against.</li>
            <li>The training data is small and web-collected: 2,889 base images from five sources, 3 of them private/archived. Expect weaker performance on very different cameras, lighting or habitats.</li>
            <li>Only 3 species are covered. Any other crab — or crab-like object — will be forced into one of these classes or missed.</li>
            <li>The model peaked very early (epoch 5 of a planned 100), which suggests the dataset, not longer training, is the limiting factor.</li>
          </ul>
        </Block>

        <Block title="Citation">
          <pre className="overflow-x-auto border border-border-default bg-surface-input p-4 font-tech text-xs leading-relaxed text-text-primary"><code>{BIBTEX}</code></pre>
          <Link to="/demo" className="group inline-flex items-center gap-3 border border-accent bg-accent/10 px-4 py-2.5 font-tech text-[10px] uppercase tracking-[0.2em] text-accent transition-all hover:bg-accent hover:text-surface-base">
            Try it in the demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Block>
      </div>
    </main>
  );
}
