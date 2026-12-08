import { Link } from "react-router-dom";
import { DataTable, SideNote } from "@/components/ui.jsx";

/**
 * One pipeline step: a ruled section whose main column holds prose and
 * tables, with an optional caveat in the ~220px margin column beside it.
 */
function Step({ n, title, sidenote, children }) {
  return (
    <section className="border-t-2 border-ink pt-4">
      <h2 className="text-[19px] font-extrabold uppercase tracking-[0.02em] text-ink">
        <span className="mr-3 text-[12px] font-bold tracking-[0.14em] text-accent">Step {n}</span>
        {title}
      </h2>
      <div className={`mt-4 grid gap-5 ${sidenote ? "lg:grid-cols-[minmax(0,1fr)_220px]" : ""}`}>
        <div className="min-w-0 space-y-5 text-[15px] leading-relaxed text-inksoft">{children}</div>
        {sidenote && <div className="min-w-0">{sidenote}</div>}
      </div>
    </section>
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
    <figure className="border border-ink bg-sheet p-4">
      <figcaption className="text-[13px] font-semibold text-ink">
        Figure 1. Validation mAP@50-95 by epoch — best checkpoint at epoch 5 (0.8590).
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label="Line chart of validation mAP at 50 to 95 by epoch, peaking at epoch 5 with 0.8590">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#DDD8CE" strokeWidth="1" />
            <text x={L - 6} y={y(t) + 3} textAnchor="end" fontSize="9" fill="#5A6058" fontFamily="'IBM Plex Mono', monospace">{t.toFixed(2)}</text>
          </g>
        ))}
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="#14181A" strokeWidth="1" />
        {CHART_DATA.map(([e]) => (
          <text key={e} x={x(e)} y={H - B + 16} textAnchor="middle" fontSize="9" fill="#5A6058" fontFamily="'IBM Plex Mono', monospace">{e}</text>
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize="9" fill="#5A6058" fontFamily="'IBM Plex Mono', monospace">EPOCH</text>
        <polyline points={points} fill="none" stroke="#0B6B57" strokeWidth="2" />
        {CHART_DATA.map(([e, v]) => (
          <circle key={e} cx={x(e)} cy={y(v)} r={e === bestEpoch ? 5 : 3} fill={e === bestEpoch ? "#0B6B57" : "#FAF9F6"} stroke="#0B6B57" strokeWidth="2" />
        ))}
        <line x1={x(bestEpoch)} x2={x(bestEpoch)} y1={y(bestVal)} y2={H - B} stroke="#0B6B57" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <text x={x(bestEpoch) + 8} y={y(bestVal) - 8} fontSize="10" fill="#0B6B57" fontFamily="'IBM Plex Mono', monospace">BEST · EP 5 · 0.8590</text>
      </svg>
    </figure>
  );
}

export default function HowBuilt() {
  return (
    <main className="mx-auto w-full max-w-[1180px] px-5 py-12 sm:px-7 lg:py-16">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">Pipeline</p>
      <h1 className="mt-3 text-[clamp(34px,4.5vw,52px)] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-ink">
        How it was built
      </h1>
      <p className="mt-5 max-w-3xl text-[16.5px] leading-relaxed text-inksoft">
        The full story, from assembling the dataset to the deployed detector: five data sources merged into one
        COCO dataset, a 5x augmentation pass on the train split only, and an RF-DETR Medium model trained on
        Kaggle that reached its best checkpoint at epoch 5 of a planned 100.
      </p>

      <div className="mt-12 grid gap-12">
        <Step n={1} title="Problem & species">
          <p>
            The task is object detection — draw a box around every crab in an image and name its species — for
            three classes: the invasive European Green Crab, and the native Rock Crab and Jonah Crab. The two
            native species are in the model on purpose: a detector that only knows the invader would flag every
            crab it sees, so the look-alikes are trained as classes of their own.
          </p>
          <DataTable
            caption="Table 1. The three classes and their roles."
            head={["Class", "Role"]}
            rows={[
              ["European Green Crab", "Invasive target"],
              ["Rock Crab", "Native look-alike"],
              ["Jonah Crab", "Native look-alike"],
            ]}
          />
        </Step>

        <Step
          n={2}
          title="Dataset creation"
          sidenote={
            <SideNote title="Reassembly limit">
              3 of the 5 data sources are private/archived, so the full base dataset cannot be reassembled from
              public sources alone.
            </SideNote>
          }
        >
          <p>
            Five separate crab datasets were merged in Roboflow (the merged project is called
            &ldquo;Combined 5ds&rdquo;) and exported in COCO format. The merged base set holds 2,889 images and
            6,630 labelled objects — 2.3 objects per image.
          </p>
          <DataTable
            caption="Table 2. The five source datasets merged into the base pool."
            head={["Source", "Images", "Access"]}
            rows={[
              ["European crab (Roboflow Universe: european-crab-wepdb)", "2,364", "Public"],
              ["Crab_Train", "269", "Private / archived"],
              ["crab-detection (Roboflow Universe: crab-detection-iqurg)", "126", "Public"],
              ["Crab", "82", "Private / archived"],
              ["Crab Rov", "48", "Private / archived"],
              ["Total", "2,889 images / 6,630 objects", "2.3 objects per image"],
            ]}
            numeric={[1]}
          />
          <p>
            The two public sources are on Roboflow Universe:{" "}
            <a className="font-medium text-accent hover:underline" href="https://universe.roboflow.com/crab-detection-1wjmy/european-crab-wepdb" target="_blank" rel="noopener noreferrer">european-crab-wepdb</a>{" "}
            and{" "}
            <a className="font-medium text-accent hover:underline" href="https://universe.roboflow.com/crabdetection-lagib/crab-detection-iqurg" target="_blank" rel="noopener noreferrer">crab-detection-iqurg</a>.
          </p>
          <p>
            Most images hold a single crab: 2,405 images have one object, 120 have 2–5, 133 have 6–9, and 231
            crowded images have 10 or more. The median image resolution is 386x342.
          </p>
          <DataTable
            caption="Table 3. Object density per image."
            head={["Objects in image", "Images"]}
            rows={[
              ["1", "2,405"],
              ["2–5", "120"],
              ["6–9", "133"],
              ["10+", "231"],
            ]}
            numeric={[1]}
          />
          <DataTable
            caption="Table 4. Class distribution across the base splits (objects)."
            head={["Class", "Total objects", "Train", "Valid", "Test"]}
            rows={[
              ["European Green Crab", "2,557", "1,780", "500", "277"],
              ["Rock Crab", "2,204", "1,538", "417", "249"],
              ["Jonah Crab", "1,869", "1,285", "358", "226"],
            ]}
            numeric={[1, 2, 3, 4]}
          />
        </Step>

        <Step n={3} title="Preprocessing & augmentation">
          <p>
            Every image was auto-oriented and letterboxed with white padding to a square 576x576 input.
            Augmentation was applied to the train split only — the validation and test splits were never
            augmented, so the reported metrics are measured on real, unmodified images.
          </p>
          <DataTable
            caption="Table 5. Augmentation settings, train split only."
            head={["Augmentation", "Setting"]}
            rows={[
              ["Rotation", "-15 to +15 degrees"],
              ["Brightness / exposure", "+/-15%"],
              ["Salt-and-pepper noise", "Up to 2% of pixels"],
              ["Motion blur", "20px at 45 degrees"],
            ]}
            mono={[1]}
          />
          <p>
            Augmentation expanded the train split 5x: 2,022 base train images x 5 = 10,110 training images.
          </p>
        </Step>

        <Step n={4} title="Splits">
          <DataTable
            caption="Table 6. Final split sizes after augmentation."
            head={["Split", "Images", "Share"]}
            rows={[
              ["Train", "10,110", "92.1%"],
              ["Valid", "578", "5.3%"],
              ["Test", "289", "2.6%"],
              ["Total", "10,977", "100%"],
            ]}
            numeric={[1, 2]}
          />
        </Step>

        <Step n={5} title="Model">
          <p>
            The detector is RF-DETR Medium: a real-time detection transformer with a DINOv2 windowed-small
            encoder, run at 576x576 input resolution.
          </p>
          <DataTable
            caption="Table 7. Model configuration."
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
            mono={[1]}
          />
        </Step>

        <Step
          n={6}
          title="Training"
          sidenote={
            <SideNote title="Reproducibility">
              No training seed was set, so this run is not bit-reproducible — retraining would land close, not
              identical.
            </SideNote>
          }
        >
          <p>
            Training ran on Kaggle on a single CUDA GPU. It was planned for 100 epochs with early stopping
            (patience 10): the best checkpoint came at epoch 5, and training stopped at epoch 15.
          </p>
          <DataTable
            caption="Table 8. Training configuration."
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
            mono={[1]}
          />
          <MapChart />
        </Step>

        <Step
          n={7}
          title="Evaluation"
          sidenote={
            <SideNote title="Test numbers">
              Test-split numbers are author-reported: there is no test log in the model repo to check them
              against.
            </SideNote>
          }
        >
          <p>
            At the best checkpoint (epoch 5, validation split), the model reached mAP@50 0.9920,
            mAP@50-95 0.8590, mAP@75 0.9361 and F1 0.9800. The full benchmark table, the 16-epoch progression,
            and the clearly labelled author-reported test numbers are on the model page.
          </p>
          <p>
            <Link to="/model" className="inline-block border border-ink px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:bg-hover">
              View the model card
            </Link>
          </p>
        </Step>

        <Step n={8} title="Deployment">
          <p>
            For this site, the model is served through a Roboflow Serverless Workflow. The site itself is a
            static app with a thin proxy in front of that workflow — there is no model running in your browser.
            The trained weights are also published on Hugging Face, so the model can be downloaded and run
            directly with the RF-DETR library.
          </p>
        </Step>
      </div>
    </main>
  );
}
