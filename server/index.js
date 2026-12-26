import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { analyzeLabelImage } from "./gemini.js";
import { enrichAnalysisWithRules } from "./rulesEngine.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root or server directory
dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Configure multer with memory storage and 8MB file size limit
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 8 * 1024 * 1024 // 8 MB max
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("UNSUPPORTED_FILE_TYPE: Only JPEG, PNG, and WebP images are supported."));
    }
  }
});

// Health check endpoint (supports both /api/health and /health)
app.get(["/api/health", "/health"], (req, res) => {
  res.json({
    status: "ok",
    app: "Label Lens API",
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "your_gemini_api_key_here"),
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
    timestamp: new Date().toISOString()
  });
});

// Middleware for multipart upload with error handling
const handleUpload = (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          error: "Photo is too large (maximum 8MB). Please choose a smaller photo.",
          code: "FILE_TOO_LARGE"
        });
      }
      return res.status(400).json({
        error: `Upload error: ${err.message}`,
        code: "UPLOAD_ERROR"
      });
    } else if (err) {
      return res.status(400).json({
        error: err.message || "Invalid file uploaded.",
        code: "INVALID_FILE"
      });
    }
    next();
  });
};

// Primary label analysis route (supports both /api/analyze and /analyze)
app.post(["/api/analyze", "/analyze"], handleUpload, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "Missing image file. Please capture or upload a food label photo.",
        code: "NO_FILE"
      });
    }

    const { profile = "general", allergies = "", language = "en" } = req.body;

    console.log(`[API /analyze] Received image: ${req.file.size} bytes (${req.file.mimetype}), profile: ${profile}, lang: ${language}`);

    // Set 35s timeout promise to prevent hanging requests
    let timer;
    const timeoutPromise = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("REQUEST_TIMEOUT: Analysis took too long. Please try again with a clearer photo.")), 35000);
    });

    const analysisPromise = analyzeLabelImage({
      imageBuffer: req.file.buffer,
      mimeType: req.file.mimetype,
      profile,
      allergies,
      language
    });

    // Prevent unhandled rejection if timeout triggers before analysis finishes
    analysisPromise.catch(() => {});

    const rawResult = await Promise.race([analysisPromise, timeoutPromise]);
    clearTimeout(timer);

    const result = enrichAnalysisWithRules(rawResult, { profile, allergies });
    return res.json(result);
  } catch (error) {
    console.error("[API Error /analyze]", error);

    const errorMessage = error.message || "";

    if (errorMessage.includes("REQUEST_TIMEOUT")) {
      return res.status(504).json({
        error: "The analysis request timed out. Please try again with a clear, well-lit photo.",
        code: "TIMEOUT"
      });
    }

    if (errorMessage.includes("429") || errorMessage.includes("RESOURCE_EXHAUSTED")) {
      return res.status(429).json({
        error: "Gemini API rate limit reached. Please wait a moment and try again.",
        code: "RATE_LIMITED"
      });
    }

    if (errorMessage.includes("API_KEY_INVALID") || errorMessage.includes("PERMISSION_DENIED")) {
      return res.status(401).json({
        error: "Invalid or unauthorized Gemini API key. Please check GEMINI_API_KEY in your server configuration.",
        code: "AUTH_ERROR"
      });
    }

    if (errorMessage.includes("502") || errorMessage.includes("Bad Gateway")) {
      return res.status(502).json({
        error: "Upstream AI gateway error. Please try again in a few moments.",
        code: "BAD_GATEWAY"
      });
    }

    if (errorMessage.includes("503") || errorMessage.includes("high demand") || errorMessage.includes("Service Unavailable")) {
      return res.status(503).json({
        error: "Gemini AI service is temporarily experiencing high traffic. Please retry in a few moments.",
        code: "SERVICE_UNAVAILABLE"
      });
    }

    return res.status(500).json({
      error: error.message || "Failed to analyze food label.",
      code: "SERVER_ERROR"
    });
  }
});

// Global unhandled error handler middleware
app.use((err, req, res, next) => {
  console.error("[Unhandled Server Error]", err);
  if (!res.headersSent) {
    res.status(500).json({
      error: "Internal server error occurred.",
      code: "INTERNAL_ERROR"
    });
  }
});

// Serve static client assets if client/dist exists (production / container)
const clientDistPath = path.resolve(__dirname, "../client/dist");
app.use(express.static(clientDistPath));

// SPA wildcard fallback (for client routes, skipping /api routes)
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  const indexPath = path.join(clientDistPath, "index.html");
  res.sendFile(indexPath, (err) => {
    if (err) next();
  });
});

// 404 handler for unmatched API routes
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found." });
});

export default app;

const isDirectRun = process.argv[1] && (process.argv[1].endsWith("server/index.js") || process.argv[1].endsWith("server\\index.js"));

if (isDirectRun && !process.env.VERCEL) {
  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Label Lens server running on http://localhost:${PORT}`);
    console.log(`Gemini Key configured: ${Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "your_gemini_api_key_here")}`);
    console.log(`Default Model: ${process.env.GEMINI_MODEL || "gemini-3.5-flash"}`);
  });

  // Ensure keepAlive timeout is longer than proxy timeout (60s) to prevent ECONNRESET/502
  server.keepAliveTimeout = 65000;
  server.headersTimeout = 66000;
}
