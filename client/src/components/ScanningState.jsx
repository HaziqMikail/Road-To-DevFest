import React, { useEffect, useState } from "react";

export function ScanningState({ previewUrl, onCancel, language, profileLabel }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  const stepsEn = [
    { text: "Detecting label & checking text clarity", percent: 25 },
    { text: "Reading nutrition facts & sugar content", percent: 55 },
    { text: "Screening ingredients, additives & allergens", percent: 80 },
    { text: "Tailoring personalized health verdict", percent: 95 }
  ];

  const stepsMs = [
    { text: "Mengesan label & menyemak kejelasan teks", percent: 25 },
    { text: "Membaca fakta nutrisi & kandungan gula", percent: 55 },
    { text: "Menyaring ramuan, aditif & alergen", percent: 80 },
    { text: "Menyiapkan rumusan kesihatan peribadi", percent: 95 }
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
    const stepTimer = setInterval(() => {
      setStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2000);

    const tipTimer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % tips.length);
    }, 3500);

    return () => {
      clearInterval(stepTimer);
      clearInterval(tipTimer);
    };
  }, [steps.length, tips.length]);

  const currentStep = steps[stepIndex];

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

            {/* Subtle dark tint to make scan beam pop */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(31, 41, 51, 0.25)",
                pointerEvents: "none"
              }}
            />

            {/* Glowing Laser Scan Beam */}
            <div
              aria-hidden="true"
              className="animate-scan-beam"
              style={{
                position: "absolute",
                left: "8px",
                right: "8px",
                top: "0",
                height: "4px",
                borderRadius: "var(--radius-pill)",
                backgroundColor: "#2ECC71",
                boxShadow: "0 0 20px 6px rgba(46, 204, 113, 0.75), 0 0 40px 12px rgba(31, 111, 74, 0.5)",
                pointerEvents: "none",
                zIndex: 2
              }}
            />

            {/* Trailing Laser Glow Sweep */}
            <div
              aria-hidden="true"
              className="animate-laser-sweep"
              style={{
                position: "absolute",
                left: "8px",
                right: "8px",
                top: "0",
                height: "40px",
                background: "linear-gradient(180deg, rgba(46, 204, 113, 0.35) 0%, rgba(46, 204, 113, 0) 100%)",
                pointerEvents: "none",
                zIndex: 2
              }}
            />

            {/* Center Focus Reticle / Crosshair */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "44px",
                height: "44px",
                border: "1.5px dashed rgba(255, 255, 255, 0.7)",
                borderRadius: "50%",
                pointerEvents: "none",
                zIndex: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "#2ECC71",
                  boxShadow: "0 0 10px #2ECC71"
                }}
              />
            </div>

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

        {/* Progress Bar with Shimmer Animation */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div
            role="progressbar"
            aria-valuenow={currentStep.percent}
            aria-valuemin="0"
            aria-valuemax="100"
            style={{
              width: "100%",
              height: "10px",
              borderRadius: "var(--radius-pill)",
              backgroundColor: "var(--primary-tint)",
              overflow: "hidden"
            }}
          >
            <div
              className="animate-progress-shimmer"
              style={{
                height: "100%",
                width: `${currentStep.percent}%`,
                borderRadius: "var(--radius-pill)",
                transition: "width 500ms cubic-bezier(0.4, 0, 0.2, 1)"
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
              {currentStep.percent}%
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
