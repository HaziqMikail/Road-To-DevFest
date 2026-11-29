import React from "react";

const COMMON_HALAL_NOTES_MS = {
  "contains gelatin. check the jakim halal logo. this is not a halal ruling.":
    "Mengandungi gelatin. Sila periksa logo halal JAKIM rasmi. Ini bukan fatwa halal.",
  "no suspicious animal-derived additives detected.":
    "Tiada ramuan haiwan yang mencurigakan dikesan.",
  "100% plant-based ingredients.":
    "100% ramuan berasaskan tumbuhan.",
  "no food label detected in the image.":
    "Tiada label makanan dikesan dalam imej.",
  "no ingredients list is visible on the label to check for animal-derived products or alcohol":
    "Tiada senarai ramuan kelihatan pada label untuk menyemak bahan berasaskan haiwan atau alkohol.",
  "no ingredients list is visible on the label to check for animal-derived products or alcohol.":
    "Tiada senarai ramuan kelihatan pada label untuk menyemak bahan berasaskan haiwan atau alkohol."
};

function translateHalalNote(note, language) {
  if (language !== "ms" || !note) {
    return note || (language === "ms" ? "Sila semak logo halal rasmi JAKIM pada bungkusan." : "Check for the official JAKIM halal logo.");
  }
  const lower = note.trim().toLowerCase();
  if (COMMON_HALAL_NOTES_MS[lower]) return COMMON_HALAL_NOTES_MS[lower];

  if (/no ingredients list is visible/i.test(note)) {
    return "Tiada senarai ramuan kelihatan pada label untuk menyemak bahan berasaskan haiwan atau alkohol.";
  }
  if (/no suspicious animal/i.test(note)) {
    return "Tiada ramuan haiwan yang mencurigakan dikesan.";
  }
  if (/plant-based/i.test(note)) {
    return "100% ramuan berasaskan tumbuhan.";
  }

  return note;
}

export function HalalNote({ halalCheck, language }) {
  if (!halalCheck) return null;

  const noteText = translateHalalNote(halalCheck.note, language);

  return (
    <section aria-label="Halal note">
      <div
        className="card"
        style={{
          padding: "16px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: "12px",
          backgroundColor: halalCheck.needsAttention ? "var(--yellow-bg)" : "var(--surface-card)",
          borderColor: halalCheck.needsAttention ? "var(--accent)" : "var(--outline)"
        }}
      >
        <span
          className="material-symbols-outlined text-[24px]"
          style={{ color: halalCheck.needsAttention ? "var(--yellow-text)" : "var(--primary)", flexShrink: 0, marginTop: "2px" }}
          aria-hidden="true"
        >
          {halalCheck.needsAttention ? "verified" : "info"}
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <h3
            className="text-headline-sm"
            style={{
              fontSize: "16px",
              color: halalCheck.needsAttention ? "var(--yellow-text)" : "var(--primary)"
            }}
          >
            {language === "ms" ? "Status Ramuan Halal" : "Halal Awareness Check"}
          </h3>
          <p className="text-body-md" style={{ color: "var(--text)", fontSize: "14px" }}>
            {noteText}
          </p>
          {halalCheck.items && halalCheck.items.length > 0 && (
            <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "2px" }}>
              <strong>{language === "ms" ? "Ramuan disemak: " : "Items checked: "}</strong>
              {halalCheck.items.join(", ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
