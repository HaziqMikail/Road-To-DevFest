import React from "react";
import { formatProductName } from "../i18n.js";

function formatTimestamp(isoString, language) {
  try {
    const date = new Date(isoString);
    return date.toLocaleString(language === "ms" ? "ms-MY" : "en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "";
  }
}

export function HistoryDrawer({
  isOpen,
  onClose,
  history,
  onSelectEntry,
  onDeleteEntry,
  onClearAll,
  language
}) {
  if (!isOpen) return null;

  const badgeColors = {
    green: { bg: "var(--green-bg)", text: "var(--green-text)", labelEn: "Green", labelMs: "Hijau" },
    yellow: { bg: "var(--yellow-bg)", text: "var(--yellow-text)", labelEn: "Yellow", labelMs: "Kuning" },
    red: { bg: "var(--red-bg)", text: "var(--red-text)", labelEn: "Red", labelMs: "Merah" }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={language === "ms" ? "Sejarah Imbasan" : "Scan History"}>
      <aside className="history-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="history-drawer-header">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span className="material-symbols-outlined text-[22px]" style={{ color: "var(--primary)" }}>
              history
            </span>
            <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
              {language === "ms" ? "Sejarah Imbasan" : "Scan History"}
            </h2>
          </div>

          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label={language === "ms" ? "Tutup sejarah" : "Close history"}
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <p className="text-caption" style={{ color: "var(--muted)" }}>
          {language === "ms"
            ? "Disimpan secara tempatan di pelayar anda. Memilih imbasan akan menilai semula mengikut profil semasa."
            : "Stored locally in your browser. Selecting a scan re-evaluates it against your current profile."}
        </p>

        <div className="history-drawer-list">
          {history.length === 0 ? (
            <div className="history-empty">
              <span className="material-symbols-outlined text-[36px]" style={{ color: "var(--muted)", opacity: 0.6 }}>
                receipt_long
              </span>
              <p className="text-body-md" style={{ color: "var(--muted)" }}>
                {language === "ms" ? "Belum ada sejarah imbasan lagi." : "No scan history yet."}
              </p>
            </div>
          ) : (
            history.map((entry) => {
              const color = entry.result?.verdict?.color?.toLowerCase() || "yellow";
              const cfg = badgeColors[color] || badgeColors.yellow;
              const title = formatProductName(
                entry.result?.productName,
                entry.result?.productNameMs,
                language
              );

              return (
                <div key={entry.id} className="history-item">
                  <button
                    type="button"
                    className="history-item-main"
                    onClick={() => onSelectEntry(entry)}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%" }}>
                      <span className="text-label-lg" style={{ color: "var(--text)", textAlign: "left" }}>
                        {title}
                      </span>
                      <span
                        style={{
                          padding: "2px 10px",
                          borderRadius: "var(--radius-pill)",
                          backgroundColor: cfg.bg,
                          color: cfg.text,
                          fontSize: "12px",
                          fontWeight: 600,
                          flexShrink: 0
                        }}
                      >
                        {language === "ms" ? cfg.labelMs : cfg.labelEn}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "var(--muted)" }}>
                      <span>{entry.sourceType === "text" ? (language === "ms" ? "Teks" : "Text") : (language === "ms" ? "Foto" : "Photo")}</span>
                      <span>•</span>
                      <span>{formatTimestamp(entry.timestamp, language)}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className="history-delete-btn"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label={language === "ms" ? "Padam item" : "Delete item"}
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {history.length > 0 && (
          <div style={{ paddingTop: "8px", borderTop: "1px solid var(--outline)" }}>
            <button type="button" className="btn-secondary" onClick={onClearAll}>
              <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
              <span>{language === "ms" ? "Kosongkan Semua Sejarah" : "Clear All History"}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
