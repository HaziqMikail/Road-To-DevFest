import React from "react";

export function Disclaimer({ language }) {
  return (
    <footer style={{ paddingTop: "12px", textAlign: "center" }}>
      <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "18px" }}>
        {language === "ms"
          ? "Panduan am sahaja, bukan nasihat perubatan dan bukan pengesahan halal rasmi. Sentiasa rujuk logo JAKIM dan pakar perubatan bertauliah."
          : "General guidance only, not medical advice. Not an official halal certification. Always check the official JAKIM logo and consult a health professional for medical decisions."}
      </p>
    </footer>
  );
}
