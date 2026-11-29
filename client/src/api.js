export async function analyzeLabel({ imageFile, profile, allergies, language }) {
  const formData = new FormData();
  formData.append("image", imageFile);
  formData.append("profile", profile || "general");
  if (allergies) {
    formData.append("allergies", allergies);
  }
  formData.append("language", language || "en");

  let response;
  try {
    response = await fetch("/api/analyze", {
      method: "POST",
      body: formData
    });
  } catch (netErr) {
    console.error("Network error connecting to /api/analyze:", netErr);
    throw new Error(
      language === "ms"
        ? "Tidak dapat menyambung ke pelayan (server). Sila pastikan backend sedang berjalan (npm run server)."
        : "Cannot connect to server. Please verify the backend server is running (npm run server)."
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMsg = data?.error;
    if (response.status === 413 || data?.code === "FILE_TOO_LARGE") {
      throw new Error(
        language === "ms"
          ? "Imej terlalu besar (had 8MB). Sila pilih foto yang lebih kecil."
          : "Photo is too large (maximum 8MB limit). Please select a smaller photo."
      );
    }
    if (response.status === 429) {
      throw new Error(
        language === "ms"
          ? "Had penggunaan Gemini dicapai sementara. Sila tunggu beberapa saat dan cuba lagi."
          : "Gemini API rate limit reached. Please wait a moment and try again."
      );
    }
    if (response.status === 504) {
      throw new Error(
        language === "ms"
          ? "Permintaan mengambil masa terlalu lama. Sila cuba lagi dengan gambar yang lebih terang."
          : "Analysis request timed out. Please try again with a clearer, well-lit photo."
      );
    }
    throw new Error(errorMsg || `Server error (${response.status})`);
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
