# Label Lens

Snap a food label. Get an honest verdict.

A simple web app for the Road-To-DevFest George Town 2026 Buildathon. The user uploads a photo of a nutrition facts panel and ingredient list. Gemini reads the image directly (no separate CV pipeline), extracts the data, flags concerning ingredients, and gives a personalised Green / Yellow / Red verdict.

---

## 1. Problem

Food labels are small, crowded and written in jargon. Parents, people managing diabetes or blood pressure, and people with allergies or halal requirements cannot quickly tell whether a product is right for them. Labels in Malaysia are often in BM, English, or both.

**Target users:** Malaysian shoppers, parents, people with dietary needs, elderly users.

---

## 2. The Two Key Features (declare these in the submission)

**Feature 1: Scan and Decode**
Upload or capture a photo of a label. The app extracts nutrition values, the ingredient list and allergen statements, then flags each concerning ingredient with a plain-language reason.

**Feature 2: Personal Verdict**
The user picks a profile (General, Diabetic-friendly, Child, Low sodium, Halal-conscious, Allergies). The app returns a Green / Yellow / Red verdict for that profile, a one-line reason, and a healthier swap suggestion.

---

## 3. Scope Rules

- Build only the two features above. Polish beats breadth.
- No login. No database. No scan history unless there is spare time.
- One page. Upload, loading state, results.
- Never present output as medical advice or a halal ruling.

**Not building (do not drift):** accounts, barcode lookup, product database, multi-page navigation, admin panel.

---

## 4. Tech Stack

**Frontend:** Vite + React in JavaScript (no TypeScript), plain CSS (or Tailwind if already set up)
**Backend:** Small Node + Express server in JavaScript (ES modules) with one endpoint, `POST /api/analyze`
**AI:** Gemini via the `@google/genai` SDK, model name read from the `GEMINI_MODEL` env var (use the latest Gemini Flash model available in AI Studio)
**Deploy:** Cloud Run or Firebase Hosting + Functions
**Secrets:** `GEMINI_API_KEY` stays on the server only, never in browser code

---

## 5. Folder Structure

```
label-lens/
  README.md
  .env.example
  server/
    index.js          Express app, /api/analyze route
    gemini.js         Gemini call, prompt, JSON schema
    schema.js         Response schema for Gemini structured output
  client/
    src/
      App.jsx
      components/
        UploadBox.jsx
        ProfilePicker.jsx
        VerdictCard.jsx
        NutritionPanel.jsx
        IngredientList.jsx
        SugarSpoons.jsx
        Disclaimer.jsx
      api.js
      styles.css
```

---

## 6. Design and Color Palette

**Look and feel:** Clean, calm and trustworthy, like a friendly health companion rather than a medical tool. Warm off-white background, fresh green as the brand colour, generous spacing, rounded cards, large readable text. Mobile-first, single column, max width about 640px, centred on desktop.

**Brand colors**
- **Background:** `#FAF7F2` (warm off-white)
- **Surface (cards):** `#FFFFFF`
- **Primary (buttons, links, header):** `#1F6F4A` (deep leaf green)
- **Primary hover:** `#17583A`
- **Accent (highlights, sugar spoons):** `#F4A340` (warm amber)
- **Text:** `#1F2933`
- **Muted text:** `#5B6770`
- **Border:** `#E4DED3`

**Verdict colors (always shown with an icon and the word, never colour alone)**
- **Green:** text `#1B6B2E` on background `#E6F4EA`, icon check
- **Yellow:** text `#8A5A00` on background `#FFF3D1`, icon warning triangle
- **Red:** text `#B3261E` on background `#FCE8E6`, icon stop or cross

**Ingredient badges**
- **ok:** same as Green verdict
- **caution:** same as Yellow verdict
- **avoid:** same as Red verdict

**Typography**
- **Headings:** "Poppins", sans-serif (weights 600 and 700)
- **Body:** "Inter", system-ui, sans-serif (16px minimum, 1.5 line height)
- **Numbers (nutrition values):** Inter with tabular figures

**Shape and spacing**
- **Cards:** 16px radius, soft shadow `0 2px 8px rgba(31, 41, 51, 0.08)`
- **Buttons:** 12px radius, minimum 48px height, full width on mobile
- **Spacing scale:** 8, 16, 24, 32px

