import React from "react";
import { getIngredientName, getIngredientReason } from "../i18n.js";

export function IngredientList({ ingredients, language }) {
  if (!ingredients || ingredients.length === 0) {
    return null;
  }

  const badgeConfig = {
    ok: {
      className: "badge-ok",
      icon: "check_circle",
      labelEn: "OK",
      labelMs: "Baik"
    },
    caution: {
      className: "badge-caution",
      icon: "warning",
      labelEn: "Caution",
      labelMs: "Perhatian"
    },
    avoid: {
      className: "badge-avoid",
      icon: "cancel",
      labelEn: "Avoid",
      labelMs: "Elakkan"
    }
  };

  return (
    <section aria-label="Ingredient breakdown">
      <article className="card">
        <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
          {language === "ms" ? "Analisis Ramuan" : "Ingredients"}
        </h2>

        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column" }}>
          {ingredients.map((ing, idx) => {
            const level = ing.level?.toLowerCase() || "ok";
            const cfg = badgeConfig[level] || badgeConfig.ok;
            const badgeLabel = language === "ms" ? cfg.labelMs : cfg.labelEn;

            return (
              <li
                key={idx}
                style={{
                  padding: "14px 0",
                  borderBottom: idx < ingredients.length - 1 ? "1px solid var(--outline)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                  <span className="text-label-lg" style={{ color: "var(--text)" }}>
                    {getIngredientName(ing, language)}
                  </span>
                  <span className={`badge ${cfg.className}`} role="status">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {cfg.icon}
                    </span>
                    <span>{badgeLabel}</span>
                  </span>
                </div>

                {ing.reason && (
                  <p className="text-body-md" style={{ color: "var(--muted)", fontSize: "14px", lineHeight: "20px" }}>
                    {getIngredientReason(ing, language)}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </article>
    </section>
  );
}
