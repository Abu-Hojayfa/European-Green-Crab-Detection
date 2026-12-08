import { Link } from "react-router-dom";
import { ArrowRight, AlertTriangle } from "lucide-react";

function Section({ n, title, children }) {
  return (
    <section className="border border-border-default bg-surface-raised p-5 sm:p-6">
      <h2 className="font-tech text-sm font-bold text-accent uppercase tracking-widest">
        Step {n} — {title}
      </h2>
      <div className="mt-4 space-y-4 text-sm text-text-secondary">{children}</div>
    </section>
  );
}

function Table({ head, rows, caption }) {
  return (
    <div className="overflow-x-auto border border-border-default">
      <table className="w-full min-w-[520px] text-left text-sm">
        {caption && <caption className="px-3 py-2 text-left font-tech text-[10px] uppercase tracking-wider text-text-tertiary">{caption}</caption>}
        <thead>
          <tr className="border-b border-border-strong bg-surface-overlay/60">
            {head.map((h) => (
              <th key={h} className="px-3 py-2 font-tech text-[10px] uppercase tracking-wider text-text-secondary">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border-default last:border-0">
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

const CHART_DATA = [
  [0, 0.8225], [1, 0.8398], [2, 0.8439], [3, 0.8465], [4, 0.8542], [5, 0.8590],
  [6, 0.8544], [7, 0.8548], [8, 0.8532], [9, 0.8533], [10, 0.8581], [11, 0.8576],
  [12, 0.8552], [13, 0.8557], [14, 0.8541], [15, 0.8550],
];

function MapChart() {
  const W = 640, H = 280, L = 48, R = 16, T = 16, B = 36;
  const min = 0.815, max = 0.865;
  const x = (epoch) => L + (epoch / 15) * (W - L - R);
  const y = (v) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  const points = CHART_DATA.map(([e, v]) => `${x(e).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const [bestEpoch, bestVal] = CHART_DATA[5];
  const ticks = [0.82, 0.83, 0.84, 0.85, 0.86];
  return (
    <figure className="border border-border-default bg-surface-base p-4">
      <figcaption className="font-tech text-[10px] uppercase tracking-wider text-text-tertiary">
        Validation mAP@50-95 by epoch — best checkpoint at epoch 5 (0.8590)
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label="Line chart of validation mAP at 50 to 95 by epoch, peaking at epoch 5 with 0.8590">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#1E293B" strokeWidth="1" />
            <text x={L - 6} y={y(t) + 3} textAnchor="end" fontSize="9" fill="#64748B" fontFamily="Fira Code, monospace">{t.toFixed(2)}</text>
          </g>
        ))}
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="#334155" strokeWidth="1" />
        {CHART_DATA.map(([e]) => (
          <text key={e} x={x(e)} y={H - B + 16} textAnchor="middle" fontSize="9" fill="#64748B" fontFamily="Fira Code, monospace">{e}</text>
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize="9" fill="#64748B" fontFamily="Fira Code, monospace">EPOCH</text>
        <polyline points={points} fill="none" stroke="#14B8A6" strokeWidth="2" />
        {CHART_DATA.map(([e, v]) => (
          <circle key={e} cx={x(e)} cy={y(v)} r={e === bestEpoch ? 5 : 3} fill={e === bestEpoch ? "#14B8A6" : "#0B1120"} stroke="#14B8A6" strokeWidth="2" />
        ))}
        <line x1={x(bestEpoch)} x2={x(bestEpoch)} y1={y(bestVal)} y2={H - B} stroke="#14B8A6" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <text x={x(bestEpoch) + 8} y={y(bestVal) - 8} fontSize="10" fill="#14B8A6" fontFamily="Fira Code, monospace">BEST · EP 5 · 0.8590</text>
      </svg>
    </figure>
  );
}

export default function HowBuilt() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-10 lg:py-14">
      <p className="font-tech text-xs text-accent uppercase tracking-widest">Pipeline</p>
      <h1 className="mt-3 text-3xl font-bold text-text-primary sm:text-4xl">How it was built</h1>
      <p className="mt-4 max-w-3xl text-text-secondary">
        The full story, from assembling the dataset to the deployed detector: five data sources merged into one
        COCO dataset, a 5x augmentation pass on the train split only, and an RF-DETR Medium model trained on
        Kaggle that reached its best checkpoint at epoch 5 of a planned 100.
      </p>

      <div className="mt-10 grid gap-6">
        <Section n={1} title="Problem & species">
          <p>
            The task is object detection — draw a box around every crab in an image and name its species — for
            three classes: the invasive European Green Crab, and the native Rock Crab and Jonah Crab. The two
            native species are in the model on purpose: a detector that only knows the invader would flag every
            crab it sees, so the look-alikes are trained as classes of their own.
          </p>
          <Table
            head={["Class", "Role"]}
            rows={[
              ["European Green Crab", "Invasive target"],
              ["Rock Crab", "Native look-alike"],
              ["Jonah Crab", "Native look-alike"],
            ]}
          />
        </Section>

        <Section n={2} title="Dataset creation">
          <p>
            Five separate crab datasets were merged in Roboflow (the merged project is called
            &ldquo;Combined 5ds&rdquo;) and exported in COCO format. The merged base set holds 2,889 images and
            6,630 labelled objects — 2.3 objects per image.
          </p>
          <Table
            head={["Source", "Images", "Access"]}
            rows={[
              ["European crab (Roboflow Universe: european-crab-wepdb)", "2,364", "Public"],
              ["Crab_Train", "269", "Private / archived"],
              ["crab-detection (Roboflow Universe: crab-detection-iqurg)", "126", "Public"],
              ["Crab", "82", "Private / archived"],
              ["Crab Rov", "48", "Private / archived"],
              ["Total", "2,889 images / 6,630 objects", "2.3 objects per image"],
            ]}
          />
          <p>
            The two public sources are on Roboflow Universe:{" "}
            <a className="text-accent underline" href="https://universe.roboflow.com/crab-detection-1wjmy/european-crab-wepdb" target="_blank" rel="noopener noreferrer">european-crab-wepdb</a>{" "}
            and{" "}
            <a className="text-accent underline" href="https://universe.roboflow.com/crabdetection-lagib/crab-detection-iqurg" target="_blank" rel="noopener noreferrer">crab-detection-iqurg</a>.
          </p>
          <p>
            Most images hold a single crab: 2,405 images have one object, 120 have 2–5, 133 have 6–9, and 231
            crowded images have 10 or more. The median image resolution is 386x342.
          </p>
          <Table
            head={["Objects in image", "Images"]}
            rows={[
              ["1", "2,405"],
              ["2–5", "120"],
              ["6–9", "133"],
              ["10+", "231"],
            ]}
            caption="Object density per image"
          />
          <Table
            head={["Class", "Total objects", "Train", "Valid", "Test"]}
            rows={[
              ["European Green Crab", "2,557", "1,780", "500", "277"],
              ["Rock Crab", "2,204", "1,538", "417", "249"],
              ["Jonah Crab", "1,869", "1,285", "358", "226"],
            ]}
            caption="Class distribution across the base splits (objects)"
          />
        </Section>

        <Section n={3} title="Preprocessing & augmentation">
          <p>
            Every image was auto-oriented and letterboxed with white padding to a square 576x576 input.
            Augmentation was applied to the train split only — the validation and test splits were never
            augmented, so the reported metrics are measured on real, unmodified images.
          </p>
          <Table
            head={["Augmentation", "Setting"]}
            rows={[
              ["Rotation", "-15 to +15 degrees"],
              ["Brightness / exposure", "+/-15%"],
              ["Salt-and-pepper noise", "Up to 2% of pixels"],
              ["Motion blur", "20px at 45 degrees"],
            ]}
          />
          <p>
            Augmentation expanded the train split 5x: 2,022 base train images x 5 = 10,110 training images.
          </p>
        </Section>

        <Section n={4} title="Splits">
          <Table
            head={["Split", "Images", "Share"]}
            rows={[
              ["Train", "10,110", "92.1%"],
              ["Valid", "578", "5.3%"],
              ["Test", "289", "2.6%"],
              ["Total", "10,977", "100%"],
            ]}
          />
        </Section>

        <Section n={5} title="Model">
          <p>
            The detector is RF-DETR Medium: a real-time detection transformer with a DINOv2 windowed-small
            encoder, run at 576x576 input resolution.
          </p>
          <Table
            head={["Setting", "Value"]}
            rows={[
              ["Architecture", "RF-DETR Medium"],
              ["Encoder", "DINOv2 windowed-small"],
              ["Input resolution", "576x576"],
              ["Object queries", "300"],
              ["Decoder layers", "4"],
              ["Hidden dimension", "256"],
              ["Decoding", "Two-stage"],
              ["Group DETR", "13"],
            ]}
          />
        </Section>

        <Section n={6} title="Training">
          <p>
            Training ran on Kaggle on a single CUDA GPU. It was planned for 100 epochs with early stopping
            (patience 10): the best checkpoint came at epoch 5, and training stopped at epoch 15.
          </p>
          <Table
            head={["Setting", "Value"]}
            rows={[
              ["Platform", "Kaggle (CUDA, 1 GPU)"],
              ["Optimizer", "AdamW"],
              ["Learning rate", "1e-4"],
              ["Encoder learning rate", "1.5e-4"],
              ["Weight decay", "1e-4"],
              ["Effective batch size", "16 (4 x gradient accumulation 4)"],
              ["EMA decay", "0.993"],
              ["Multi-scale training", "On"],
              ["Scale jitter", "On"],
              ["Gradient clipping", "0.1"],
              ["Planned epochs", "100"],
              ["Early stopping patience", "10"],
              ["Best checkpoint", "Epoch 5"],
              ["Stopped at", "Epoch 15"],
            ]}
          />
          <MapChart />
        </Section>

        <Section n={7} title="Evaluation">
          <p>
            At the best checkpoint (epoch 5, validation split), the model reached mAP@50 0.9920,
            mAP@50-95 0.8590, mAP@75 0.9361 and F1 0.9800. The full benchmark table, the 16-epoch progression,
            and the clearly labelled author-reported test numbers are on the model page.
          </p>
          <Link to="/model" className="group inline-flex items-center gap-3 border border-accent bg-accent/10 px-4 py-2.5 font-tech text-[10px] uppercase tracking-[0.2em] text-accent transition-all hover:bg-accent hover:text-surface-base">
            View the model card <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Section>

        <Section n={8} title="Deployment">
          <p>
            For this site, the model is served through a Roboflow Serverless Workflow. The site itself is a
            static app with a thin proxy in front of that workflow — there is no model running in your browser.
            The trained weights are also published on Hugging Face, so the model can be downloaded and run
            directly with the RF-DETR library.
          </p>
        </Section>

        <div className="border border-warning-text/40 bg-warning-muted p-5 sm:p-6" role="note">
          <h2 className="font-tech text-sm font-bold uppercase tracking-widest text-warning-text flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" /> Honest notes
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-text-secondary">
            <li>Test-split numbers are author-reported: there is no test log in the model repo to check them against.</li>
            <li>No training seed was set, so this run is not bit-reproducible — retraining would land close, not identical.</li>
            <li>3 of the 5 data sources are private/archived, so the full base dataset cannot be reassembled from public sources alone.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
