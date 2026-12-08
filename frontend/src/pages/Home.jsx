import { Link } from "react-router-dom";
import { SectionHead, DataTable, FactList } from "@/components/ui.jsx";

const SPECIES_RECORDS = [
  {
    name: "European Green Crab",
    latin: <> <i>Carcinus maenas</i> (Linnaeus, 1758)</>,
    img: "/samples/sample-1.jpg",
    imgAlt: "European green crab specimen, dorsal view",
    status: (
      <>
        <span className="font-semibold text-alert">Invasive</span> — established on five continents
        (Grosholz &amp; Ruiz 2002); listed among the IUCN 100 World&apos;s Worst Invasive Alien Species;
        first recorded in North America in Massachusetts, 1817.
      </>
    ),
    facts: [
      { label: "Identification", value: "Five anterolateral teeth behind each eye, three rounded lobes between the eyes." },
      { label: "Size", value: "Adults 6-10 cm carapace width (to ~90 mm)." },
      { label: "Native range", value: "North-east Atlantic coasts of Europe and North Africa." },
    ],
    modelRecord: "Class index 2 · 2,557 training labels",
  },
  {
    name: "Rock Crab",
    latin: <i>Cancer irroratus</i>,
    img: "/samples/sample-3.jpg",
    imgAlt: "Rock crab specimens",
    status: "Native.",
    facts: [
      { label: "Identification", value: "Nine marginal teeth on each side of the carapace; smooth oval carapace with purplish-brown spots." },
      { label: "Size", value: "To about 140 mm carapace width (males)." },
      { label: "Range", value: "North-west Atlantic, Labrador to Florida; intertidal to ~750 m; prefers sand, gravel and rock." },
    ],
    modelRecord: "Class index 1 · 2,204 training labels",
  },
  {
    name: "Jonah Crab",
    latin: <><i>Cancer borealis</i> Stimpson, 1859</>,
    img: "/samples/sample-3.jpg",
    imgAlt: "Jonah crab specimens",
    status: "Native.",
    facts: [
      { label: "Identification", value: "Rough-textured oval carapace; robust claws with dark brown-black tips; larger and rougher-edged than the rock crab, with which it is often confused." },
      { label: "Size", value: "Commonly to ~180 mm carapace width (males)." },
      { label: "Range", value: "Newfoundland to Florida; intertidal to ~800 m, mostly 50-300 m." },
    ],
    modelRecord: "Class index 0 · 1,869 training labels",
  },
];

