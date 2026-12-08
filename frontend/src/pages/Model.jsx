import { Link } from "react-router-dom";
import { DataTable } from "@/components/ui.jsx";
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

function Block({ no, title, children }) {
  return (
    <section className="border-t-2 border-ink pt-4">
      <h2 className="text-[19px] font-extrabold uppercase tracking-[0.02em] text-ink">
        <span className="mr-3 text-[12px] font-bold tracking-[0.14em] text-accent">{no}</span>
        {title}
      </h2>
      <div className="mt-4 space-y-5 text-[15px] leading-relaxed text-inksoft">{children}</div>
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

const SIDEBAR = [
  { label: "Base model", value: "RF-DETR Medium" },
  { label: "Backbone", value: "dinov2_windowed_small" },
  { label: "Input", value: "576x576" },
  { label: "Checkpoint", value: "checkpoint_best_total.pth" },
  { label: "Checkpoint size", value: "133.8 MB" },
  { label: "Licence", value: "Apache-2.0" },
  { label: "Dataset", value: <a className="text-accent hover:underline" href={LINKS.hfDataset} target="_blank" rel="noopener noreferrer">European_Green_Crab (HF)</a> },
  { label: "Notebook", value: <a className="text-accent hover:underline" href={LINKS.kaggle} target="_blank" rel="noopener noreferrer">Kaggle training run</a> },
  { label: "Epochs logged", value: "16" },
];

export default function Model() {
  return (
    <main className="mx-auto w-full max-w-[1180px] px-5 py-12 sm:px-7 lg:py-16">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">Model card</p>
      <h1 className="mt-3 text-[clamp(34px,4.5vw,52px)] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-ink">
        RF-DETR Medium — crab detector
      </h1>
      <p className="mt-5 max-w-3xl text-[16.5px] leading-relaxed text-inksoft">
        Benchmarks for <span className="font-mono text-[15px] text-ink">checkpoint_best_total</span>, the best
        checkpoint from training (epoch 5), measured on the validation split and recorded in{" "}
        <span className="font-mono text-[15px] text-ink">metrics.csv</span>. Weights:{" "}
        <a className="font-medium text-accent hover:underline" href={LINKS.hfModel} target="_blank" rel="noopener noreferrer">Hugging Face model</a>
        {" · "}Training:{" "}
        <Link className="font-medium text-accent hover:underline" to="/how-it-was-built">How it was built</Link>
      </p>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="grid min-w-0 gap-12">
          <Block no="§1" title="Benchmarks">
            <DataTable
              caption="Table 1. Benchmarks — validation split, from metrics.csv."
              head={["Checkpoint", "Split", "mAP@50", "mAP@50-95", "mAP@75", "F1", "Precision", "Recall"]}
              rows={[
                ["checkpoint_best_total (epoch 5)", "Validation", "0.9920", "0.8590", "0.9361", "0.9800", "0.9810", "0.9791"],
              ]}
              numeric={[2, 3, 4, 5, 6, 7]}
              mono={[0]}
            />
            <DataTable
              caption="Table 2. Benchmarks — test split (author-reported). †"
              head={["Checkpoint", "Split", "mAP@50", "mAP@50-95", "mAP@75"]}
              rows={[
                ["checkpoint_best_total", "Test (author-reported)", "0.9834", "0.8147", "0.8910"],
              ]}
              numeric={[2, 3, 4]}
              mono={[0]}
              footnotes={[
                "† Author-reported test split — reported by the author; there is no test log in the model repo to check these figures against.",
              ]}
            />
          </Block>

          <Block no="§2" title="Full training progression">
            <DataTable
              caption="Table 3. Validation metrics by epoch, all 16 logged epochs."
              head={["Epoch", "mAP@50", "mAP@50-95", "mAP@75", "F1"]}
              rows={PROGRESSION.map(([e, a, b, c, d]) => [String(e), a, b, c, d])}
              numeric={[0, 1, 2, 3, 4]}
              highlightRow={5}
              footnotes={[
                "Epoch 5 (highlighted) is the best checkpoint and the one published. Later epochs did not beat it, and early stopping ended training at epoch 15.",
              ]}
            />
          </Block>

          <Block no="§3" title="Classes & inference order">
            <p>
              The model outputs class indices in this fixed inference order — note it is not the order used in
              the dataset tables:
            </p>
            <DataTable
              caption="Table 4. Class indices in inference order."
              head={["Index", "Class"]}
              rows={[
                ["0", "Jonah Crab"],
                ["1", "Rock Crab"],
                ["2", "European Green Crab"],
              ]}
              numeric={[0]}
            />
          </Block>

          <Block no="§4" title="Files">
            <DataTable
              caption="Table 5. Published files in the model repo."
              head={["File", "Size", "What it is"]}
              rows={[
                ["checkpoint_best_total.pth", "133.8 MB", "Best checkpoint (epoch 5) — the published weights"],
                ["metrics.csv", "—", "Per-epoch validation metrics the tables above are taken from"],
              ]}
              mono={[0, 1]}
            />
            <p>
              Full file list and downloads are on the{" "}
              <a className="font-medium text-accent hover:underline" href={LINKS.hfModel} target="_blank" rel="noopener noreferrer">Hugging Face model page</a>.
            </p>
          </Block>

          <Block no="§5" title="Usage">
            <pre className="overflow-x-auto border border-ink bg-sheet p-4 font-mono text-[12.5px] leading-relaxed text-ink"><code>{USAGE}</code></pre>
          </Block>

          <Block no="§6" title="Limitations">
            <ul className="list-disc space-y-2 pl-5">
              <li>The headline numbers are validation-split numbers. The author-reported test numbers are lower (mAP@50-95 0.8147 vs 0.8590) and have no test log in the model repo to verify them against.</li>
              <li>The training data is small and web-collected: 2,889 base images from five sources, 3 of them private/archived. Expect weaker performance on very different cameras, lighting or habitats.</li>
              <li>Only 3 species are covered. Any other crab — or crab-like object — will be forced into one of these classes or missed.</li>
              <li>The model peaked very early (epoch 5 of a planned 100), which suggests the dataset, not longer training, is the limiting factor.</li>
            </ul>
          </Block>

          <Block no="§7" title="Citation">
            <pre className="overflow-x-auto border border-ink bg-sheet p-4 font-mono text-[12.5px] leading-relaxed text-ink"><code>{BIBTEX}</code></pre>
            <p>
              <Link to="/demo" className="inline-block bg-accent px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-accent-dark">
                Try it in the demo
              </Link>
            </p>
          </Block>
        </div>

        {/* ── Metadata sidebar ── */}
        <aside className="border border-ink bg-sheet lg:sticky lg:top-6" aria-label="Model metadata">
          <p className="border-b border-ink px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
            Model record
          </p>
          <dl className="px-4 py-2">
            {SIDEBAR.map((item) => (
              <div key={item.label} className="border-b border-rule py-2.5 last:border-0">
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.13em] text-faint">{item.label}</dt>
                <dd className="mt-0.5 break-words font-mono text-[13px] text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </main>
  );
}
