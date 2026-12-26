import React, { useState, useEffect } from "react";
import { Header } from "./components/Header.jsx";
import { UploadBox } from "./components/UploadBox.jsx";
import { ProfilePicker } from "./components/ProfilePicker.jsx";
import { PROFILES } from "./constants.js";
import { ScanningState } from "./components/ScanningState.jsx";
import { VerdictCard } from "./components/VerdictCard.jsx";
import { SugarSpoons } from "./components/SugarSpoons.jsx";
import { AllergenBox } from "./components/AllergenBox.jsx";
import { NutritionPanel } from "./components/NutritionPanel.jsx";
import { IngredientList } from "./components/IngredientList.jsx";
import { HalalNote } from "./components/HalalNote.jsx";
import { RetakeCard } from "./components/RetakeCard.jsx";
import { Disclaimer } from "./components/Disclaimer.jsx";
import { HistoryDrawer } from "./components/HistoryDrawer.jsx";
import { analyzeLabel } from "./api.js";
import { analyzeTextIngredients, enrichAnalysisWithRules } from "./utils/rulesEngine.js";
import {
  loadPreferences,
  savePreferences,
  loadHistory,
  saveScanToHistory,
  deleteHistoryItem,
  clearHistory
} from "./utils/storage.js";
import { formatProductName } from "./i18n.js";

