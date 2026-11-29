import React, { useState, useEffect } from "react";
import { Header } from "./components/Header.jsx";
import { UploadBox } from "./components/UploadBox.jsx";
import { ProfilePicker, PROFILES } from "./components/ProfilePicker.jsx";
import { ScanningState } from "./components/ScanningState.jsx";
import { VerdictCard } from "./components/VerdictCard.jsx";
import { SugarSpoons } from "./components/SugarSpoons.jsx";
import { AllergenBox } from "./components/AllergenBox.jsx";
import { NutritionPanel } from "./components/NutritionPanel.jsx";
import { IngredientList } from "./components/IngredientList.jsx";
import { HalalNote } from "./components/HalalNote.jsx";
import { RetakeCard } from "./components/RetakeCard.jsx";
import { Disclaimer } from "./components/Disclaimer.jsx";
import { analyzeLabel } from "./api.js";

export default function App() {
  const [screen, setScreen] = useState("home"); // "home" | "scanning" | "results" | "retake"
  const [language, setLanguage] = useState("en");
  const [profile, setProfile] = useState("general");
  const [allergies, setAllergies] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Clean up object URLs
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleImageSelected = (file) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);
  };

  const handleImageRemoved = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(null);
    setPreviewUrl(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;

    setError(null);
    setScreen("scanning");

    try {
      const data = await analyzeLabel({
        imageFile,
        profile,
        allergies,
        language
      });

      setResult(data);

      if (data.readable === false || data.confidence === "low") {
        setScreen("retake");
      } else {
        setScreen("results");
      }
    } catch (err) {
      console.error("Analysis error:", err);
      setError(err.message || "Failed to analyze label. Please check server connection.");
      setScreen("home");
    }
  };

  const currentProfileObj = PROFILES.find((p) => p.id === profile);
  const profileLabel = language === "ms" ? currentProfileObj?.labelMs : currentProfileObj?.labelEn;

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {/* Global Header with Logo & EN/BM Switch */}
        <Header
          language={language}
          setLanguage={setLanguage}
          showBack={screen !== "home"}
          onBack={() => setScreen("home")}
          profileLabel={profileLabel}
        />

        {/* Global Error Banner */}
        {error && (
          <div
            role="alert"
            style={{
              backgroundColor: "var(--red-bg)",
              color: "var(--red-text)",
              border: "1px solid #F5C6CB",
              padding: "14px 18px",
              borderRadius: "var(--radius-btn)",
              fontSize: "14px",
              fontWeight: 500,
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "12px",
              boxShadow: "0 2px 8px rgba(179, 38, 30, 0.12)"
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
              <span className="material-symbols-outlined text-[22px]" style={{ flexShrink: 0, marginTop: "1px" }}>
                error
              </span>
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              aria-label="Dismiss error"
              style={{
                background: "none",
                border: "none",
                color: "var(--red-text)",
                cursor: "pointer",
                padding: "2px"
              }}
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        )}

        {/* 1. HOME SCREEN - Responsive Desktop & Mobile Grid */}
        {screen === "home" && (
          <main className="home-grid">
            {/* Left Column: Upload Box */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <UploadBox
                imageFile={imageFile}
                previewUrl={previewUrl}
                onImageSelected={handleImageSelected}
                onImageRemoved={handleImageRemoved}
                language={language}
              />
            </div>

            {/* Right Column: Profile Picker & Analyze Action */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <ProfilePicker
                profile={profile}
                setProfile={setProfile}
                allergies={allergies}
                setAllergies={setAllergies}
                language={language}
              />

              <div style={{ paddingTop: "6px" }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleAnalyze}
                  disabled={!imageFile}
                >
                  <span className="material-symbols-outlined text-[20px]">document_scanner</span>
                  <span>{language === "ms" ? "Analisis Label Sekarang" : "Analyze Food Label"}</span>
                </button>
                {!imageFile && (
                  <p style={{ fontSize: "12px", color: "var(--muted)", textAlign: "center", marginTop: "8px" }}>
                    {language === "ms"
                      ? "Sila pilih atau muat naik foto label makanan terlebih dahulu."
                      : "Please upload or snap a food label photo above to begin."}
                  </p>
                )}
              </div>
            </div>
          </main>
        )}

        {/* 2. SCANNING / LOADING SCREEN */}
        {screen === "scanning" && (
          <ScanningState
            previewUrl={previewUrl}
            onCancel={() => setScreen("home")}
            language={language}
            profileLabel={profileLabel}
          />
        )}

        {/* 3. RETAKE SCREEN */}
        {screen === "retake" && (
          <RetakeCard
            previewUrl={previewUrl}
            onRetake={() => {
              handleImageRemoved();
              setScreen("home");
            }}
            onUploadOther={() => {
              handleImageRemoved();
              setScreen("home");
            }}
            language={language}
          />
        )}

        {/* 4. RESULTS SCREEN - Responsive 2-Column Desktop Grid */}
        {screen === "results" && result && (
          <main style={{ display: "flex", flexDirection: "column", gap: "24px", flex: 1 }}>
            {/* Product Title Bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
              <div>
                <p className="text-caption" style={{ color: "var(--muted)" }}>
                  {language === "ms" ? "Produk Diimbas" : "Scanned Product"}
                </p>
                <h1 className="text-headline-md" style={{ color: "var(--text)" }}>
                  {result.productName || (language === "ms" ? "Label Makanan" : "Food Nutrition Label")}
                </h1>
              </div>

              {result.confidence && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: result.confidence === "high" ? "var(--green-bg)" : "var(--yellow-bg)",
                    color: result.confidence === "high" ? "var(--green-text)" : "var(--yellow-text)",
                    fontSize: "12px",
                    fontWeight: 600
                  }}
                >
                  <span className="material-symbols-outlined text-[14px]">
                    {result.confidence === "high" ? "verified" : "help_outline"}
                  </span>
                  <span>
                    {language === "ms"
                      ? result.confidence === "high" ? "Keyakinan Tinggi" : "Kurang Jelas"
                      : result.confidence === "high" ? "High Confidence" : "Partial Clarity"}
                  </span>
                </span>
              )}
            </div>

            {/* Results Responsive Layout */}
            <div className="results-grid">
              {/* Left Column: Verdict, Healthier Swap, Sugar Spoons */}
              <div className="results-col-left">
                {/* Verdict Card */}
                <VerdictCard verdict={result.verdict} language={language} />

                {/* Sugar Teaspoon Visualizer */}
                <SugarSpoons
                  sugarsG={result.nutrition?.sugarsG}
                  servingSize={result.nutrition?.servingSize}
                  language={language}
                />

                {/* Halal Awareness Check */}
                <HalalNote halalCheck={result.halalCheck} language={language} />
              </div>

              {/* Right Column: Allergens, Nutrition List, Ingredient Breakdown */}
              <div className="results-col-right">
                {/* Allergen Highlight Box */}
                <AllergenBox allergens={result.allergens} language={language} />

                {/* Nutrition Panel (with explicit 'Not Sure' for nulls) */}
                <NutritionPanel nutrition={result.nutrition} language={language} />

                {/* Flagged Ingredients List */}
                <IngredientList ingredients={result.ingredients} language={language} />
              </div>
            </div>

            {/* Scan Another Label Action Button */}
            <div style={{ paddingTop: "12px", display: "flex", justifyContent: "center" }}>
              <button
                type="button"
                className="btn-secondary"
                style={{ maxWidth: "360px" }}
                onClick={() => {
                  handleImageRemoved();
                  setResult(null);
                  setScreen("home");
                }}
              >
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                <span>{language === "ms" ? "Imbas Label Lain" : "Scan Another Food Label"}</span>
              </button>
            </div>
          </main>
        )}

        {/* Global Footer Disclaimer */}
        <Disclaimer language={language} />
      </div>
    </div>
  );
}
