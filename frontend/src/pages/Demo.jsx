import { useEffect, useRef, useState, useCallback } from "react";
import { ArrowRight, Clock } from "lucide-react";
import InputTabs from "@/components/InputTabs.jsx";
import ImageUploader from "@/components/ImageUploader.jsx";
import LocalVideoUploader from "@/components/LocalVideoUploader.jsx";
import VideoUrlForm from "@/components/VideoUrlForm.jsx";
import LoadingState from "@/components/LoadingState.jsx";
import ErrorAlert from "@/components/ErrorAlert.jsx";
import ImageResult from "@/components/ImageResult.jsx";
import VideoResult from "@/components/VideoResult.jsx";
import {
  detectImage,
  createLocalVideoJob,
  createVideoUrlJob,
  pollVideoJob,
  resultFileUrl,
} from "@/lib/api.js";

const MAX_IMAGE_SIZE   = 10 * 1024 * 1024;
const IMAGE_TIMEOUT_MS = 45_000;
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm", "video/x-m4v"];

const SAMPLES = [
  { src: "/samples/sample-1.jpg", name: "sample-1.jpg", label: "Sample 1", caption: "Sample 1 — test split · 1 European Green Crab (ground truth) · 576x576" },
  { src: "/samples/sample-2.jpg", name: "sample-2.jpg", label: "Sample 2", caption: "Sample 2 — test split · ROV pool counting frame · 19 labelled crabs" },
  { src: "/samples/sample-3.jpg", name: "sample-3.jpg", label: "Sample 3", caption: "Sample 3 — validation split · 7 crabs · Rock and Jonah only" },
];

const PRIMARY_BTN =
  "group flex w-full items-center justify-center gap-3 bg-accent px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:border disabled:border-rule disabled:bg-hover disabled:text-faint";