**Layout of the results screen (top to bottom)**
- Verdict card first, big and colour-coded, with the summary and the swap suggestion
- Sugar teaspoons row
- Allergen box (highlighted border in the Red verdict colors if "contains" is not empty)
- Nutrition values as a bold-label list
- Ingredient list with badges
- Disclaimer at the bottom

**Accessibility**
- Text contrast of at least 4.5:1 on every background
- Visible focus ring: 3px outline in `#1F6F4A` with 2px offset
- Touch targets at least 44px
- Respect `prefers-reduced-motion` for any animation

**CSS variables to start styles.css**

```css
:root {
  --bg: #FAF7F2;
  --surface: #FFFFFF;
  --primary: #1F6F4A;
  --primary-hover: #17583A;
  --accent: #F4A340;
  --text: #1F2933;
  --muted: #5B6770;
  --border: #E4DED3;
  --green-text: #1B6B2E;  --green-bg: #E6F4EA;
  --yellow-text: #8A5A00; --yellow-bg: #FFF3D1;
  --red-text: #B3261E;    --red-bg: #FCE8E6;
  --radius-card: 16px;
  --radius-btn: 12px;
  --shadow: 0 2px 8px rgba(31, 41, 51, 0.08);
}
```

---

## 7. API Contract

**Request:** `POST /api/analyze` (multipart form)
- `image`: the label photo (jpeg, png, webp, max 8 MB)
- `profile`: one of `general`, `diabetic`, `child`, `low_sodium`, `halal`, `allergy`
- `allergies`: optional comma-separated text, used when profile is `allergy`
- `language`: `en` or `ms` (language of the explanations)

**Response (JSON):**

```json
{
  "readable": true,
  "confidence": "high",
  "nutrition": {
    "servingSize": "60g",
    "servingsPerContainer": 12,
    "calories": 210,
    "totalFatG": 6,
    "saturatedFatG": 3.5,
    "sodiumMg": 230,
    "totalCarbsG": 38,
    "fiberG": 2,
    "sugarsG": 22,
    "proteinG": 2
  },
  "ingredients": [
    { "name": "High fructose corn syrup", "level": "avoid", "reason": "Added sugar listed near the top." }
  ],
  "allergens": {
    "contains": ["wheat", "egg", "soy"],
    "mayContain": ["tree nuts", "peanuts"]
  },
  "halalCheck": {
    "needsAttention": true,
    "items": ["gelatin"],
    "note": "Check for the JAKIM halal logo. This is not a halal ruling."
  },
  "verdict": {
    "color": "red",
    "summary": "One-line reason for this profile.",
    "swap": "A healthier alternative suggestion."
  },
  "disclaimer": "General guidance only, not medical advice."
}
```

Rules for the model:
- Return `null` for any value that is not clearly readable. Never guess numbers.
- `level` is one of `ok`, `caution`, `avoid`.
- `color` is one of `green`, `yellow`, `red`.
- If the image is not a food label, return `readable: false` with a short message.

---

## 8. Build Plan (4 hours)

**0:00 to 0:20, Setup**
- Scaffold project, add `.env`, confirm Gemini key works with a hello call.

**0:20 to 1:20, Feature 1: Scan and Decode**
- Prototype the prompt in AI Studio with the sample label until the JSON is reliable.
- Implement `/api/analyze` with structured output.
- Build UploadBox, NutritionPanel, IngredientList.
- Success test: one real label gives correct numbers and sensible flags.

**1:20 to 2:20, Feature 2: Personal Verdict**
- Add ProfilePicker and pass the profile to the prompt.
- Build VerdictCard (colour, summary, swap).
- Add SugarSpoons visual (grams of sugar divided by 4 = teaspoons).

**2:20 to 3:00, Polish**
- Loading and error states, retake-photo hint when `confidence` is low.
- Mobile layout, camera capture input, large readable text, colour contrast.
- EN / BM toggle for explanations, read-aloud button using the browser speech API.
- Disclaimer visible on the results.

**3:00 to 3:30, Freeze and deploy**
- No new features after 3:00. Bug fixes only.
- Deploy, test on a phone, keep a fallback screen recording.

**3:30 to 4:00, Demo and submit**
- Record the demo (max 5 minutes), submit with the two declared features.

---

## 9. Prompts to Paste into the IDE

Use these in order. Run each, test, then move on.

