import React from "react";

const ALLERGEN_MS_MAP = {
  wheat: "gandum",
  egg: "telur",
  eggs: "telur",
  milk: "susu",
  dairy: "tenusu",
  soy: "soya",
  soybean: "kacang soya",
  soybeans: "kacang soya",
  peanut: "kacang tanah",
  peanuts: "kacang tanah",
  "tree nut": "kacang pokok",
  "tree nuts": "kacang pokok",
  almond: "badam",
  almonds: "badam",
  fish: "ikan",
  shellfish: "makanan laut bercangkerang",
  crustacean: "krustasea",
  crustaceans: "krustasea",
  sesame: "bijan",
  gluten: "gluten",
  mustard: "biji sawi",
  celery: "saderi",
  sulfites: "sulfit",
  sulphites: "sulfit"
};

function formatAllergen(name, language) {
  if (language !== "ms" || !name) return name;
  const lower = name.trim().toLowerCase();
  return ALLERGEN_MS_MAP[lower] || name;
}

export function AllergenBox({ allergens, language }) {
  if (!allergens) return null;

  const rawContains = allergens.contains || [];
  const rawMayContain = allergens.mayContain || [];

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
