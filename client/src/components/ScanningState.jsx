import React, { useEffect, useState } from "react";

export function ScanningState({ previewUrl, onCancel, language, profileLabel }) {
  const [progress, setProgress] = useState(8);
  const [tipIndex, setTipIndex] = useState(0);

  const stepsEn = [
    { text: "Detecting label & checking text clarity" },
    { text: "Reading nutrition facts & sugar content" },
    { text: "Screening ingredients, additives & allergens" },
    { text: "Tailoring personalized health verdict" }
  ];

  const stepsMs = [
    { text: "Mengesan label & menyemak kejelasan teks" },
    { text: "Membaca fakta nutrisi & kandungan gula" },
    { text: "Menyaring ramuan, aditif & alergen" },
    { text: "Menyiapkan rumusan kesihatan peribadi" }
  ];

  const tipsEn = [
    "Did you know? 4 grams of sugar equals approximately 1 level teaspoon.",
    "Reading tip: Ingredients are listed in order of weight, from highest to lowest.",
    "Health tip: Look for beta-glucan fiber in oats — it helps lower blood cholesterol.",
    "Label tip: The first 3 ingredients usually make up the vast majority of the product."
  ];

  const tipsMs = [
    "Tahukah anda? 4 gram gula bersamaan dengan kira-kira 1 sudu teh gula.",
    "Tip membaca: Ramuan disenaraikan mengikut urutan berat, daripada terbanyak kepada paling sedikit.",
    "Tip kesihatan: Serat beta-glukan dalam oat membantu merendahkan kolesterol darah.",
    "Tip label: 3 ramuan terawal biasanya membentuk sebahagian besar kandungan produk."
  ];

  const steps = language === "ms" ? stepsMs : stepsEn;
  const tips = language === "ms" ? tipsMs : tipsEn;

  useEffect(() => {
    const startTime = Date.now();
    const progressTimer = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      let target = 8;
      if (elapsed < 2) {
        target = 8 + (elapsed / 2) * 37; // 8% -> 45%
      } else if (elapsed < 5) {
        target = 45 + ((elapsed - 2) / 3) * 30; // 45% -> 75%
      } else if (elapsed < 12) {
        target = 75 + ((elapsed - 5) / 7) * 18; // 75% -> 93%
      } else {
        target = 93 + Math.min(3, ((elapsed - 12) / 10) * 3); // 93% -> 96%
      }
      setProgress(Math.min(96, Math.max(8, target)));
    }, 50);

    const tipTimer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % tips.length);
    }, 3500);

    return () => {
      clearInterval(progressTimer);
      clearInterval(tipTimer);
    };
  }, [tips.length]);

  const stepIndex = progress < 30 ? 0 : progress < 60 ? 1 : progress < 85 ? 2 : 3;
  const currentStep = steps[stepIndex];
  const roundedPercent = Math.round(progress);

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Label Preview Card with Animated Scanning Beam & Radar Pulse */}
      <section aria-label="Label preview being scanned">
        <div className="card" style={{ padding: "16px" }}>
          {/* Top Live Indicator */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px", padding: "0 4px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.5px", color: "var(--primary)" }}>
              <span className="live-pulse-dot" />
              <span>{language === "ms" ? "IMBASAN PINTAR GEMINI AI" : "AI FOOD VISION ANALYSIS"}</span>
            </div>
            <div className="dual-ring-spinner-sm" style={{ filter: "hue-rotate(90deg)" }} />
          </div>

          <div
            style={{
              position: "relative",
              borderRadius: "var(--radius-btn)",
              overflow: "hidden",
              backgroundColor: "var(--surface)",
              height: "300px"
            }}
          >
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Scanning food label"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "var(--primary-tint)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <span className="material-symbols-outlined text-[64px]" style={{ color: "var(--primary)" }}>
                  document_scanner
                </span>
              </div>
            )}

            {/* Corner Framing Guides */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "14px",
                border: "2px solid rgba(255, 255, 255, 0.75)",
                borderRadius: "var(--radius-sm)",
                pointerEvents: "none",
                zIndex: 1
              }}
            />

            {/* Profile badge overlay */}
            {profileLabel && (
              <div
                style={{
                  position: "absolute",
                  bottom: "16px",
                  left: "16px",
                  zIndex: 3,
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  color: "var(--primary)",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-pill)",
                  fontSize: "13px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}
              >
                <span className="material-symbols-outlined text-[16px]">person</span>
                <span>{profileLabel}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Progress & Live Checklist Card */}
      <section aria-live="polite" className="card" style={{ gap: "20px" }}>
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
          <div className="dual-ring-spinner" />
          <h2 className="text-headline-md" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Sedang Menganalisis Label..." : "Reading Your Label..."}
          </h2>
          <p className="text-body-md" style={{ color: "var(--muted)", fontSize: "15px" }}>
            {currentStep.text}...
          </p>
        </div>

        {/* Progress Bar with Moving Animated Stripes */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div
            role="progressbar"
            aria-valuenow={roundedPercent}
            aria-valuemin="0"
            aria-valuemax="100"
            style={{
              width: "100%",
              height: "12px",
              borderRadius: "var(--radius-pill)",
              backgroundColor: "var(--primary-tint)",
              overflow: "hidden",
              position: "relative"
            }}
          >
            <div
              className="animate-progress-stripes"
              style={{
                height: "100%",
                width: `${roundedPercent}%`,
                borderRadius: "var(--radius-pill)",
                transition: "width 100ms linear"
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "13px",
              color: "var(--muted)"
            }}
          >
            <span>{language === "ms" ? "Kemajuan analisis" : "Analysis progress"}</span>
            <span className="tabular-nums" style={{ color: "var(--primary)", fontWeight: 700 }}>
              {roundedPercent}%
            </span>
          </div>
        </div>

        {/* Step Checklist with Animated Activity Spinner on Current Step */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "12px 14px",
            backgroundColor: "var(--bg)",
            borderRadius: "var(--radius-btn)",
            border: "1px solid var(--outline)"
          }}
        >
          {steps.map((st, i) => {
            const isDone = i < stepIndex;
            const isCurrent = i === stepIndex;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "14px",
                  color: isDone ? "var(--green-text)" : isCurrent ? "var(--text)" : "var(--muted)",
                  fontWeight: isCurrent ? 600 : 400,
                  opacity: isDone || isCurrent ? 1 : 0.6,
                  transition: "color 200ms ease, opacity 200ms ease"
                }}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${isCurrent ? "animate-spin" : ""}`}
                  style={{
                    color: isDone ? "var(--green-text)" : isCurrent ? "var(--primary)" : "var(--muted)"
                  }}
                >
                  {isDone ? "check_circle" : isCurrent ? "progress_activity" : "radio_button_unchecked"}
                </span>
                <span>{st.text}</span>
              </div>
            );
          })}
        </div>

        {/* Rotating Health Tip */}
        <div
          style={{
            padding: "10px 14px",
            borderRadius: "var(--radius-btn)",
            backgroundColor: "var(--yellow-bg)",
            color: "var(--yellow-text)",
            fontSize: "13px",
            lineHeight: "18px",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          <span className="material-symbols-outlined text-[18px]" style={{ flexShrink: 0 }}>
            lightbulb
          </span>
          <span>{tips[tipIndex]}</span>
        </div>

        {onCancel && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            style={{ minHeight: "44px" }}
          >
            {language === "ms" ? "Batal" : "Cancel"}
          </button>
        )}
      </section>
    </div>
  );
}
