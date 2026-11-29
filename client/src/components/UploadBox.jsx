import React, { useRef, useState, useEffect } from "react";

async function optimizeImageFile(file) {
  // If image is already under 2MB, no compression needed
  if (file.size <= 2 * 1024 * 1024) {
    return file;
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1920;
        let width = img.width;
        let height = img.height;

        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(file);
              return;
            }
            const cleanName = file.name.replace(/\.[^.]+$/, ".jpg");
            const optimized = new File([blob], cleanName, {
              type: "image/jpeg",
              lastModified: Date.now()
            });
            resolve(optimized);
          },
          "image/jpeg",
          0.85
        );
      };
      img.onerror = () => resolve(file);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

export function UploadBox({ previewUrl, onImageSelected, onImageRemoved, language }) {
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || "";
      const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
      const isTouch = navigator.maxTouchPoints > 0 && window.innerWidth < 800;
      setIsMobile(isMobileUA || isTouch);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleFile = async (file) => {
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

    try {
      const readyFile = await optimizeImageFile(file);
      if (readyFile.size > 8 * 1024 * 1024) {
        setErrorMessage(
          language === "ms"
            ? "Saiz fail melebihi 8MB. Sila pilih foto yang lebih kecil."
            : "File size exceeds 8MB. Please choose a smaller photo."
        );
        return;
      }
      onImageSelected(readyFile);
    } catch {
      onImageSelected(file);
    }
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

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            {isMobile && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => cameraInputRef.current?.click()}
              >
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                <span>{language === "ms" ? "Ambil semula" : "Retake"}</span>
              </button>
            )}
            <button
              type="button"
              className="btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="material-symbols-outlined text-[20px]">upload_file</span>
              <span>{language === "ms" ? "Tukar imej" : "Change image"}</span>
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
          onClick={() => {
            if (isMobile) {
              cameraInputRef.current?.click();
            } else {
              fileInputRef.current?.click();
            }
          }}
        >
          <div className="upload-icon-bubble">
            <span className="material-symbols-outlined text-[36px]">
              {isMobile ? "photo_camera" : "cloud_upload"}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h2 className="text-headline-sm" style={{ color: "var(--text)" }}>
              {isMobile
                ? language === "ms" ? "Ambil Foto Label Makanan" : "Snap a Food Label"
                : language === "ms" ? "Muat Naik Label Makanan" : "Upload Food Label"}
            </h2>
            <p className="text-body-md" style={{ color: "var(--muted)", maxWidth: "340px", margin: "0 auto" }}>
              {isMobile
                ? language === "ms"
                  ? "Halakan kamera telefon anda ke panel nutrisi & senarai ramuan."
                  : "Point your phone camera at the nutrition facts and ingredient list."
                : language === "ms"
                  ? "Seret & lepas foto label ke sini, atau klik untuk memilih fail."
                  : "Drag and drop your label photo here, or click to browse files."}
            </p>
          </div>

          {errorMessage && (
            <div
              style={{
                backgroundColor: "var(--red-bg)",
                color: "var(--red-text)",
                padding: "8px 14px",
                borderRadius: "var(--radius-sm)",
                fontSize: "14px",
                fontWeight: 500
              }}
            >
              {errorMessage}
            </div>
          )}

          <div
            style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px", marginTop: "4px" }}
            onClick={(e) => e.stopPropagation()}
          >
            {isMobile ? (
              <>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => cameraInputRef.current?.click()}
                >
                  <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                  <span>{language === "ms" ? "Buka Kamera" : "Take Photo"}</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span className="material-symbols-outlined text-[20px]">photo_library</span>
                  <span>{language === "ms" ? "Pilih dari Galeri" : "Choose from Gallery"}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn-primary"
                onClick={() => fileInputRef.current?.click()}
              >
                <span className="material-symbols-outlined text-[20px]">folder_open</span>
                <span>{language === "ms" ? "Pilih Fail Foto" : "Browse Image Files"}</span>
              </button>
            )}
            <span style={{ fontSize: "12px", color: "var(--muted)" }}>
              {language === "ms" ? "Menyokong JPEG, PNG, WEBP (maks 8MB)" : "Supports JPEG, PNG, WebP (max 8MB)"}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
