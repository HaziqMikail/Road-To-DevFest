import React from "react";

export function NutritionPanel({ nutrition, language }) {
  if (!nutrition) {
    return (
      <section aria-label="Nutrition values">
        <article className="card">
          <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Nutrisi setiap hidangan" : "Nutrition per serving"}
          </h2>
          <p style={{ color: "var(--muted)", fontStyle: "italic" }}>
            {language === "ms" ? "Panel nutrisi tidak dapat dibaca." : "Nutrition panel not readable."}
          </p>
        </article>
      </section>
    );
  }

  const items = [
    {
      labelEn: "Calories",
      labelMs: "Kalori",
      val: nutrition.calories,
      unit: "kcal"
    },
    {
      labelEn: "Total fat",
      labelMs: "Jumlah lemak",
      val: nutrition.totalFatG,
      unit: "g"
    },
    {
      labelEn: "Saturated fat",
      labelMs: "Lemak tepu",
      val: nutrition.saturatedFatG,
      unit: "g"
    },
    {
      labelEn: "Sodium",
      labelMs: "Natrium / Garam",
      val: nutrition.sodiumMg,
      unit: "mg"
    },
    {
      labelEn: "Total carbs",
      labelMs: "Jumlah karbohidrat",
      val: nutrition.totalCarbsG,
      unit: "g"
    },
    {
      labelEn: "Sugars",
      labelMs: "Gula",
      val: nutrition.sugarsG,
      unit: "g",
      highlightRed: nutrition.sugarsG > 15
    },
    {
      labelEn: "Fiber",
      labelMs: "Serat",
      val: nutrition.fiberG,
      unit: "g"
    },
    {
      labelEn: "Protein",
      labelMs: "Protein",
      val: nutrition.proteinG,
      unit: "g"
    }
  ];

  return (
    <section aria-label="Nutrition values">
      <article className="card">
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Nutrisi setiap hidangan" : "Nutrition per serving"}
          </h2>
          {nutrition.servingSize && (
            <span className="text-caption tabular-nums" style={{ color: "var(--muted)" }}>
              {nutrition.servingSize}
            </span>
          )}
        </div>

        <ul className="nutrition-list">
          {items.map((item, idx) => {
            const label = language === "ms" ? item.labelMs : item.labelEn;
            const isNull = item.val === null || item.val === undefined;
            return (
              <li key={idx} className="nutrition-item">
                <span className="text-label-lg" style={{ color: "var(--text)" }}>
                  {label}
                </span>
                <span
                  className="tabular-nums"
                  style={{
                    color: item.highlightRed ? "var(--red-text)" : "var(--text)",
                    fontWeight: item.highlightRed ? 700 : 500,
                    fontSize: "15px"
                  }}
                >
                  {isNull ? (
                    <span style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "14px" }}>
                      {language === "ms" ? "tidak jelas" : "not readable"}
                    </span>
                  ) : (
                    `${item.val} ${item.unit}`
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </article>
    </section>
  );
}