export default function Demo() {
  const [activeTab,       setActiveTab]       = useState("image");
  const [selectedImage,   setSelectedImage]   = useState(null);
  const [selectedVideo,   setSelectedVideo]   = useState(null);
  const [videoUrl,        setVideoUrl]        = useState("");
  const [loading,         setLoading]         = useState(false);
  const [error,           setError]           = useState("");
  const [imageResult,     setImageResult]     = useState(null);
  const [videoResult,     setVideoResult]     = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [jobStatus,       setJobStatus]       = useState("");

  const abortRef = useRef(null);

  useEffect(() => {
    if (!selectedImage) { setImagePreviewUrl(""); return; }
    const url = URL.createObjectURL(selectedImage);
    setImagePreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedImage]);

  useEffect(() => {
    if (!selectedVideo) { setVideoPreviewUrl(""); return; }
    const url = URL.createObjectURL(selectedVideo);
    setVideoPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedVideo]);

  useEffect(() => () => { if (abortRef.current) abortRef.current.abort(); }, []);

  // Keyboard shortcut (Cmd+U or Ctrl+U) to trigger upload
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.click();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const cancelPending = useCallback(() => {
    if (abortRef.current) { abortRef.current.abort(); abortRef.current = null; }
  }, []);

  const selectTab = useCallback((tab) => {
    cancelPending();
    setActiveTab(tab); setError(""); setImageResult(null);
    setVideoResult(null); setLoading(false); setJobStatus("");
  }, [cancelPending]);

  const reset = useCallback(() => {
    cancelPending();
    setError(""); setImageResult(null); setVideoResult(null);
    setLoading(false); setJobStatus("");
  }, [cancelPending]);

  const chooseImage = useCallback((file) => {
    reset();
    if (!file.type.startsWith("image/"))
      return setError(`"${file.name}" is not an image. Please upload a JPG, PNG, or WEBP file.`);
    if (file.size > MAX_IMAGE_SIZE)
      return setError(`Image too large (${(file.size/1024/1024).toFixed(1)} MB). Maximum allowed size is 10 MB.`);
    setSelectedImage(file);
  }, [reset]);

  const chooseSample = useCallback(async (sample) => {
    try {
      setError("");
      const response = await fetch(sample.src);
      if (!response.ok) throw new Error(`Could not load ${sample.label}.`);
      const blob = await response.blob();
      const file = new File([blob], sample.name, { type: blob.type || "image/jpeg" });
      selectTab("image");
      chooseImage(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the sample image.");
    }
  }, [chooseImage, selectTab]);

  const chooseVideo = useCallback((file) => {
    reset();
    if (!ALLOWED_VIDEO_TYPES.includes(file.type))
      return setError("Please choose an MP4, MOV, WebM, or M4V video.");
    setSelectedVideo(file);
  }, [reset]);

  const detect = useCallback(async () => {
    if (!selectedImage) return;
    cancelPending();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), IMAGE_TIMEOUT_MS);
    setLoading(true); setError("");
    try {
      setImageResult(await detectImage(selectedImage, controller.signal));
    } catch (err) {
      if (err?.name === "AbortError") setError("Request timed out. Please try again.");
      else setError(err instanceof Error ? err.message : "Detection failed. Please try again.");
    } finally {
      window.clearTimeout(timeout); setLoading(false); abortRef.current = null;
    }
  }, [selectedImage, cancelPending]);

  const processVideo = useCallback(async () => {
    cancelPending();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true); setError(""); setJobStatus("Uploading...");
    try {
      const job = activeTab === "local-video" && selectedVideo
        ? await createLocalVideoJob(selectedVideo, controller.signal)
        : await createVideoUrlJob(videoUrl.trim(), controller.signal);
      setJobStatus("Processing video...");
      const finalJob = await pollVideoJob(job.jobId, (u) => {
        if (u.status === "running") setJobStatus("Processing... This may take several minutes.");
      }, controller.signal);
      if (finalJob.status === "failed") setError(finalJob.error || "Video processing failed.");
      else setVideoResult(finalJob);
    } catch (err) {
      if (!(err?.name === "AbortError")) setError(err instanceof Error ? err.message : "Video processing failed.");
    } finally {
      setLoading(false); setJobStatus(""); abortRef.current = null;
    }
  }, [activeTab, selectedVideo, videoUrl, cancelPending]);

  const submitVideo = useCallback(() => {
    if (activeTab === "local-video" && !selectedVideo) return;
    if (activeTab === "video-url" && !/^https?:\/\//i.test(videoUrl.trim()))
      return setError("Enter a valid URL beginning with http:// or https://.");
    processVideo();
  }, [activeTab, selectedVideo, videoUrl, processVideo]);

  return (
    <main className="relative flex flex-1 items-start justify-center px-5 py-10 sm:px-7 lg:py-14">
      <div className="relative z-10 grid w-full max-w-4xl gap-6">

        {/* Controls Header */}
        <div className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[21px] font-extrabold uppercase leading-tight tracking-[0.02em] text-ink">
              Detector
            </h1>
            <p className="mt-1 text-[13px] text-faint">
              Select an input feed for analysis — image, video file, or video URL.
            </p>
          </div>
          <InputTabs activeTab={activeTab} onChange={selectTab} />
        </div>

        {/* Video wake-up notice */}
        {activeTab !== "image" && (
          <div className="flex items-start gap-3 border border-ink bg-sheet px-4 py-3" role="note">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <p className="text-[13px] leading-relaxed text-inksoft">
              <span className="font-semibold uppercase tracking-[0.08em] text-ink">Please note: </span>
              video tracking runs on a free-tier backend that may take around 1 minute to wake up before
              processing starts. If the first request seems slow, that is the backend starting — not a failure.
            </p>
          </div>
        )}

        {/* ── IMAGE MODE ── */}
        {activeTab === "image" && !imageResult && (
          <div className="animate-fade-in-up space-y-5">
            {/* Try a sample */}
            <div>
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">Try a sample</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SAMPLES.map((sample) => (
                  <figure key={sample.src}>
                    <button
                      type="button"
                      onClick={() => chooseSample(sample)}
                      className={`group block w-full border bg-sheet text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        selectedImage?.name === sample.name
                          ? "border-accent"
                          : "border-ink hover:border-accent"
                      }`}
                    >
                      <img src={sample.src} alt={sample.label} className="block aspect-[4/3] w-full object-cover" loading="lazy" />
                      <span className="block border-t border-rule px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink group-hover:text-accent">
                        {sample.label}
                      </span>
                    </button>
                    <figcaption className="mt-1.5 text-[12px] leading-snug text-faint">{sample.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <ImageUploader file={selectedImage} onFile={chooseImage} />
            <button
              disabled={!selectedImage || loading}
              onClick={detect}
              className={PRIMARY_BTN}
            >
              {loading ? "Detecting..." : "Initiate detection"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
          </div>
        )}

        {activeTab === "image" && imageResult && (
          <div className="animate-fade-in-up space-y-5">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
              <div>
                <h2 className="text-[17px] font-extrabold uppercase tracking-[0.02em] text-ink">Analysis complete</h2>
                <p className="mt-0.5 text-[12.5px] text-faint">Bounding boxes resolved</p>
              </div>
              <button
                onClick={() => { reset(); setSelectedImage(null); }}
                className="border border-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-hover"
              >
                Reset input
              </button>
            </div>
            <ImageResult result={imageResult} originalSrc={imagePreviewUrl} />
          </div>
        )}

        {/* ── VIDEO MODES ── */}
        {activeTab !== "image" && !videoResult && (
          <div className="animate-fade-in-up space-y-5">
            {activeTab === "local-video"
              ? <LocalVideoUploader file={selectedVideo} previewUrl={videoPreviewUrl} onFile={chooseVideo} />
              : <VideoUrlForm value={videoUrl} onChange={(v) => { setVideoUrl(v); setError(""); }} />
            }
            <button
              disabled={(activeTab === "local-video" ? !selectedVideo : !videoUrl.trim()) || loading}
              onClick={submitVideo}
              className={PRIMARY_BTN}
            >
              {loading ? "Processing..." : "Initiate tracking"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
          </div>
        )}

        {activeTab !== "image" && videoResult && (
          <div className="animate-fade-in-up space-y-5">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
              <div>
                <h2 className="text-[17px] font-extrabold uppercase tracking-[0.02em] text-ink">Tracking complete</h2>
                <p className="mt-0.5 text-[12.5px] text-faint">Video processed &amp; encoded</p>
              </div>
              <button
                onClick={() => { reset(); setSelectedVideo(null); setVideoUrl(""); }}
                className="border border-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-hover"
              >
                Reset input
              </button>
            </div>
            <VideoResult result={videoResult} videoSrc={resultFileUrl(videoResult.videoUrl)} />
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div aria-live="polite">
            <LoadingState
              message={activeTab === "image" ? "DETECTING GREEN CRABS..." : jobStatus ? jobStatus.toUpperCase() : "PROCESSING VIDEO..."}
              detail={activeTab === "image" ? "Analyzing visual data feed" : "Awaiting processing queue"}
            />
          </div>
        )}

        {/* Error */}
        {error && (
          <div aria-live="assertive">
            <ErrorAlert message={error} onRetry={activeTab === "image" ? detect : submitVideo} />
          </div>
        )}
      </div>
    </main>
  );
}
