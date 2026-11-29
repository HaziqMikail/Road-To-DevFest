import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { analyzeLabelImage } from "./gemini.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root or server dir
dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Configure multer for memory storage, 8MB max
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 8 * 1024 * 1024 // 8 MB max
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files (JPEG, PNG, WEBP) are supported."));
    }
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "Label Lens API",
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash"
  });
});

// Primary label analysis endpoint
app.post("/api/analyze", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "Missing image file. Please upload a label photo."
      });
    }

    const { profile = "general", allergies = "", language = "en" } = req.body;

    console.log(`[API] Analyzing label: size=${req.file.size} bytes, profile=${profile}, lang=${language}`);

    const result = await analyzeLabelImage({
      imageBuffer: req.file.buffer,
      mimeType: req.file.mimetype,
      profile,
      allergies,
      language
    });

    return res.json(result);
  } catch (error) {
    console.error("[API Error]", error);
    return res.status(500).json({
      error: error.message || "Failed to analyze food label."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Label Lens server running on http://localhost:${PORT}`);
  console.log(`Gemini API Key configured: ${Boolean(process.env.GEMINI_API_KEY)}`);
  console.log(`Model: ${process.env.GEMINI_MODEL || "gemini-2.5-flash"}`);
});