const SPEC_ROWS = [
  ["Model", "RF-DETR Medium (DINOv2 backbone)", "Classes", "3 — see species index, §2"],
  ["Input", "576 × 576 px, letterboxed", "Best checkpoint", "Epoch 5 of 15 (early stop)"],
  ["Validation mAP@50", "0.9920", "Test mAP@50 (author eval)", "0.9834"],
  ["Training data", "10,977 images · 6,630 base labels", "Licence", "Apache-2.0"],
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1180px] px-5 sm:px-7">
      {/* ── Title block / datasheet header ── */}
      <div className="pt-14 lg:pt-20">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-rule pb-4 text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span className="text-ink">
            Field Detection System — Model Record{" "}
            <span className="font-mono font-medium normal-case tracking-normal">CV-RFDETR-M-01</span>
          </span>
          <span className="font-medium normal-case tracking-[0.1em] text-faint">
            Revision <span className="font-mono">2026.12</span> · Sheet 1 of 1
          </span>
        </div>

        <h1 className="mt-10 max-w-[13ch] text-[clamp(52px,7.5vw,92px)] font-extrabold uppercase leading-[0.98] tracking-[-0.015em] text-ink">
          European <span className="text-accent">green crab</span> detection
        </h1>

        <p className="mt-6 max-w-[66ch] text-[18.5px] leading-relaxed text-inksoft">
          A fine-tuned <strong className="font-semibold text-ink">RF-DETR Medium</strong> detector that finds
          and counts the invasive European green crab (<i>Carcinus maenas</i>) in still images, and separates
          it from the two native species it is most often confused with — rock crab and Jonah crab. This page
          is the model&apos;s record sheet: specification, specimen plate, species index and method, with a
          working detector attached.
        </p>

        {/* Spec table */}
        <div className="mt-10 border-y-2 border-ink" role="table" aria-label="Model specification">
          {SPEC_ROWS.map((row, i) => (
            <div key={i} className="grid grid-cols-[130px_1fr] border-b border-rule last:border-0 sm:grid-cols-[170px_1fr_170px_1fr]">
              <div className="self-center py-3 pr-3 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-faint">{row[0]}</div>
              <div className="py-3 pr-3 font-mono text-[13.5px] font-medium text-ink">{row[1]}</div>
              <div className="self-center py-3 pr-3 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-faint sm:border-l sm:border-rule sm:pl-6">{row[2]}</div>
              <div className="py-3 font-mono text-[13.5px] font-medium text-ink">{row[3]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── §1 Specimen plate ── */}
      <section className="pt-14" aria-label="Specimen plate">
        <SectionHead no="§1" title="Specimen plate" note="Plate 1 · Live output" />
        <figure className="border border-ink bg-sheet">
          <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-ink px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.13em]">
            <span className="text-ink"><span className="text-accent">Fig. 1</span> — Specimen 01 · Test split</span>
            <span className="font-medium text-faint">Detector output, unretouched</span>
          </div>
          <div className="relative bg-plate">
            <img
              src="/samples/sample-1.jpg"
              alt="European green crab specimen, dorsal view, on a light surface"
              className="block h-auto w-full"
            />
            {/* The model's real live output for this image: centre (235.5, 270), 215 x 488 in a 576 x 576 frame */}
            <div className="pointer-events-none absolute border-2 border-accent" style={{ left: "22.2%", top: "4.5%", width: "37.3%", height: "84.7%" }} aria-hidden="true">
              <span className="absolute left-[-2px] top-0 -translate-y-full whitespace-nowrap bg-accent px-2 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] text-white">
                EUROPEAN GREEN CRAB — 0.97
              </span>
            </div>
            <span className="absolute bottom-2.5 right-3 border border-ink bg-paper px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-ink">
              FRAME 576 × 576
            </span>
          </div>
          <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink bg-paper px-4 py-3.5">
            <p className="min-w-[280px] flex-1 text-[13px] leading-relaxed text-inksoft">
              <strong className="font-semibold text-ink">FIG. 1</strong> — <i>Carcinus maenas</i>, test split
              image{" "}
              <span className="font-mono text-[12px]">29_jpg.rf.293034dc9f76ba0a74292031fde471c9.jpg</span>,
              detected by the live model at <span className="font-mono text-[12.5px]">0.97</span> confidence
              via this site&apos;s demo. The box above is that live output, drawn to scale — not an annotation.
              One specimen in frame; no other class returned above threshold.
            </p>
            <Link
              to="/demo"
              className="border border-ink px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:bg-hover"
            >
              Run this image in the demo
            </Link>
          </figcaption>
        </figure>
      </section>

      {/* ── §2 Species index + records ── */}
      <section className="pt-14" aria-label="Species index">
        <SectionHead no="§2" title="Species index" note="3 classes · Output order as listed" />
        <DataTable
          caption="Table 1. The three classes, in the order the site presents them."
          head={["No.", "Species", "Latin", "Status", "Training labels"]}
          rows={[
            ["01", "European Green Crab", <i key="l1">Carcinus maenas</i>, <span key="s1" className="font-semibold text-alert">Invasive</span>, "2,557"],
            ["02", "Rock Crab", <i key="l2">Cancer irroratus</i>, "Native", "2,204"],
            ["03", "Jonah Crab", <i key="l3">Cancer borealis</i>, "Native", "1,869"],
          ]}
          numeric={[4]}
          mono={[0]}
          footnotes={[
            "Label counts are annotations in the merged base pool of 2,889 images before augmentation. The target species is deliberately the largest class in training: a missed green crab costs a survey more than a false alarm on a native.",
          ]}
        />

        <div className="mt-10 grid gap-6">
          {SPECIES_RECORDS.map((s) => (
            <article key={s.name} className="border border-ink bg-sheet">
              <div className="grid md:grid-cols-[260px_1fr]">
                <div className="border-b border-rule md:border-b-0 md:border-r">
                  <img src={s.img} alt={s.imgAlt} className="block aspect-[4/3] w-full object-cover" loading="lazy" />
                  <div className="px-4 py-3">
                    <h3 className="text-[17px] font-extrabold uppercase leading-tight tracking-[0.01em] text-ink">{s.name}</h3>
                    <p className="mt-1 text-[14px] text-inksoft">{s.latin}</p>
                  </div>
                </div>
                <div className="px-4 py-2 sm:px-5">
                  <FactList
                    facts={[
                      ...s.facts,
                      { label: "Status", value: s.status },
                      { label: "Model record", value: s.modelRecord, monoValue: true },
                    ]}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── §3 Method ── */}
      <section className="pt-14" aria-label="Method summary">
        <SectionHead no="§3" title="Method, in brief" note="Full record: How It Was Built" />
        <div className="grid border border-ink sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-rule p-5 sm:border-r lg:border-b-0">
            <span className="text-[11px] font-bold tracking-[0.14em] text-accent">01</span>
            <h3 className="mb-2 mt-2.5 text-[15.5px] font-extrabold uppercase tracking-[0.03em] text-ink">Dataset</h3>
            <p className="text-[13.5px] leading-relaxed text-inksoft">
              Five sources merged and re-labelled to one three-class schema:{" "}
              <span className="font-mono text-[12.5px] text-ink">2,889</span> base images,{" "}
              <span className="font-mono text-[12.5px] text-ink">6,630</span> annotations, split train /
              validation / test before any augmentation.
            </p>
          </div>
          <div className="border-b border-rule p-5 lg:border-b-0 lg:border-r">
            <span className="text-[11px] font-bold tracking-[0.14em] text-accent">02</span>
            <h3 className="mb-2 mt-2.5 text-[15.5px] font-extrabold uppercase tracking-[0.03em] text-ink">Augmentation</h3>
            <p className="text-[13.5px] leading-relaxed text-inksoft">
              Applied to the training split only — rotation, exposure and scale variants expanded it{" "}
              <span className="font-mono text-[12.5px] text-ink">5×</span> to{" "}
              <span className="font-mono text-[12.5px] text-ink">10,110</span> images. Validation and test were
              never augmented, so the scores in §0 are measured on untouched images.
            </p>
          </div>
          <div className="border-b border-rule p-5 sm:border-r sm:border-b-0">
            <span className="text-[11px] font-bold tracking-[0.14em] text-accent">03</span>
            <h3 className="mb-2 mt-2.5 text-[15.5px] font-extrabold uppercase tracking-[0.03em] text-ink">Training</h3>
            <p className="text-[13.5px] leading-relaxed text-inksoft">
              Fine-tuned on Kaggle with AdamW, effective batch{" "}
              <span className="font-mono text-[12.5px] text-ink">16</span>, input{" "}
              <span className="font-mono text-[12.5px] text-ink">576 × 576</span>. Early stopping ended the run
              at epoch <span className="font-mono text-[12.5px] text-ink">15</span>; the epoch-5 checkpoint was
              retained.
            </p>
          </div>
          <div className="p-5">
            <span className="text-[11px] font-bold tracking-[0.14em] text-accent">04</span>
            <h3 className="mb-2 mt-2.5 text-[15.5px] font-extrabold uppercase tracking-[0.03em] text-ink">Evaluation</h3>
            <p className="text-[13.5px] leading-relaxed text-inksoft">
              Best checkpoint, epoch <span className="font-mono text-[12.5px] text-ink">5</span>: validation
              mAP@50 <span className="font-mono text-[12.5px] text-ink">0.9920</span>, test mAP@50{" "}
              <span className="font-mono text-[12.5px] text-ink">0.9834</span> (author evaluation). The complete
              per-epoch table is published on the Model page — nothing is summarised away.
            </p>
          </div>
        </div>
        <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.1em]">
          <Link to="/how-it-was-built" className="text-accent hover:underline">Read the full record →</Link>
        </p>
      </section>

      {/* ── §4 Field application ── */}
      <section className="pt-14" aria-label="Field application">
        <SectionHead no="§4" title="Field application" note="MATE ROV · Invasive-species count" />
        <div className="grid border border-ink lg:grid-cols-[1.15fr_1fr]">
          <figure className="border-b border-ink bg-sheet lg:border-b-0 lg:border-r">
            <img
              src="/samples/sample-2.jpg"
              alt="ROV camera view of a pool survey grid with crabs arranged on a counting plate"
              className="block h-auto w-full"
              loading="lazy"
            />
            <figcaption className="border-t border-ink px-4 py-3 text-[12.5px] leading-relaxed text-inksoft">
              <strong className="font-semibold text-ink">FIG. 2</strong> — ROV pool survey frame,{" "}
              <strong className="font-semibold text-ink">19 labelled crabs</strong> (test split). The counting
              plate is the standard survey layout: specimens are placed on the grid, photographed once, and
              counted from the image.
            </figcaption>
          </figure>
          <div className="px-6 py-6 sm:px-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">Application note — 01</p>
            <h3 className="mb-3 mt-2.5 text-[22px] font-extrabold uppercase leading-[1.12] tracking-[0.01em] text-ink">
              Counting green crabs from an ROV
            </h3>
            <p className="mb-3 text-[15px] leading-relaxed text-inksoft">
              The MATE ROV invasive-species task is, at its core, a counting problem: how many{" "}
              <i>Carcinus maenas</i> are in the frame, and how many are something else. Done by eye, under time
              pressure, on a moving camera feed, the count drifts.
            </p>
            <p className="mb-3 text-[15px] leading-relaxed text-inksoft">
              This detector was built for exactly that frame. It returns a count for the invasive class only,
              with the two confusable natives reported separately — so a survey count of{" "}
              <span className="font-mono text-[13px] text-ink">0.97</span>-confidence detections can be logged,
              re-checked against the image, and defended afterwards. Fig. 2 is the pool version of the same
              layout the model was validated on.
            </p>
            <p className="text-[15px] leading-relaxed text-inksoft">
              The honest limit, recorded here rather than in a footnote: the model was trained and measured on
              stills like these. Murky water, partial occlusion and motion blur will cost accuracy, and the
              field numbers — not the table in §0 — are the ones that count.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
