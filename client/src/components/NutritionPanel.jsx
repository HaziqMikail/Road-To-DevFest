import React from "react";

export function NutritionPanel({ nutrition, language }) {
  if (!nutrition) {
    return (
      <section aria-label="Nutrition values">
        <article className="card">
          <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Nutrisi setiap hidangan" : "Nutrition per serving"}
          </h2>
          <div
            style={{
              padding: "12px",
              backgroundColor: "var(--yellow-bg)",
              color: "var(--yellow-text)",
              borderRadius: "var(--radius-sm)",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <span className="material-symbols-outlined text-[18px]">help_outline</span>
            <span>
              {language === "ms"
                ? "Panel nutrisi tidak dapat dibaca dengan jelas. Nilai tidak direka untuk keselamatan anda."
                : "Nutrition panel is unclear on the photo. Values are left blank for your safety."}
            </span>
          </div>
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
          {nutrition.servingSize ? (
            <span className="text-caption tabular-nums" style={{ color: "var(--muted)" }}>
              {language === "ms"
                ? nutrition.servingSize
                    .replace(/\bcups?\b/gi, "cawan")
                    .replace(/\bservings?\b/gi, "hidangan")
                    .replace(/\bpieces?\b|\bpcs\b/gi, "keping")
                    .replace(/\btablespoons?\b|\btbsp\b/gi, "sudu besar")
                    .replace(/\bteaspoons?\b|\btsp\b/gi, "sudu teh")
                    .replace(/\bbottles?\b/gi, "botol")
                    .replace(/\bbars?\b/gi, "bar")
                    .replace(/\bpacks?\b|\bpackages?\b/gi, "pek")
                : nutrition.servingSize}
            </span>
          ) : (
            <span className="text-caption" style={{ color: "var(--muted)", fontStyle: "italic" }}>
              {language === "ms" ? "Saiz hidangan: tidak pasti" : "Serving size: not sure"}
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

                {isNull ? (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      color: "var(--muted)",
                      backgroundColor: "var(--outline)",
                      padding: "2px 8px",
                      borderRadius: "var(--radius-pill)",
                      fontSize: "12px",
                      fontWeight: 500
                    }}
                  >
                    <span className="material-symbols-outlined text-[14px]">help_outline</span>
                    <span>{language === "ms" ? "Tidak pasti" : "Not sure"}</span>
                  </span>
                ) : (
                  <span
                    className="tabular-nums"
                    style={{
                      color: item.highlightRed ? "var(--red-text)" : "var(--text)",
                      fontWeight: item.highlightRed ? 700 : 600,
                      fontSize: "15px"
                    }}
                  >
                    {item.val} {item.unit}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <div style={{ fontSize: "12px", color: "var(--muted)", fontStyle: "italic", marginTop: "4px" }}>
          {language === "ms"
            ? "* 'Tidak pasti' dipaparkan apabila teks pada bungkusan kabur atau terpotong bagi mengelakkan maklumat salah."
            : "* 'Not sure' is displayed whenever text is unclear or obscured to prevent inaccurate health data."}
        </div>
      </article>
    </section>
  );
}
