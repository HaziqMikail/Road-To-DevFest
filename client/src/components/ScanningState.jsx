import React, { useEffect, useState } from "react";

export function ScanningState({ previewUrl, onCancel, language, profileLabel }) {
  const [stepIndex, setStepIndex] = useState(0);

  const stepsEn = [
    { text: "Reading nutrition panel", percent: 35 },
    { text: "Deciphering ingredient list", percent: 65 },
    { text: "Evaluating allergens & health concerns", percent: 85 },
    { text: "Finalizing personalized verdict", percent: 95 }
  ];

  const stepsMs = [
    { text: "Membaca panel fakta nutrisi", percent: 35 },
    { text: "Mentafsir senarai ramuan", percent: 65 },
    { text: "Meneliti alergen & status ramuan", percent: 85 },
    { text: "Menyiapkan rumusan peribadi anda", percent: 95 }
  ];

  const steps = language === "ms" ? stepsMs : stepsEn;

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1800);
    return () => clearInterval(timer);
  }, [steps.length]);

  const currentStep = steps[stepIndex];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Label Preview Card with Animated Scan Line */}
      <section aria-label="Label preview being scanned">
        <div className="card" style={{ padding: "14px" }}>
          <div
            style={{
              position: "relative",
              borderRadius: "var(--radius-sm)",
              overflow: "hidden",
              backgroundColor: "var(--surface)",
              height: "280px"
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

            {/* Animated Laser Beam */}
            <div
              aria-hidden="true"
              className="animate-scan-beam"
              style={{
                position: "absolute",
                left: "12px",
                right: "12px",
                top: "0",
                height: "4px",
                borderRadius: "var(--radius-pill)",
                backgroundColor: "var(--primary)",
                boxShadow: "0 0 16px 4px rgba(31, 111, 74, 0.55)",
                pointerEvents: "none"
              }}
            />

            {/* Corner Framing Guides */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "12px",
                border: "2px solid rgba(31, 111, 74, 0.4)",
                borderRadius: "var(--radius-sm)",
                pointerEvents: "none"
              }}
            />
          </div>
        </div>
      </section>

      {/* Progress Status Card */}
      <section aria-live="polite" className="card" style={{ textAlign: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <h2 className="text-headline-md" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Sedang membaca label anda..." : "Reading your label..."}
          </h2>
          <p className="text-body-md" style={{ color: "var(--muted)" }}>
            {language === "ms"
              ? "Meneliti kandungan gula, ramuan, dan alergen mengikut profil anda."
              : "Checking sugars, ingredients, and allergens for your profile."}
          </p>
        </div>

        {/* Progress Bar */}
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
              style={{
                height: "100%",
                width: `${currentStep.percent}%`,
                borderRadius: "var(--radius-pill)",
                backgroundColor: "var(--primary)",
                transition: "width 400ms ease-out"
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "14px",
              color: "var(--muted)"
            }}
          >
            <span>{currentStep.text}</span>
            <span className="tabular-nums" style={{ color: "var(--primary)", fontWeight: 600 }}>
              {currentStep.percent}%
            </span>
          </div>
        </div>

        {onCancel && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            style={{ marginTop: "8px" }}
          >
            {language === "ms" ? "Batal" : "Cancel"}
          </button>
        )}
      </section>
    </div>
  );
}
