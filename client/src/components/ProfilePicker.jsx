import React from "react";

export const PROFILES = [
  { id: "general", labelEn: "General", labelMs: "Umum", icon: "nutrition" },
  { id: "diabetic", labelEn: "Diabetic-friendly", labelMs: "Mesra Diabetes", icon: "bloodtype" },
  { id: "child", labelEn: "Child", labelMs: "Kanak-kanak", icon: "child_care" },
  { id: "low_sodium", labelEn: "Low sodium", labelMs: "Rendah Garam", icon: "water_drop" },
  { id: "halal", labelEn: "Halal-conscious", labelMs: "Prihatin Halal", icon: "verified" },
  { id: "allergy", labelEn: "Allergies", labelMs: "Alahan", icon: "healing" }
];

export function ProfilePicker({ profile, setProfile, allergies, setAllergies, language }) {
  return (
    <section aria-labelledby="profile-heading" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h2 id="profile-heading" className="text-headline-sm" style={{ color: "var(--text)" }}>
          {language === "ms" ? "Untuk siapa ini?" : "Who is this for?"}
        </h2>
        <span style={{ fontSize: "14px", color: "var(--muted)" }}>
          {language === "ms" ? "Pilih profil kesihatan" : "Select a profile"}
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

      {profile === "allergy" && (
        <div className="allergy-input-group">
          <label htmlFor="allergy-input" style={{ fontSize: "14px", fontWeight: 600, color: "var(--text)" }}>
            {language === "ms" ? "Nyatakan alahan anda:" : "List your specific allergies:"}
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
      )}
    </section>
  );
}
