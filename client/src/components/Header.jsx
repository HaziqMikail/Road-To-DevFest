import React from "react";

export function Header({
  language,
  setLanguage,
  onBack,
  showBack = false,
  profileLabel,
  historyCount = 0,
  onOpenHistory
}) {
  return (
    <header className="app-header">
      <div className="header-top">
        <div className="logo-group">
          {showBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label={language === "ms" ? "Kembali ke laman utama" : "Back to home"}
              className="btn-icon"
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back</span>
            </button>
          )}

          {/* Generated Label Lens Logo */}
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(31, 111, 74, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "var(--primary)"
            }}
          >
            <img
              src="/logo.png"
              alt="Label Lens Logo"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                // Fallback to SVG if image fails
                e.target.style.display = "none";
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span className="logo-text">Label Lens</span>
            <span style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 500, letterSpacing: "0.2px" }}>
              {language === "ms" ? "PENGIMBAS LABEL MAKANAN" : "FOOD LABEL SCANNER"}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {profileLabel && showBack && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                padding: "6px 14px",
                borderRadius: "var(--radius-pill)",
                backgroundColor: "var(--primary-tint)",
                color: "var(--primary)",
                fontSize: "13px",
                fontWeight: 600
              }}
            >
              <span className="material-symbols-outlined text-[16px]">person</span>
              <span>{profileLabel}</span>
            </span>
          )}

          {onOpenHistory && (
            <button
              type="button"
              className="history-trigger-btn"
              onClick={onOpenHistory}
              aria-label={language === "ms" ? "Buka sejarah imbasan" : "Open scan history"}
            >
              <span className="material-symbols-outlined text-[18px]">history</span>
              <span>{language === "ms" ? "Sejarah" : "History"}</span>
              {historyCount > 0 && <span className="history-count-badge">{historyCount}</span>}
            </button>
          )}

          <div className="lang-toggle" role="group" aria-label="Language selection">
            <button
              type="button"
              className={`lang-btn ${language === "en" ? "active" : ""}`}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${language === "ms" ? "active" : ""}`}
              onClick={() => setLanguage("ms")}
              aria-pressed={language === "ms"}
            >
              BM
            </button>
          </div>
        </div>
      </div>

      {!showBack && (
        <p style={{ color: "var(--muted)", fontSize: "16px", marginTop: "2px" }}>
          {language === "ms"
            ? "Imbas label makanan. Dapatkan rumusan jujur & peribadi."
            : "Snap a food label. Get an honest verdict."}
        </p>
      )}
    </header>
  );
}
