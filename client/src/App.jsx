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
        {/* Global Header */}
        <Header
          language={language}
          setLanguage={setLanguage}
          showBack={screen !== "home"}
          onBack={() => setScreen("home")}
          profileLabel={profileLabel}
        />

        {error && (
          <div
            style={{
              backgroundColor: "var(--red-bg)",
              color: "var(--red-text)",
              padding: "12px 16px",
              borderRadius: "var(--radius-btn)",
              fontSize: "14px",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <span className="material-symbols-outlined text-[20px]">error</span>
            <span>{error}</span>
          </div>
        )}

        {/* 1. HOME SCREEN */}
        {screen === "home" && (
          <main style={{ display: "flex", flexDirection: "column", gap: "24px", flex: 1 }}>
            <UploadBox
              imageFile={imageFile}
              previewUrl={previewUrl}
              onImageSelected={handleImageSelected}
              onImageRemoved={handleImageRemoved}
              language={language}
            />

            <ProfilePicker
              profile={profile}
              setProfile={setProfile}
              allergies={allergies}
              setAllergies={setAllergies}
              language={language}
            />

            <div style={{ paddingTop: "8px" }}>
              <button
                type="button"
                className="btn-primary"
                onClick={handleAnalyze}
                disabled={!imageFile}
              >
                <span className="material-symbols-outlined text-[20px]">document_scanner</span>
                <span>{language === "ms" ? "Analisis label" : "Analyze label"}</span>
              </button>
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

        {/* 4. RESULTS SCREEN */}
        {screen === "results" && result && (
          <main style={{ display: "flex", flexDirection: "column", gap: "24px", flex: 1 }}>
            {/* Scanned product name */}
            <div>
              <p className="text-caption" style={{ color: "var(--muted)" }}>
                {language === "ms" ? "Produk diimbas" : "Scanned product"}
              </p>
              <h1 className="text-headline-md" style={{ color: "var(--text)" }}>
                {result.productName || (language === "ms" ? "Label Makanan" : "Food Nutrition Label")}
              </h1>
            </div>

            {/* Verdict Card (Color + Summary + Healthier Swap + Speech) */}
            <VerdictCard verdict={result.verdict} language={language} />

            {/* Sugar Teaspoons Visualizer */}
            <SugarSpoons
              sugarsG={result.nutrition?.sugarsG}
              servingSize={result.nutrition?.servingSize}
              language={language}
            />

            {/* Allergen Highlight Box */}
            <AllergenBox allergens={result.allergens} language={language} />

            {/* Nutrition List */}
            <NutritionPanel nutrition={result.nutrition} language={language} />

            {/* Ingredients Breakdown */}
            <IngredientList ingredients={result.ingredients} language={language} />

            {/* Halal Awareness Check */}
            <HalalNote halalCheck={result.halalCheck} language={language} />

            {/* Scan Another Label Action */}
            <div style={{ paddingTop: "8px" }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  handleImageRemoved();
                  setResult(null);
                  setScreen("home");
                }}
              >
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                <span>{language === "ms" ? "Imbas label lain" : "Scan another label"}</span>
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
