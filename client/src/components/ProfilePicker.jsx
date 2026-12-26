import React from "react";
import { PROFILES, DIETARY_RULES, HEALTH_CONDITIONS } from "../constants.js";

export function ProfilePicker({
  profile,
  setProfile,
  allergies,
  setAllergies,
  dietaryRules = [],
  setDietaryRules,
  healthConditions = [],
  setHealthConditions,
  language
}) {
  const toggleItem = (list, setList, id) => {
    if (!setList) return;
    if (list.includes(id)) {
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  return (
    <section aria-labelledby="profile-heading" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
        <h2 id="profile-heading" className="text-headline-sm" style={{ color: "var(--text)" }}>
          {language === "ms" ? "Untuk siapa ini?" : "Who is this for?"}
        </h2>
        <span style={{ fontSize: "13px", color: "var(--muted)" }}>
          {language === "ms" ? "Disimpan secara automatik" : "Saved automatically"}
        </span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }} role="group" aria-label="Health profile">
        {PROFILES.map((p) => {
          const isSelected = profile === p.id;
          const label = language === "ms" ? p.labelMs : p.labelEn;
          return (
            <button
              key={p.id}
              type="button"
              className={`profile-chip ${isSelected ? "active" : ""}`}
              onClick={() => setProfile(p.id)}
              aria-pressed={isSelected}
            >
              {isSelected && (
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  check
                </span>
              )}
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Multi-select Dietary & Health Conditions */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--muted)" }}>
          {language === "ms" ? "Keutamaan Diet & Kesihatan (Pilihan):" : "Dietary & Health Filters (Optional):"}
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }} role="group" aria-label="Dietary and health filters">
          {[...DIETARY_RULES, ...HEALTH_CONDITIONS].map((item) => {
            const isDietary = DIETARY_RULES.some((d) => d.id === item.id);
            const list = isDietary ? dietaryRules : healthConditions;
            const setter = isDietary ? setDietaryRules : setHealthConditions;
            const isSelected = list.includes(item.id);
            const label = language === "ms" ? item.labelMs : item.labelEn;

            return (
              <button
                key={item.id}
                type="button"
                className={`filter-chip ${isSelected ? "active" : ""}`}
                onClick={() => toggleItem(list, setter, item.id)}
                aria-pressed={isSelected}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {isSelected ? "check_box" : "check_box_outline_blank"}
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="allergy-input-group">
        <label htmlFor="allergy-input" style={{ fontSize: "13px", fontWeight: 600, color: "var(--text)" }}>
          {language === "ms" ? "Alahan khusus (pilihan):" : "Specific allergies (optional):"}
        </label>
        <input
          id="allergy-input"
          type="text"
          className="allergy-input"
          value={allergies}
          onChange={(e) => setAllergies(e.target.value)}
          placeholder={language === "ms" ? "cth: kacang tanah, telur, susu" : "e.g., peanuts, egg, dairy, gluten"}
        />
      </div>
    </section>
  );
}
