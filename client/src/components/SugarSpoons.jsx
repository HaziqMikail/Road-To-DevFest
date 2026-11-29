import React from "react";

export function formatServingSize(size, language) {
  if (!size) return "";
  if (language !== "ms") return size;
  return size
    .replace(/\bcups?\b/gi, "cawan")
    .replace(/\bservings?\b/gi, "hidangan")
    .replace(/\bpieces?\b|\bpcs\b/gi, "keping")
    .replace(/\btablespoons?\b|\btbsp\b/gi, "sudu besar")
    .replace(/\bteaspoons?\b|\btsp\b/gi, "sudu teh")
    .replace(/\bbottles?\b/gi, "botol")
    .replace(/\bbars?\b/gi, "bar")
    .replace(/\bpacks?\b|\bpackages?\b/gi, "pek");
}

export function SugarSpoons({ sugarsG, servingSize, language }) {
  if (sugarsG === null || sugarsG === undefined) {
    return null;
  }

  const teaspoons = Math.round((sugarsG / 4) * 10) / 10;
  const fullSpoons = Math.floor(teaspoons);
  const remainder = teaspoons - fullSpoons;
  const hasHalfSpoon = remainder >= 0.25;

  // Spoon SVG Path
  const spoonPath = "M12 2c2.2 0 4 2.1 4 4.8 0 2.1-1.1 3.9-2.7 4.5v9.2c0 .8-.6 1.5-1.3 1.5s-1.3-.7-1.3-1.5v-9.2C9.1 10.7 8 8.9 8 6.8 8 4.1 9.8 2 12 2z";

  return (
    <section aria-label="Sugar teaspoons per serving">
      <article className="card">
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
            {language === "ms" ? "Gula setiap hidangan" : "Sugar per serving"}
          </h2>
          {servingSize && (
            <span className="text-caption tabular-nums" style={{ color: "var(--muted)" }}>
              {formatServingSize(servingSize, language)}
            </span>
          )}
        </div>

        {/* Row of amber spoon icons */}
        <div
          className="spoons-row"
          aria-label={`${teaspoons} ${language === "ms" ? "sudu teh gula" : "teaspoons of sugar"}`}
        >
          {Array.from({ length: Math.min(fullSpoons, 16) }).map((_, i) => (
            <svg
              key={`full-${i}`}
              className="spoon-icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={spoonPath} />
            </svg>
          ))}

          {hasHalfSpoon && (
            <svg className="spoon-icon" viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <clipPath id="sugar-half-spoon">
                  <rect x="0" y="0" width="12" height="24" />
                </clipPath>
              </defs>
              <path fill="var(--outline)" d={spoonPath} />
              <path fill="var(--accent)" clipPath="url(#sugar-half-spoon)" d={spoonPath} />
            </svg>
          )}

          {teaspoons === 0 && (
            <span style={{ fontSize: "14px", color: "var(--green-text)", fontWeight: 500 }}>
              {language === "ms" ? "0g gula (Bebas gula)" : "0g sugar (Sugar free)"}
            </span>
          )}
        </div>

        <p className="text-label-lg tabular-nums" style={{ color: "var(--text)" }}>
          {teaspoons}{" "}
          {language === "ms"
            ? `sudu teh setiap hidangan (${sugarsG}g gula)`
            : `teaspoons per serving (${sugarsG}g sugar)`}
        </p>
      </article>
    </section>
  );
}
