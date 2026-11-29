export async function analyzeLabel({ imageFile, profile, allergies, language }) {
  const formData = new FormData();
  formData.append("image", imageFile);
  formData.append("profile", profile || "general");
  if (allergies) {
    formData.append("allergies", allergies);
  }
  formData.append("language", language || "en");

  const response = await fetch("/api/analyze", {
    method: "POST",
    body: formData
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || `Server responded with status ${response.status}`);
  }

  return data;
}

export async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    return await res.json();
  } catch (err) {
    return { status: "offline", error: err.message };
  }
}
