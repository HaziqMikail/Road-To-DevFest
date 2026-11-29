import React, { useState } from "react";

const COMMON_VERDICTS_MS = {
  "added sugar is the first ingredient. 22g per serving (5.5 teaspoons).":
    "Gula tambahan adalah ramuan utama. 22g setiap hidangan (5.5 sudu teh).",
  "try plain rolled oats topped with cinnamon and fresh berries (0g added sugar).":
    "Cuba oat gulung kosong dengan serbuk kayu manis dan buah beri segar (0g gula tambahan).",
  "380mg sodium per serving approaches the daily threshold for low sodium.":
    "380mg natrium per hidangan menghampiri had harian profil rendah garam.",
  "choose unsalted whole grain crackers or plain brown rice cakes.":
    "Pilih biskut gandum tanpa garam atau kek beras perang kosong.",
  "balanced choice! high fiber (6g), low sugar (4g), no artificial additives.":
    "Pilihan seimbang! Tinggi serat (6g), rendah gula (4g), tiada perasa tiruan.",
  "this product is already a great nutritional choice!":
    "Produk ini sudah merupakan pilihan yang sihat!",
  "no swap needed; this nutritional profile is well-balanced.":
    "Tiada pertukaran diperlukan; profil pemakanan ini sudah seimbang.",
  "no swap needed":
    "Tiada pertukaran diperlukan; produk ini merupakan pilihan yang baik.",
  "no food label or readable text was found in the provided image.":
    "Tiada label makanan atau teks jelas dikesan pada foto ini.",
  "no readable food label detected in the image.":
    "Tiada label makanan yang boleh dibaca dikesan dalam foto ini.",
  "please upload a clear photo of the nutrition panel or ingredient list.":
    "Sila muat naik foto panel nutrisi atau senarai ramuan yang lebih jelas."
};

function translateText(text, language) {
  if (language !== "ms" || !text) return text;
  const lower = text.trim().toLowerCase();
  if (COMMON_VERDICTS_MS[lower]) return COMMON_VERDICTS_MS[lower];

  // Regex pattern matching for Gemini variations
  if (/no swap needed/i.test(text)) {
    return "Tiada pertukaran diperlukan; profil pemakanan ini sudah seimbang.";
  }

  // Dynamic sentence translation for balance/nutrition phrases
  let translated = text
    .replace(/Good balance of dietary fiber \((\d+g)\) and protein \((\d+g)\) with low saturated fat and moderate sodium\.?/i,
      "Keseimbangan baik antara serat diet ($1) dan protein ($2) dengan lemak tepu rendah dan natrium sederhana.")
    .replace(/Good balance of/gi, "Keseimbangan baik antara")
    .replace(/dietary fiber/gi, "serat pemakanan")
    .replace(/saturated fat/gi, "lemak tepu")
    .replace(/moderate sodium/gi, "natrium sederhana")
    .replace(/low sodium/gi, "rendah natrium")
    .replace(/high sodium/gi, "tinggi natrium")
    .replace(/high sugar/gi, "gula tinggi")
    .replace(/low sugar/gi, "gula rendah")
    .replace(/with low/gi, "dengan rendah")
    .replace(/with moderate/gi, "dengan sederhana")
    .replace(/per serving/gi, "setiap hidangan")
    .replace(/is well-balanced/gi, "adalah seimbang");

  return translated;
}

export function VerdictCard({ verdict, language }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!verdict) return null;

  const color = verdict.color?.toLowerCase() || "yellow";

  const colorConfig = {
    green: {
      cardClass: "verdict-green",
      icon: "check_circle",
      wordEn: "Green",
      wordMs: "Hijau"
    },
    yellow: {
      cardClass: "verdict-yellow",
      icon: "warning",
      wordEn: "Yellow",
      wordMs: "Kuning"
    },
    red: {
      cardClass: "verdict-red",
      icon: "stop_circle",
      wordEn: "Red",
      wordMs: "Merah"
    }
  };

  const current = colorConfig[color] || colorConfig.yellow;
  const word = language === "ms" ? current.wordMs : current.wordEn;
  const summaryText = translateText(verdict.summary, language);
  const swapText = translateText(verdict.swap, language);

  const handleReadAloud = () => {
    if (!("speechSynthesis" in window)) {
      alert(
        language === "ms"
          ? "Sintesis suara tidak disokong pada pelayar ini."
          : "Speech synthesis is not supported in this browser."
      );
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToSpeak = `${word}. ${summaryText}. ${
      swapText ? (language === "ms" ? "Cadangan gantian lebih sihat: " : "Healthier swap: ") + swapText : ""
    }`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language === "ms" ? "ms-MY" : "en-US";
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section aria-label="Health verdict" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div className={`verdict-card ${current.cardClass}`}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span className="material-symbols-outlined filled text-[36px]" aria-hidden="true">
            {current.icon}
          </span>
          <span className="text-headline-lg">{word}</span>
        </div>

        <p className="text-body-lg" style={{ fontWeight: 500 }}>
          {summaryText}
        </p>

        {swapText && (
          <div className="swap-card">
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--primary)" }}>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                swap_horiz
              </span>
              <h3 className="text-headline-sm" style={{ color: "var(--primary)" }}>
                {language === "ms" ? "Gantian lebih sihat" : "Healthier swap"}
              </h3>
            </div>
            <p className="text-body-md" style={{ color: "var(--text)", marginTop: "2px" }}>
              {swapText}
            </p>
          </div>
        )}
      </div>

      {/* Read Aloud Button */}
      <button
        type="button"
        className="btn-secondary"
        onClick={handleReadAloud}
        aria-pressed={isSpeaking}
      >
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
          {isSpeaking ? "volume_off" : "volume_up"}
        </span>
        <span>
          {isSpeaking
            ? language === "ms" ? "Hentikan bacaan" : "Stop reading"
            : language === "ms" ? "Baca dengan suara" : "Read aloud"}
        </span>
      </button>
    </section>
  );
}
