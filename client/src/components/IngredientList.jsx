import React from "react";

const COMMON_INGREDIENTS_MS = {
  sugar: "Gula",
  "added sugar": "Gula Tambahan",
  "enriched wheat flour": "Tepung Gandum Diperkaya",
  "palm oil": "Minyak Kelapa Sawit",
  gelatin: "Gelatin",
  "rolled oats": "Oat Gulung",
  "organic rolled oats": "Oat Penuh Organik",
  "chia seeds & almonds": "Biji Chia & Badam",
  "ceylon cinnamon": "Serbuk Kayu Manis",
  "sea salt": "Garam Laut",
  "whole wheat flour": "Tepung Gandum Penuh"
};

const COMMON_REASONS_MS = {
  "listed first by weight; causes a quick blood sugar spike.":
    "Disenaraikan paling awal mengikut berat; menyebabkan lonjakan gula dalam darah dengan pantas.",
  "refined grain with less fiber than whole wheat.":
    "Bijirin halus dengan serat yang lebih rendah.",
  "higher in saturated fat; best kept moderate.":
    "Tinggi lemak tepu; lebih baik dihadkan.",
  "animal-derived thickener; source is not listed on the pack.":
    "Pemekat berasaskan haiwan; sumber tidak dinyatakan pada label.",
  "whole grain rich in soluble fiber.":
    "Bijirin penuh kaya dengan serat larut beta-glukan.",
  "high sodium content (380mg) for a small serving size.":
    "Kandungan natrium tinggi (380mg) bagi saiz hidangan kecil.",
  "good source of complex carbohydrates.":
    "Sumber karbohidrat kompleks yang baik.",
  "whole grain packed with dietary fiber and essential minerals.":
    "Bijirin penuh kaya dengan serat dan mineral penting.",
  "healthy unsaturated fats and plant-based protein.":
    "Lemak sihat tak tepu dan protein tumbuhan berkualiti.",
  "natural flavor without added sugar.":
    "Rasa manis semula jadi tanpa sebarang gula tambahan."
};

function formatIngredientName(name, language) {
  if (language !== "ms" || !name) return name;
  const lower = name.trim().toLowerCase();
  return COMMON_INGREDIENTS_MS[lower] || name;
}

function formatIngredientReason(reason, language) {
  if (language !== "ms" || !reason) return reason;
  const lower = reason.trim().toLowerCase();
  return COMMON_REASONS_MS[lower] || reason;
}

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
                    {formatIngredientName(ing.name, language)}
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
                    {formatIngredientReason(ing.reason, language)}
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