**Prompt 1: Scaffold**
```
Create a project called label-lens with a Vite + React client in /client and a Node + Express server in /server, both in plain JavaScript (no TypeScript, ES modules). Add one route POST /api/analyze that accepts a multipart image and a "profile" field and returns a placeholder JSON for now. Add .env.example with GEMINI_API_KEY and GEMINI_MODEL. Add a dev script that runs both together. Follow the folder structure and API contract in README.md. Set up styles.css with the CSS variables and fonts from the Design and Color Palette section.
```

**Prompt 2: Gemini extraction**
```
In server/gemini.js, use the @google/genai SDK to send the uploaded label image to Gemini and return structured JSON matching the response schema in the README API Contract. Use the model from GEMINI_MODEL. Use JSON response mode with a response schema. System instruction: you are a careful food label reader; extract only what is clearly visible; return null for unreadable values; never invent numbers; explain ingredient concerns in plain, non-alarmist language; this is general guidance, not medical advice. Handle non-label images with readable=false.
```

**Prompt 3: Upload UI**
```
Build UploadBox.jsx: drag-and-drop plus a button that opens the phone camera (input accept="image/*" capture="environment"). Show an image preview, validate type and size (max 8 MB), and show a loading state while the request runs. Mobile-first layout, large touch targets, styled with the Design and Color Palette section of README.md.
```

**Prompt 4: Results display**
```
Build NutritionPanel.jsx and IngredientList.jsx. NutritionPanel shows extracted values in a clean list with bold labels (no tables), and shows "not readable" for null values. IngredientList shows each ingredient with an ok / caution / avoid badge and the reason. Show allergens in a clearly highlighted box, including the "may contain" line.
```

**Prompt 5: Profiles and verdict**
```
Build ProfilePicker.jsx with the profiles in the README and a text field for allergies when "allergy" is chosen. Pass the profile to /api/analyze. Update the Gemini prompt so the verdict (green / yellow / red), one-line summary and healthier swap are tailored to the selected profile. Build VerdictCard.jsx with a big colour-coded result, the summary, and the swap. Do not rely on colour alone: include the words Green, Yellow or Red and an icon.
```

**Prompt 6: Wow and accessibility**
```
Add SugarSpoons.jsx that shows grams of sugar per serving as teaspoons (grams / 4) with a simple row of spoon icons. Add an EN / BM language toggle that controls the language of the AI explanations. Add a read-aloud button on the verdict using the browser SpeechSynthesis API. Add a Disclaimer component. Check colour contrast, focus states, alt text and keyboard navigation.
```

---

## 10. Demo Test Set (prepare before kickoff)

- One US-style label (use the sample image provided).
- One Malaysian label in BM or mixed BM / English.
- One healthy product for contrast (shows a Green verdict).
- One blurry photo to show the retake hint.

---

## 11. Demo Script (about 3 minutes)

- **0:00 to 0:30:** The problem. Labels are confusing, and people with dietary needs need a fast answer.
- **0:30 to 1:45:** Feature 1. Upload a label, show extraction and flagged ingredients.
- **1:45 to 2:30:** Feature 2. Switch the profile (General to Diabetic), watch the verdict change, show the sugar teaspoons and swap.
- **2:30 to 3:00:** Scale vision (barcode lookup, scan history, school canteens, retailers) and the Google tech used (Gemini, AI Studio, Antigravity, Cloud Run).

---

## 12. Rubric Checklist

**Problem and Impact (30%):** Name the user group, give one concrete scenario (22g sugar is about 5.5 teaspoons).
**Key Features (40%):** Both features work live, with prepared inputs. Show accessibility touches.
**Uniqueness (30%):** Profile-based verdicts, BM and English labels, halal prompt, sugar teaspoons, read-aloud.

---

## 13. Submission Text (draft)

**Project:** Label Lens
**Problem:** People struggle to understand food labels, especially those managing health conditions, allergies or halal requirements.
**Key Feature 1:** Scan and Decode, extracts nutrition and ingredients from a label photo and flags concerns in plain language.
**Key Feature 2:** Personal Verdict, gives a Green / Yellow / Red result and a healthier swap tailored to the user's profile.
**Built with:** AI Studio, Antigravity, Gemini, Cloud Run.

---

## Disclaimer

Label Lens gives general guidance only. It is not medical advice and not a halal certification. Always check the product's official halal logo and consult a health professional for medical decisions.