export default function App() {
  const [initialPrefs] = useState(() => loadPreferences());
  const [screen, setScreen] = useState("home"); // "home" | "scanning" | "results" | "retake"
  const [language, setLanguage] = useState(initialPrefs.language);
  const [profile, setProfile] = useState(initialPrefs.profile);
  const [allergies, setAllergies] = useState(initialPrefs.allergies);
  const [dietaryRules, setDietaryRules] = useState(initialPrefs.dietaryRules);
  const [healthConditions, setHealthConditions] = useState(initialPrefs.healthConditions);
  const [history, setHistory] = useState(() => loadHistory());
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [inputMode, setInputMode] = useState("photo"); // "photo" | "text"
  const [ingredientText, setIngredientText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Persist user preferences to localStorage
  useEffect(() => {
    savePreferences({ profile, allergies, dietaryRules, healthConditions, language });
  }, [profile, allergies, dietaryRules, healthConditions, language]);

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
    if (isAnalyzing) return;

    if (inputMode === "text") {
      if (!ingredientText.trim()) return;
      setError(null);
      const textResult = analyzeTextIngredients({
        text: ingredientText,
        profile,
        allergies,
        dietaryRules,
        healthConditions,
        language
      });
      setResult(textResult);
      setHistory(
        saveScanToHistory({
          result: textResult,
          profile,
          allergies,
          dietaryRules,
          healthConditions,
          sourceType: "text"
        })
      );
      setScreen("results");
      return;
    }

    if (!imageFile) return;

    setIsAnalyzing(true);
    setError(null);
    setScreen("scanning");

    try {
      const rawData = await analyzeLabel({
        imageFile,
        profile,
        allergies,
        language
      });

      const data = enrichAnalysisWithRules(rawData, {
        profile,
        allergies,
        dietaryRules,
        healthConditions
      });
      setResult(data);

      if (data.readable === false || data.confidence === "low") {
        setScreen("retake");
      } else {
        setHistory(
          saveScanToHistory({
            result: data,
            profile,
            allergies,
            dietaryRules,
            healthConditions,
            sourceType: "photo"
          })
        );
        setScreen("results");
      }
    } catch (err) {
      console.error("Analysis error:", err);
      setError({
        message: err.message || "Failed to analyze label. Please check server connection.",
        code: err.code || "UNKNOWN_ERROR"
      });
      setScreen("home");
    } finally {
      setIsAnalyzing(false);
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
          historyCount={history.length}
          onOpenHistory={() => setIsHistoryOpen(true)}
        />

        {/* Global Error Banner */}
        {error && (
          <div
            role="alert"
            className="animate-fade-in"
            style={{
              backgroundColor: "var(--red-bg)",
              color: "var(--red-text)",
              border: "1.5px solid #F5C6CB",
              padding: "16px 18px",
              borderRadius: "var(--radius-btn)",
              fontSize: "14px",
              fontWeight: 500,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              boxShadow: "0 2px 12px rgba(179, 38, 30, 0.12)"
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <span className="material-symbols-outlined text-[22px]" style={{ flexShrink: 0, marginTop: "1px" }}>
                  error
                </span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: "2px" }}>
                    {language === "ms" ? "Ralat Analisis Label" : "Label Analysis Error"}
                  </div>
                  <div>{typeof error === "string" ? error : error.message}</div>
                </div>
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
                  padding: "2px",
                  display: "flex"
                }}
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Troubleshooting Help & Quick Retry */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", paddingTop: "6px", borderTop: "1px solid rgba(179, 38, 30, 0.15)" }}>
              <div style={{ fontSize: "12px", opacity: 0.9 }}>
                {error?.code === "BACKEND_OFFLINE" || error?.code === "NETWORK_ERROR" ? (
                  <span>
                    💡 {language === "ms"
                      ? "Jalankan 'npm run dev' di terminal untuk memulakan pelayan backend & frontend serentak."
                      : "Tip: Run 'npm run dev' in terminal to run both backend & frontend together."}
                  </span>
                ) : (
                  <span>
                    💡 {language === "ms" ? "Pastikan foto jelas dan terang." : "Tip: Ensure label photo is well-lit and clear."}
                  </span>
                )}
              </div>

              {imageFile && (
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  style={{
                    backgroundColor: "var(--red-text)",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "var(--radius-pill)",
                    padding: "6px 14px",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  <span className="material-symbols-outlined text-[14px]">refresh</span>
                  <span>{language === "ms" ? "Cuba Semula" : "Retry Now"}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* 1. HOME SCREEN - Responsive Desktop & Mobile Grid */}
        {screen === "home" && (
          <main className="home-grid">
            {/* Left Column: Upload Box */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <UploadBox
                previewUrl={previewUrl}
                onImageSelected={handleImageSelected}
                onImageRemoved={handleImageRemoved}
                inputMode={inputMode}
                onInputModeChange={setInputMode}
                ingredientText={ingredientText}
                onIngredientTextChange={setIngredientText}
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
                dietaryRules={dietaryRules}
                setDietaryRules={setDietaryRules}
                healthConditions={healthConditions}
                setHealthConditions={setHealthConditions}
                language={language}
              />

              <div style={{ paddingTop: "6px" }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleAnalyze}
                  disabled={(inputMode === "photo" ? !imageFile : !ingredientText.trim()) || isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <span className="dual-ring-spinner-sm" />
                      <span>{language === "ms" ? "Sedang Menyediakan..." : "Preparing Analysis..."}</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[20px]">document_scanner</span>
                      <span>
                        {inputMode === "text"
                          ? language === "ms" ? "Analisis Teks Ramuan" : "Analyze Ingredients"
                          : language === "ms" ? "Analisis Label Sekarang" : "Analyze Food Label"}
                      </span>
                    </>
                  )}
                </button>
                {inputMode === "photo" && !imageFile && (
                  <p style={{ fontSize: "12px", color: "var(--muted)", textAlign: "center", marginTop: "8px" }}>
                    {language === "ms"
                      ? "Sila pilih atau muat naik foto label makanan terlebih dahulu."
                      : "Please upload or snap a food label photo above to begin."}
                  </p>
                )}
                {inputMode === "text" && !ingredientText.trim() && (
                  <p style={{ fontSize: "12px", color: "var(--muted)", textAlign: "center", marginTop: "8px" }}>
                    {language === "ms"
                      ? "Tampal senarai ramuan atau pilih contoh pantas di atas."
                      : "Paste an ingredient list or tap a quick preset above to begin."}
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
          <main className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px", flex: 1 }}>
            {/* Fallback Notice Banner if present */}
            {result._fallbackNotice && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 16px",
                  borderRadius: "var(--radius-btn)",
                  backgroundColor: "var(--yellow-bg)",
                  color: "var(--yellow-text)",
                  fontSize: "13px",
                  fontWeight: 500,
                  border: "1px solid #FFEBAA"
                }}
              >
                <span className="material-symbols-outlined text-[18px]">info</span>
                <span>{result._fallbackNotice}</span>
              </div>
            )}

            {/* Product Title Bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
              <div>
                <p className="text-caption" style={{ color: "var(--muted)" }}>
                  {language === "ms" ? "Produk Diimbas" : "Scanned Product"}
                </p>
                <h1 className="text-headline-md" style={{ color: "var(--text)" }}>
                  {formatProductName(result.productName, result.productNameMs, language)}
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

              {/* Right Column: Allergens & Nutrition List */}
              <div className="results-col-right">
                {/* Allergen Highlight Box */}
                <AllergenBox allergens={result.allergens} language={language} />

                {/* Nutrition Panel (with explicit 'Not Sure' for nulls) */}
                <NutritionPanel nutrition={result.nutrition} language={language} />
              </div>
            </div>

            {/* Full-Width Horizontal Ingredients Breakdown on Desktop */}
            <IngredientList ingredients={result.ingredients} language={language} />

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

      {/* Local Scan History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectEntry={(entry) => {
          const reEvaluated = enrichAnalysisWithRules(entry.result, {
            profile,
            allergies,
            dietaryRules,
            healthConditions
          });
          setResult(reEvaluated);
          setIsHistoryOpen(false);
          setScreen("results");
        }}
        onDeleteEntry={(id) => setHistory(deleteHistoryItem(id))}
        onClearAll={() => setHistory(clearHistory())}
        language={language}
      />
    </div>
  );
}
