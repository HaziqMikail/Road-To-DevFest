import React from "react";

export function Header({ language, setLanguage, onBack, showBack = false, profileLabel }) {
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
          <div className="logo-icon" aria-hidden="true">
            <svg
              className="w-6 h-6"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <path d="M21 21l-4.35-4.35"></path>
              <path d="M11 8c1.8 0 3 1.2 3 3-1.8 0-3-1.2-3-3z"></path>
            </svg>
          </div>
          <span className="logo-text">Label Lens</span>
        </div>

        {profileLabel && showBack ? (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 12px",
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
        ) : (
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
        )}
      </div>

      {!showBack && (
        <p style={{ color: "var(--muted)", fontSize: "16px" }}>
          {language === "ms"
            ? "Imbas label makanan. Dapatkan rumusan jujur & peribadi."
            : "Snap a food label. Get an honest verdict."}
        </p>
      )}
    </header>
  );
}
