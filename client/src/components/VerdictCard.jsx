import React, { useState, useEffect } from "react";
import { getVerdictSummary, getVerdictSwap } from "../i18n.js";

export function VerdictCard({ verdict, language }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Cancel any speech synthesis on component unmount
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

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
  const summaryText = getVerdictSummary(verdict, language);
  const swapText = getVerdictSwap(verdict, language);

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
