export async function analyzeLabel({ imageFile, profile, allergies, language }) {
  const createFormData = () => {
    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("profile", profile || "general");
    if (allergies) {
      formData.append("allergies", allergies);
    }
    formData.append("language", language || "en");
    return formData;
  };

  const doFetch = async () => {
    return await fetch("/api/analyze", {
      method: "POST",
      body: createFormData()
    });
  };

  let response;
  try {
    response = await doFetch();
    // If we got a 502 Bad Gateway (transient proxy or restarting server), retry once after a brief pause
    if (response.status === 502) {
      console.warn("[API] Received 502 Bad Gateway. Retrying once after 1200ms...");
      await new Promise((resolve) => setTimeout(resolve, 1200));
      response = await doFetch();
    }
  } catch (netErr) {
    console.error("Network error connecting to /api/analyze:", netErr);
    const err = new Error(
      language === "ms"
        ? "Tidak dapat menyambung ke pelayan (server). Sila pastikan pelayan sedang berjalan menggunakan 'npm run dev' atau 'npm run server'."
        : "Cannot connect to server. Please verify the backend server is running with 'npm run dev' or 'npm run server'."
    );
    err.code = "NETWORK_ERROR";
    throw err;
  }

  let data = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await response.json().catch(() => null);
  } else {
    const text = await response.text().catch(() => "");
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        // Non-JSON text response (e.g. proxy HTML page)
        data = { error: null };
      }
    }
  }

  if (!response.ok) {
    const errorMsg = data?.error;
    let userMessage = "";
    let errorCode = data?.code || `HTTP_${response.status}`;

    if (response.status === 413 || data?.code === "FILE_TOO_LARGE") {
      userMessage =
        language === "ms"
          ? "Imej terlalu besar (had 8MB). Sila pilih foto yang lebih kecil."
          : "Photo is too large (maximum 8MB limit). Please select a smaller photo.";
      errorCode = "FILE_TOO_LARGE";
    } else if (response.status === 429 || data?.code === "RATE_LIMITED") {
      userMessage =
        language === "ms"
          ? "Had penggunaan Gemini dicapai sementara. Sila tunggu beberapa saat dan cuba lagi."
          : "Gemini API rate limit reached. Please wait a moment and try again.";
      errorCode = "RATE_LIMITED";
    } else if (response.status === 504 || data?.code === "TIMEOUT") {
      userMessage =
        language === "ms"
          ? "Permintaan mengambil masa terlalu lama. Sila cuba lagi dengan gambar yang lebih terang."
          : "Analysis request timed out. Please try again with a clearer, well-lit photo.";
      errorCode = "TIMEOUT";
    } else if (response.status === 502 || data?.code === "BACKEND_OFFLINE" || data?.code === "BAD_GATEWAY") {
      userMessage =
        language === "ms"
          ? "Pelayan backend tidak dapat dihubungi (502 Bad Gateway). Sila pastikan backend sedang berjalan dengan arahan 'npm run dev' atau 'npm run server'."
          : "Backend server is unreachable (502 Bad Gateway). Please make sure the backend server is running using 'npm run dev' or 'npm run server'.";
      errorCode = "BACKEND_OFFLINE";
    } else if (response.status === 503 || data?.code === "SERVICE_UNAVAILABLE") {
      userMessage =
        language === "ms"
          ? "Perkhidmatan AI Gemini sedang mengalami trafik tinggi buat sementara waktu (503). Sila cuba lagi sebentar."
          : "Gemini AI service is temporarily experiencing high traffic (503). Please retry in a few moments.";
      errorCode = "SERVICE_UNAVAILABLE";
    } else {
      userMessage =
        errorMsg ||
        (language === "ms"
          ? `Ralat pelayan (${response.status}). Sila cuba lagi.`
          : `Server error (${response.status}). Please try again.`);
    }

    const error = new Error(userMessage);
    error.code = errorCode;
    error.status = response.status;
    throw error;
  }

  return data;
}

export async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) throw new Error("Health check returned status " + res.status);
    return await res.json();
  } catch (err) {
    return { status: "offline", error: err.message };
  }
}
