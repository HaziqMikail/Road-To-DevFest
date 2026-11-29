import React from "react";

export function RetakeCard({ previewUrl, onRetake, onUploadOther, language }) {
  const tipsEn = [
    {
      icon: "wb_sunny",
      title: "Better light",
      desc: "Step into brighter light and tilt away from shiny glare."
    },
    {
      icon: "crop_free",
      title: "Hold flat",
      desc: "Smooth out crinkled wrappers and keep your phone steady."
    },
    {
      icon: "fit_screen",
      title: "Fill the frame",
      desc: "Move closer so the nutrition text fills most of the screen."
    }
  ];

  const tipsMs = [
    {
      icon: "wb_sunny",
      title: "Pencahayaan lebih baik",
      desc: "Beralih ke kawasan cerah dan elakkan pantulan cahaya berkilat."
    },
    {
      icon: "crop_free",
      title: "Ratakan bungkusan",
      desc: "Ratakan plastik berkedut dan pegang telefon dengan stabil."
    },
    {
      icon: "fit_screen",
      title: "Penuhi bingkai",
      desc: "Dekatkan kamera supaya teks panel nutrisi memenuhi skrin."
    }
  ];

  const tips = language === "ms" ? tipsMs : tipsEn;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Notice Card */}
      <section className="card" style={{ textAlign: "center", alignItems: "center" }}>
        {previewUrl && (
          <div
            style={{
              width: "100%",
              maxHeight: "180px",
              borderRadius: "var(--radius-sm)",
              overflow: "hidden",
              border: "1px solid var(--outline)",
              opacity: 0.85
            }}
          >
            <img
              src={previewUrl}
              alt={language === "ms" ? "Pratonton label kurang jelas" : "Unclear label preview"}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <h2 className="text-headline-md" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Kami tidak dapat membaca label ini dengan jelas." : "We couldn't read this clearly."}
          </h2>
          <p className="text-body-md" style={{ color: "var(--muted)" }}>
            {language === "ms"
              ? "Cubaan kedua biasanya berjaya! Berikut panduan yang membantu:"
              : "A quick second try usually fixes it. Here is what helps most:"}
          </p>
        </div>
      </section>

      {/* Tips Card */}
      <section className="card">
        <h3 className="text-headline-sm" style={{ color: "var(--text)" }}>
          {language === "ms" ? "Tip foto jelas" : "Quick photo tips"}
        </h3>

        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
          {tips.map((tip, idx) => (
            <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "var(--radius-pill)",
                  backgroundColor: "var(--primary-tint)",
                  color: "var(--primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {tip.icon}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span className="text-label-lg" style={{ color: "var(--text)" }}>
                  {tip.title}
                </span>
                <span className="text-body-md" style={{ color: "var(--muted)", fontSize: "14px" }}>
                  {tip.desc}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Actions */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <button type="button" className="btn-primary" onClick={onRetake}>
          <span className="material-symbols-outlined text-[20px]">photo_camera</span>
          <span>{language === "ms" ? "Ambil semula foto" : "Retake photo"}</span>
        </button>

        <button type="button" className="btn-secondary" onClick={onUploadOther}>
          <span className="material-symbols-outlined text-[20px]">upload</span>
          <span>{language === "ms" ? "Muat naik imej lain" : "Upload another image"}</span>
        </button>
      </div>
    </div>
  );
}
