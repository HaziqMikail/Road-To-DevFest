import React, { useRef, useState } from "react";

export function UploadBox({ imageFile, previewUrl, onImageSelected, onImageRemoved, language }) {
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFile = (file) => {
    setErrorMessage("");
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage(
        language === "ms"
          ? "Sila pilih fail imej yang sah (JPEG, PNG, WEBP)."
          : "Please select a valid image file (JPEG, PNG, WEBP)."
      );
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setErrorMessage(
        language === "ms"
          ? "Saiz fail melebihi 8MB. Sila pilih foto yang lebih kecil."
          : "File size exceeds 8MB. Please choose a smaller photo."
      );
      return;
    }

    onImageSelected(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <section aria-label="Upload food label">
      {/* Hidden file inputs */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: "none" }}
        onChange={(e) => e.target.files && handleFile(e.target.files[0])}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        style={{ display: "none" }}
        onChange={(e) => e.target.files && handleFile(e.target.files[0])}
      />

      {previewUrl ? (
        <div className="card" style={{ padding: "16px" }}>
          <div className="preview-wrapper">
            <img
              src={previewUrl}
              alt={language === "ms" ? "Pratonton label makanan" : "Food label preview"}
              className="preview-image"
            />
            <button
              type="button"
              className="remove-photo-btn"
              onClick={onImageRemoved}
              aria-label={language === "ms" ? "Padam foto" : "Remove photo"}
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => cameraInputRef.current?.click()}
            >
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              <span>{language === "ms" ? "Ambil semula" : "Retake"}</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="material-symbols-outlined text-[20px]">upload</span>
              <span>{language === "ms" ? "Pilih lain" : "Choose other"}</span>
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`upload-card ${isDragOver ? "drag-over" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={onDrop}
        >
          <div className="upload-icon-bubble">
            <span className="material-symbols-outlined text-[32px]">photo_camera</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
              {language === "ms" ? "Imbas nutrisi & ramuan" : "Scan nutrition & ingredients"}
            </h2>
            <p className="text-body-md" style={{ color: "var(--muted)" }}>
              {language === "ms"
                ? "Halakan kamera ke bahagian belakang bungkusan atau pilih foto dari telefon anda."
                : "Point your camera at the back of any packaged food or choose a photo from your phone."}
            </p>
          </div>

          {errorMessage && (
            <div
              style={{
                backgroundColor: "var(--red-bg)",
                color: "var(--red-text)",
                padding: "8px 12px",
                borderRadius: "var(--radius-sm)",
                fontSize: "14px"
              }}
            >
              {errorMessage}
            </div>
          )}

          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px" }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => cameraInputRef.current?.click()}
            >
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              <span>{language === "ms" ? "Ambil foto" : "Take photo"}</span>
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="material-symbols-outlined text-[20px]">upload</span>
              <span>{language === "ms" ? "Muat naik imej" : "Upload image"}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
