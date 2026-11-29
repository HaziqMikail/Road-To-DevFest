# Label Lens 🔍🥗

> **Snap a food label. Get an honest verdict.**  
> *A personalized, bilingual food label scanner powered by Google Gemini and deployed on Google Cloud Run for the Road-To-DevFest George Town 2026 Buildathon.*

---

## 🌐 Live Production Deployment

- **Live Application (Google Cloud Run):** [https://label-lens-308423011085.asia-southeast1.run.app/](https://label-lens-308423011085.asia-southeast1.run.app/)
- **API Health Endpoint:** [https://label-lens-308423011085.asia-southeast1.run.app/api/health](https://label-lens-308423011085.asia-southeast1.run.app/api/health)
- **Walkthrough Video:** `Demo.mp4` (Full interactive demo walkthrough included in the repository root)
- **Sample Test Label:** `demo_label.jpg` (High-resolution nutritional facts label for testing)

---

## 1. Problem Statement

Food nutrition labels in Malaysia are small, crowded, printed in chemical jargon, and split between English and Bahasa Melayu. Everyday consumers—especially parents, elderly individuals, people managing diabetes or high blood pressure, and shoppers with halal or allergy constraints—cannot quickly tell if an item is safe or healthy.

1. **High Diabetes & Sodium Prevalence:** Over 1 in 5 Malaysian adults live with diabetes. Front-of-pack claims ("High Calcium", "Natural") often conceal over 20 grams of added sugars per serving.
2. **Hidden Jargon:** Animal-derived thickeners (e.g., non-plant E471, unverified gelatin) and subtle allergens are buried in fine print.
3. **Friction of Existing Apps:** Traditional barcode apps require tedious lookups that frequently lack local Malaysian grocery data, require account creation, or bombard users with ads.

**Label Lens solves this in under 5 seconds:** Take a picture, pick your health profile, and get an honest, plain-language Green / Yellow / Red verdict.

---

## 2. Key Features

### Feature 1: Multimodal Scan & Ingredient Breakdown
- **Direct Vision AI:** Gemini reads label images directly without an error-prone separate OCR pipeline.
- **Nutritional Extraction:** Captures serving size, calories, fat, saturated fat, sodium, carbs, fiber, and sugars.
- **Flagged Ingredients:** Categorizes ingredients into color-coded badges with plain-language explanations:
  - **Baik (OK):** Wholesome, complex whole foods (e.g., rolled oats, chia seeds).
  - **Perhatian (Caution):** Refined grains, high saturated fats, or unspecified thickeners.
  - **Elakkan (Avoid):** Added sugars listed in top ingredients, excessive sodium, or artificial dyes.
- **Strict Anti-Hallucination Rule:** If text is blurry or cut off, the app explicitly displays *"Tidak pasti / Not sure"* rather than guessing numbers.

### Feature 2: Personalized Verdict, Visual Sugar Spoons & Halal Awareness
- **Health Profiles:** Tailored for **General**, **Diabetic-friendly**, **Child**, **Low Sodium**, **Halal-conscious**, and **Allergies** (with custom allergen input).
- **Honest Verdict & Healthier Swap:** Color-coded card (Green / Yellow / Red) paired with a concise explanation and a practical, healthier alternative swap.
- **Visual Sugar Spoons:** Translates abstract sugar grams into visual physical amber teaspoons (4 grams = 1 level teaspoon).
- **Halal Ingredient Awareness:** Flags animal-derived ingredients and prompts checking for official JAKIM halal certification (clarified as guidance, not a fatwa).
- **Instant Bilingual Switch (EN <-> BM):** Symmetrical bilingual schema ensures toggling between English and Bahasa Melayu is instantaneous, natural, and free of mixed-language ("no rojak") text.
- **Accessibility:** One-tap browser speech synthesis (*"Baca dengan suara / Read Aloud"*) for visually impaired or elderly shoppers.

---

## 3. Google Cloud Run Architecture

Label Lens is containerized using a high-efficiency multi-stage `Dockerfile` and deployed globally on **Google Cloud Run**:

```
                       +-----------------------------------------------+
                       |           Google Cloud Run Container          |
                       |       Region: asia-southeast1 (Singapore)     |
                       |                                               |
  Browser Request ---> |  Express Unified Server (Port 8080)           |
                       |  ├── /api/analyze  ---> Gemini Vision AI API  |
                       |  ├── /api/health   ---> Server Health Check   |
                       |  └── /*            ---> Serves client/dist    |
                       +-----------------------------------------------+
```

### Why Google Cloud Run?
1. **Google Ecosystem Synergy:** Native integration with Google Cloud Build, Google AI Studio, and Gemini Flash models.
2. **High-Resolution Photo Uploads (32 MB Limit):** Unlike traditional serverless platforms capped at 4.5 MB, Cloud Run supports up to 32 MB request payloads, effortlessly accepting raw 12MP/48MP smartphone camera photos.
3. **Low Latency:** Hosted in `asia-southeast1` (Singapore) providing sub-30ms latency for Malaysian shoppers.
4. **Instant Zero-to-One Autoscaling:** Scales to zero when idle for minimal resource consumption and scales up instantly on traffic spikes.

---

## 4. Local Development Guide

### Prerequisites
- Node.js >= 20.x (Node 22 recommended)
- A Google AI Studio Gemini API key ([aistudio.google.com](https://aistudio.google.com))

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/HaziqMikail/Road-To-DevFest.git
cd Road-To-DevFest

# Install dependencies for root, server, and client
npm run install:all
```

### 2. Configure Environment Variables
Create a `.env` file in the project root:
```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash
PORT=3001
```

*(Note: If `GEMINI_API_KEY` is omitted, Label Lens automatically operates in a realistic reference demo mode for all health profiles).*

### 3. Start Development Server
```bash
npm run dev
```
- Frontend runs on: `http://localhost:5173`
- Backend API runs on: `http://localhost:3001`
- Vite automatically proxies `/api` requests to the Express server.

### 4. Build for Production
```bash
npm run build
```

---

## 5. Deploying to Google Cloud Run

### Option A: Using Google Cloud Console (Continuous Deployment)
1. In [Google Cloud Run Console](https://console.cloud.google.com/run), click **Create Service**.
2. Select **Continuously deploy from a repository** and connect your GitHub repo.
3. Build Type: **Dockerfile** (located at `/Dockerfile`).
4. Configuration:
   - **Service name:** `label-lens`
   - **Region:** `asia-southeast1`
   - **Authentication:** Check **Allow unauthenticated invocations**.
5. Under **Containers -> Variables & Secrets**, add:
   - `GEMINI_API_KEY`: *(your Gemini API key)*
   - `GEMINI_MODEL`: `gemini-3.5-flash`
6. Click **Create**.

### Option B: Using Google Cloud Shell
```bash
gcloud run deploy label-lens \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY="your_api_key",GEMINI_MODEL="gemini-3.5-flash"
```

---

## 6. Project Structure

```
Road-To-DevFest/
├── Dockerfile              # Multi-stage production container for Cloud Run
├── .dockerignore           # Lean container build filter
├── vercel.json             # Optional Vercel serverless configuration
├── package.json            # Root configuration & scripts
├── demo_label.jpg          # Sample nutrition label image
├── Demo.mp4                # Complete walkthrough demo recording
├── api/
│   └── index.js            # Serverless entrypoint
├── server/
│   ├── index.js            # Express app, multipart upload & static serving
│   ├── gemini.js           # Gemini API caller, multi-model fallback & prompts
│   └── schema.js           # Strict bilingual structured output schema
└── client/
    ├── index.html          # HTML5 entry with Inter & Poppins typography
    ├── vite.config.js      # Vite build config & proxy
    └── src/
        ├── main.jsx        # React root mounting
        ├── App.jsx         # Primary app state machine & responsive grid
        ├── styles.css      # Design system & responsive styles
        ├── constants.js    # Health profile definitions
        ├── i18n.js         # Bilingual translation engine & dictionary
        ├── api.js          # API client
        └── components/
            ├── Header.jsx          # Logo, back navigation & EN/BM switch
            ├── UploadBox.jsx       # Camera capture, drag-and-drop & canvas resizer
            ├── ProfilePicker.jsx   # Interactive dietary profile chips
            ├── ScanningState.jsx   # AI vision animated checklist & progress bar
            ├── VerdictCard.jsx     # Green/Yellow/Red badge & SpeechSynthesis
            ├── SugarSpoons.jsx     # Visual physical teaspoon calculator
            ├── HalalNote.jsx       # Halal awareness verification card
            ├── AllergenBox.jsx     # Highlighted allergen warning banner
            ├── NutritionPanel.jsx  # Nutrient table with 'Not sure' safety tags
            ├── IngredientList.jsx  # Flagged ingredient badges & plain reasons
            ├── RetakeCard.jsx      # Low-confidence clarity advice card
            └── Disclaimer.jsx      # Non-medical & non-fatwa legal notice
```

---

## 7. Submission Summary

- **Project:** Label Lens
- **Track:** Road-To-DevFest George Town 2026 Buildathon
- **Problem Solved:** Decodes small, crowded, jargon-filled food labels into instant, honest, profile-specific health verdicts for Malaysian shoppers.
- **Key Feature 1:** Direct Gemini vision label scan, nutrient extraction, and flagged ingredient analysis.
- **Key Feature 2:** Profile-tailored Green/Yellow/Red verdict, healthier swap suggestions, physical sugar teaspoon visualizer, and bilingual EN/BM localization.
- **Google Technologies:** Google Gemini 3.5 Flash (`@google/genai`), Google AI Studio, Google Cloud Run (`asia-southeast1`), Docker.

---

## Disclaimer

*Label Lens provides general nutritional guidance only. It is not medical advice and does not constitute an official halal certification. Always consult a certified healthcare professional for medical concerns and verify official JAKIM halal certification logos on physical packaging.*
