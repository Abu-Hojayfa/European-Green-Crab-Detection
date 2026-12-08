# 🦀 Crab Vision — European Green Crab Detector

**[Live Site](https://crab-vision.pages.dev/)** · **[Live Demo](https://crab-vision.pages.dev/demo)** · **[How It Was Built](https://crab-vision.pages.dev/how-it-was-built)** · **[Model on Hugging Face](https://huggingface.co/hojayfa-sir/european-green-crab-detection)** · **[Dataset](https://huggingface.co/datasets/hojayfa-sir/European_Green_Crab)**

An AI-powered web application for detecting and counting **European green crabs** (*Carcinus maenas*) — one of the world's most damaging invasive marine species — in images, and tracking them across video. The detector is an **RF-DETR Medium** transformer fine-tuned to distinguish three crab species, built to support field researchers, environmental monitoring teams, and underwater ROV surveys (including MATE ROV invasive-species tasks).

<div style="display: flex; gap: 8px; margin-bottom: 8px; flex-wrap: wrap;">
  <img src="https://img.shields.io/badge/Task-Object_Detection-blue?style=flat-square" alt="Task">
  <img src="https://img.shields.io/badge/Framework-RF--DETR-0aa1a7?style=flat-square" alt="Framework">
  <img src="https://img.shields.io/badge/Base_Model-RF--DETR_Medium-purple?style=flat-square" alt="Base Model">
</div>

<div style="display: flex; gap: 8px; margin-bottom: 8px; flex-wrap: wrap;">
  <img src="https://img.shields.io/badge/mAP@50-99.20%25-success?style=flat-square" alt="mAP@50">
  <img src="https://img.shields.io/badge/mAP@50:95-85.90%25-orange?style=flat-square" alt="mAP@50:95">
  <img src="https://img.shields.io/badge/mAP@75-93.61%25-brightgreen?style=flat-square" alt="mAP@75">
</div>

<div style="display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap;">
  <img src="https://img.shields.io/badge/License-Apache--2.0-lightgrey?style=flat-square" alt="License">
  <img src="https://img.shields.io/badge/Training-Kaggle_GPU-informational?style=flat-square" alt="Kaggle">
  <img src="https://img.shields.io/badge/Hosting-Cloudflare_Pages-F38020?style=flat-square" alt="Cloudflare Pages">
</div>

> Metrics above are **validation-split** numbers from the training log (`metrics.csv`, best checkpoint at epoch 5). Test-split numbers are lower — see [Results](#results).

---

## What it does

- **Image analysis** — Upload a photo and get bounding boxes drawn for every detected crab, with confidence scores and a per-detection log. European green crabs are highlighted; other species are listed separately.
- **Live confidence threshold** — Adjust the minimum detection confidence with a slider; the canvas re-renders instantly with no re-upload.
- **Video tracking** — Upload a local video or provide a direct URL; a Python worker tracks each crab uniquely across frames and counts each individual once.
- **Full training story** — The site documents the whole pipeline, from dataset creation to model training: [/how-it-was-built](https://crab-vision.pages.dev/how-it-was-built).
- **Privacy-first** — Media is sent only to the project's own inference endpoint. API keys live only in server-side environment secrets, never in the frontend.

## The three classes

| Class index | Species | Notes |
| :--- | :--- | :--- |
| 0 | **Jonah Crab** (*Cancer borealis*) | Native North Atlantic species |
| 1 | **Rock Crab** (*Cancer irroratus*) | Native; easily confused with juvenile green crabs |
| 2 | **European Green Crab** (*Carcinus maenas*) | **Invasive target species** |

Class order follows `class_names.txt` in the model repo — the order the deployed model actually outputs.

---

## Results

All validation numbers are taken directly from `metrics.csv` in the [model repo](https://huggingface.co/hojayfa-sir/european-green-crab-detection) and can be checked against it. Test-split numbers come from a separate post-training evaluation by the author and are labelled as such — no test log is published in the model repo.

| Checkpoint | Split | mAP@50 | mAP@50-95 | mAP@75 |
| :--- | :--- | :--- | :--- | :--- |
| **checkpoint_best_total** (epoch 5) | Valid | **0.9920** | **0.8590** | **0.9361** |
| **checkpoint_best_total** | Test *(author eval)* | 0.9834 | 0.8147 | 0.8910 |

At the best checkpoint (epoch 5): **F1 0.9800 · Precision 0.9810 · Recall 0.9791** on the validation split.

Training was configured for 100 epochs with early stopping (patience 10). The run converged fast — the best checkpoint is from **epoch 5**, and training stopped at epoch 15. The model peaked early and did not improve after that, which is typical when fine-tuning a strong pretrained detector on a dataset of this size.

---

## How it was trained

The short version — the full, sourced walkthrough is on the site: **[How It Was Built](https://crab-vision.pages.dev/how-it-was-built)**.

### 1. Dataset creation — five sources, one COCO dataset

Five crab datasets were merged via Roboflow (project "Combined 5ds") into a single COCO-format collection, with bounding-box standardisation and train/valid/test splitting. Published as [hojayfa-sir/European_Green_Crab](https://huggingface.co/datasets/hojayfa-sir/European_Green_Crab) (CC-BY 4.0).

| Source dataset | Base images | Source |
| :--- | :--- | :--- |
| European crab | 2,364 | [Roboflow Universe](https://universe.roboflow.com/crab-detection-1wjmy/european-crab-wepdb) |
| Crab_Train | 269 | Private / archived |
| crab-detection | 126 | [Roboflow Universe](https://universe.roboflow.com/crabdetection-lagib/crab-detection-iqurg) |
| Crab | 82 | Private / archived |
| Crab Rov | 48 | Private / archived |
| **Total base pool** | **2,889 images · 6,630 objects** | 2.3 annotations/image |

Class distribution (base pool): European Green Crab 2,557 · Rock Crab 2,204 · Jonah Crab 1,869 annotations. Most images (2,405) contain a single crab; 231 dense scenes contain 10+.

### 2. Preprocessing & augmentation

- **Preprocessing:** auto-orientation (EXIF applied and stripped) and white-padded letterbox resize to **576×576**.
- **Augmentation — training split only** (validation/test left uncorrupted): rotation −15° to +15°, brightness/exposure ±15%, salt-and-pepper noise up to 2% of pixels, 20px motion blur at 45°.
- **5× expansion:** the 2,022 base training images × 5 = **10,110** training images.

| Split | Images | Share |
| :--- | :--- | :--- |
| Train | 10,110 | 92.1% |
| Validation | 578 | 5.3% |
| Test | 289 | 2.6% |
| **Total** | **10,977** | 100% |

### 3. Model & training configuration

| Setting | Value |
| :--- | :--- |
| **Base model** | RF-DETR Medium, `dinov2_windowed_small` backbone |
| **Architecture** | 300 queries · 4 decoder layers · hidden dim 256 · two-stage · Group DETR 13 |
| **Input resolution** | 576×576 |
| **Batch strategy** | Batch 4 × 4 grad-accumulation steps (effective 16) |
| **Optimizer** | AdamW (lr 1e-4, lr_encoder 1.5e-4, weight decay 1e-4) |
| **EMA** | decay 0.993, updated every step |
| **Training extras** | Multi-scale training, scale jitter, gradient clipping 0.1 |
| **Schedule** | 100 epochs planned, early stopping patience 10 — best at epoch 5, stopped at 15 |
| **Compute** | Kaggle GPU (CUDA, single device) |
| **Notebook** | [European Green Crab rf detr — Kaggle](https://www.kaggle.com/code/khatmenubuwwat/european-green-crab-rf-detr) |

Reproducibility note: no random seed was set for this run (`seed: null` in `training_config.json`), so the run is not bit-for-bit reproducible. Augmentation was applied in Roboflow before training, not in the training loop.

---

## Architecture

| Layer | Tech |
| :--- | :--- |
| **Frontend** | React + Vite + Tailwind CSS — static site on **Cloudflare Pages** (unlimited-bandwidth free tier) |
| **Image inference proxy** | Cloudflare Pages Function (`frontend/functions/`) — holds the Roboflow key server-side, forwards images to the workflow, returns predictions |
| **AI** | RF-DETR Medium served via **Roboflow Serverless Workflows** |
| **Video worker** | Node.js + Express + Python/OpenCV + `inference-sdk` (`backend/`) — frame-by-frame workflow calls with unique-crab counting |
| **Weights & data** | [Hugging Face model](https://huggingface.co/hojayfa-sir/european-green-crab-detection) · [Hugging Face dataset](https://huggingface.co/datasets/hojayfa-sir/European_Green_Crab) |

```text
/
├── frontend/               # React SPA (Vite) — the site + demo
│   ├── src/
│   │   ├── pages/          # Home, HowBuilt, Demo, Model
│   │   ├── components/     # UI components (ImageResult, VideoResult, …)
│   │   └── lib/api.js      # API client
│   ├── functions/          # Cloudflare Pages Functions (inference proxy)
│   ├── public/_redirects   # SPA routing for Cloudflare Pages
│   └── index.html
│
├── backend/                # Video processing service
│   ├── src/server.js       # Express API + in-memory video job queue
│   ├── worker/video_worker.py
│   └── Dockerfile
│
└── netlify.toml            # Legacy Netlify config (site moved to Cloudflare Pages)
```

**Why the move?** The site previously lived on Netlify's free tier, whose credit system caps effective bandwidth at ~15 GB/month, and the backend on Render's free tier, which spins down after 15 minutes idle (~1 minute cold start). Cloudflare Pages offers unlimited bandwidth on the free plan, and the image demo now runs through a Pages Function proxy to Roboflow Serverless — no always-on server to fall asleep. Video tracking still uses the `backend/` service; on free hosting it may need a minute to wake up.

---

## Run it locally

**Prerequisites:** Node.js 20+, npm 10+. For the video backend: Python 3.8+ and a Roboflow API key.

### Frontend + image demo

```bash
cd frontend
npm install
npm run dev            # Vite dev server on http://localhost:5173
```

The image demo calls `/api/images/detect` on the same origin. In production that's the Pages Function. Locally, either run the backend below (and set `VITE_API_BASE_URL=http://localhost:3001` in `frontend/.env`), or run the full Pages environment with Wrangler:

```bash
npm run build
npx wrangler pages dev dist   # set ROBOFLOW_* secrets first (see Deployment)
```

### Backend (video + local image API)

```bash
cd backend
npm install
pip install -r requirements.txt
npm run dev            # http://localhost:3001, reads backend/.env
```

`backend/.env`:

```env
# Required
ROBOFLOW_API_KEY=<your key>
ROBOFLOW_WORKFLOW_URL=https://serverless.roboflow.com/<workspace>/workflows/<workflow-id>

# Server
PORT=3001
FRONTEND_ORIGINS=http://localhost:5173

# Limits (defaults shown)
PYTHON_COMMAND=python3
MAX_IMAGE_SIZE_MB=10
MAX_VIDEO_SIZE_MB=500
VIDEO_JOB_RETENTION_HOURS=24
VIDEO_PROCESSING_TIMEOUT_MINUTES=60
```

> ⚠️ Never commit real API keys. `.env` files are in `.gitignore`. On Cloudflare, `ROBOFLOW_API_KEY` and `ROBOFLOW_WORKFLOW_URL` are set as Pages project secrets — the browser never sees them.

---

## API reference

### Image detection

```text
POST /api/images/detect
Content-Type: multipart/form-data

image: <file>          # must be image/*, max 10 MB
```

```json
{
  "predictions": [
    { "class": "european_crab", "confidence": 0.88, "x": 159, "y": 395, "width": 102, "height": 91 }
  ],
  "count": 1,
  "annotatedImage": "data:image/jpeg;base64,..."
}
```

All classes are returned — threshold filtering and highlighting happen client-side.

### Video jobs (backend service)

```text
POST /api/video-jobs/local        # multipart/form-data, video file, max 500 MB
POST /api/video-jobs/url          # JSON body { "videoUrl": "https://..." }
GET  /api/video-jobs/:jobId       # Poll: queued | running | completed | failed
GET  /health                      # { "status": "ok", ... }
```

### Use the model directly (Python)

```bash
pip install rfdetr huggingface_hub
```

```python
from huggingface_hub import hf_hub_download
from rfdetr import RFDETRMedium

weights = hf_hub_download(
    repo_id="hojayfa-sir/european-green-crab-detection",
    filename="checkpoint_best_total.pth",
)
model = RFDETRMedium(pretrain_weights=weights)

detections = model.predict("image.jpg", threshold=0.50)
# detections.class_id follows class_names.txt order:
# 0 = Jonah Crab, 1 = Rock Crab, 2 = European Green Crab
```

---

## Deployment

### Frontend — Cloudflare Pages

| Setting | Value |
| :--- | :--- |
| Root directory | `frontend` |
| Build command | `npm run build` |
| Build output | `dist` |
| Secrets | `ROBOFLOW_API_KEY`, `ROBOFLOW_WORKFLOW_URL` (for the Pages Function proxy) |
| Optional env | `VITE_VIDEO_API_BASE_URL` — base URL of the video backend service |

SPA routing is handled by `frontend/public/_redirects` (`/* /index.html 200`).

### Video backend — Docker

```bash
cd backend
docker build -t crab-vision-backend .
docker run -p 3001:3001 --env-file .env crab-vision-backend
```

---

## Limitations

Straight talk, because inflated claims help nobody:

- **The headline mAP is a validation number.** 99.2 mAP@50 is measured on the validation split during training (see `metrics.csv` on Hugging Face). Test-split figures come from the author's separate evaluation and are consistently lower (98.3 mAP@50) — expect real-world performance at or below the test numbers, not the validation ones.
- **Small, web-collected data.** 2,889 base images aggregated from five sources — only two are still public; three are private/archived, so the full merge cannot be re-audited externally. Images are mostly clear, centred specimens; performance on murky underwater/ROV footage, occluded crabs, or crabs in traps will be worse and has not been measured.
- **Three species only.** Any other crab (or crab-like object) will be forced into one of the three classes or background — there is no "unknown species" output.
- **Early peak.** The best checkpoint is epoch 5 of a 100-epoch schedule; later epochs did not generalise better on validation.
- **Video counting accuracy** depends on representative footage and the workflow's tracker. Validate results with known-quantity footage before field deployment. The video job registry is in-memory — server restarts clear queued/running jobs.

---

## Citation & attribution

**Author:** Abu Hojayfa

```bibtex
@misc{crab_rfdetr_model,
  title={Multi-Species Crab Detection with RF-DETR Medium},
  author={Abu Hojayfa},
  year={2026},
  publisher={Hugging Face},
  howpublished={\url{https://huggingface.co/hojayfa-sir/european-green-crab-detection}}
}

@misc{crab_combined_5ds,
  title={Multi-Species Crab Detection (Combined 5ds)},
  author={Abu Hojayfa},
  year={2026},
  publisher={Hugging Face},
  howpublished={\url{https://huggingface.co/datasets/hojayfa-sir/European_Green_Crab}}
}
```

## Licence

Model: Apache-2.0 · Dataset: CC-BY 4.0
