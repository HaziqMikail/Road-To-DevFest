import React from "react";
import { formatAllergen } from "../i18n.js";

export function AllergenBox({ allergens, language }) {
  if (!allergens) return null;

  const rawContains = language === "ms" && allergens.containsMs?.length
    ? allergens.containsMs
    : allergens.contains || [];

  const rawMayContain = language === "ms" && allergens.mayContainMs?.length
    ? allergens.mayContainMs
    : allergens.mayContain || [];

  if (rawContains.length === 0 && rawMayContain.length === 0) {
    return null;
  }

  const contains = rawContains.map((item) => formatAllergen(item, language));
  const mayContain = rawMayContain.map((item) => formatAllergen(item, language));
  const hasAllergens = contains.length > 0;

  return (
    <section aria-label="Allergen information">
      <article className={`allergen-box ${hasAllergens ? "has-allergens" : ""}`}>
        <header style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ color: hasAllergens ? "var(--red-text)" : "var(--yellow-text)" }}
            aria-hidden="true"
          >
            warning
          </span>
          <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Maklumat Alergen" : "Allergens"}
          </h2>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {contains.length > 0 && (
            <p className="text-body-md" style={{ color: "var(--text)" }}>
              <strong>{language === "ms" ? "Mengandungi: " : "Contains: "}</strong>
              {contains.join(", ")}
            </p>
          )}

          {mayContain.length > 0 && (
            <p className="text-body-md" style={{ color: "var(--muted)" }}>
              <strong>{language === "ms" ? "Mungkin mengandungi: " : "May contain: "}</strong>
              {mayContain.join(", ")}
            </p>
          )}
        </div>
      </article>
    </section>
  );
}
