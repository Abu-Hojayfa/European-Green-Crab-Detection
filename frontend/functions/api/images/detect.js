// Cloudflare Pages Function — image detection proxy.
//
// Receives a multipart image upload from the site's own frontend,
// forwards it to the project's Roboflow Serverless Workflow, and
// returns predictions in the same shape the old Express backend used:
//   { predictions: [{x, y, width, height, confidence, class}], count, annotatedImage }
//
// Secrets (set in the Cloudflare Pages project settings, never in code):
//   ROBOFLOW_API_KEY       — Roboflow API key
//   ROBOFLOW_WORKFLOW_URL  — full serverless workflow URL

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.ROBOFLOW_API_KEY || !env.ROBOFLOW_WORKFLOW_URL) {
    return json({ error: "Detection service is not configured on the server." }, 500);
  }

  let file;
  try {
    const form = await request.formData();
    file = form.get("image");
  } catch {
    return json({ error: "Expected a multipart form upload." }, 400);
  }

  if (!file || typeof file === "string") {
    return json({ error: "No image file provided." }, 400);
  }
  if (file.type && !file.type.startsWith("image/")) {
    return json({ error: "Invalid file type. Only images are allowed." }, 400);
  }
  const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
  if (file.size > MAX_IMAGE_BYTES) {
    return json({ error: "File too large." }, 413);
  }

  try {
    const buffer = await file.arrayBuffer();
    const base64Image = arrayBufferToBase64(buffer);

    const response = await fetch(env.ROBOFLOW_WORKFLOW_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.ROBOFLOW_API_KEY}`,
      },
      body: JSON.stringify({
        inputs: { image: { type: "base64", value: base64Image } },
      }),
    });

    if (!response.ok) {
      return json({ error: "Image analysis failed." }, 502);
    }

    const data = await response.json();

    // Workflow response shape: [{ predictions: { predictions: [...] }, output_image: {...} }]
    const item = Array.isArray(data) ? data[0] : data?.outputs?.[0] || data;

    const rawPredictions = item?.predictions?.predictions || item?.predictions || [];
    const predictions = (Array.isArray(rawPredictions) ? rawPredictions : []).map((p) => ({
      x: p.x,
      y: p.y,
      width: p.width,
      height: p.height,
      confidence: p.confidence,
      class: (p.class || p.class_name || "unknown").toLowerCase(),
      ...(p.tracker_id != null ? { tracker_id: p.tracker_id } : {}),
    }));

    const rawImage = item?.output_image;
    let annotatedImage = null;
    if (rawImage) {
      const val = typeof rawImage === "object" ? rawImage.value : rawImage;
      annotatedImage = val ? (val.startsWith("data:") ? val : `data:image/jpeg;base64,${val}`) : null;
    }

    return json({ predictions, count: predictions.length, annotatedImage });
  } catch (err) {
    console.error("[detect] proxy error", err);
    return json({ error: "Internal server error." }, 500);
  }
}

export async function onRequest(context) {
  if (context.request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }
  return onRequestPost(context);
}
