import React from "react";
import { getHalalNote, COMMON_INGREDIENTS_MS } from "../i18n.js";

function formatHalalItem(item, language) {
  if (language !== "ms" || !item) return item;
  const lower = item.trim().toLowerCase();
  return COMMON_INGREDIENTS_MS[lower] || item;
}

export function HalalNote({ halalCheck, language }) {
  if (!halalCheck) return null;

  const noteText = getHalalNote(halalCheck, language);
  const items = (halalCheck.items || []).map((it) => formatHalalItem(it, language));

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
          <p className="text-body-md" style={{ color: "var(--text)", fontSize: "14px", lineHeight: "21px" }}>
            {noteText}
          </p>
          {items.length > 0 && (
            <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "2px" }}>
              <strong>{language === "ms" ? "Ramuan disemak: " : "Items checked: "}</strong>
              {items.join(", ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
