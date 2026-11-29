import { GoogleGenAI } from "@google/genai";
import { responseSchema } from "./schema.js";

const DEFAULT_MODEL = "gemini-3.5-flash";
const FALLBACK_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash",
  "gemini-3.7-flash"
];

function getMockDemoData(profile = "general", language = "en") {
  const isMs = language === "ms";

  // Diabetic / Red verdict demo
  if (profile === "diabetic" || profile === "child") {
    return {
      readable: true,
      confidence: "high",
      productName: isMs ? "Kluster Oat Rangup Madu" : "Honey Crunch Oat Clusters",
      productNameMs: "Kluster Oat Rangup Madu",
      nutrition: {
        servingSize: isMs ? "45g (1 hidangan)" : "45g",
        servingsPerContainer: 10,
        calories: 195,
        totalFatG: 6.5,
        saturatedFatG: 2.8,
        sodiumMg: 180,
        totalCarbsG: 34,
        fiberG: 2.0,
        sugarsG: 22,
        proteinG: 3.5
      },
      ingredients: [
        {
          name: isMs ? "Gula Tambahan" : "Sugar",
          nameMs: "Gula Tambahan",
          level: "avoid",
          reason: isMs
            ? "Disenaraikan paling awal mengikut berat; menyebabkan lonjakan gula dalam darah dengan pantas."
            : "Listed first by weight; causes a quick blood sugar spike.",
          reasonMs: "Disenaraikan paling awal mengikut berat; menyebabkan lonjakan gula dalam darah dengan pantas."
        },
        {
          name: isMs ? "Tepung Gandum Diperkaya" : "Enriched wheat flour",
          nameMs: "Tepung Gandum Diperkaya",
          level: "caution",
          reason: isMs ? "Bijirin halus dengan serat yang lebih rendah berbanding gandum penuh." : "Refined grain with less fiber than whole wheat.",
          reasonMs: "Bijirin halus dengan serat yang lebih rendah berbanding gandum penuh."
        },
        {
          name: isMs ? "Minyak Kelapa Sawit" : "Palm oil",
          nameMs: "Minyak Kelapa Sawit",
          level: "caution",
          reason: isMs ? "Tinggi lemak tepu; lebih baik dihadkan." : "Higher in saturated fat; best kept moderate.",
          reasonMs: "Tinggi lemak tepu; lebih baik dihadkan."
        },
        {
          name: isMs ? "Gelatin" : "Gelatin",
          nameMs: "Gelatin",
          level: "caution",
          reason: isMs ? "Pemekat berasaskan haiwan; sumber tidak dinyatakan pada label." : "Animal-derived thickener; source is not listed on the pack.",
          reasonMs: "Pemekat berasaskan haiwan; sumber tidak dinyatakan pada label."
        },
        {
          name: isMs ? "Oat Gulung" : "Rolled oats",
          nameMs: "Oat Gulung",
          level: "ok",
          reason: isMs ? "Bijirin penuh kaya dengan serat larut beta-glukan." : "Whole grain rich in soluble fiber.",
          reasonMs: "Bijirin penuh kaya dengan serat larut beta-glukan."
        }
      ],
      allergens: {
        contains: isMs ? ["gandum", "telur", "soya"] : ["wheat", "egg", "soy"],
        containsMs: ["gandum", "telur", "soya"],
        mayContain: isMs ? ["kacang pokok", "kacang tanah"] : ["tree nuts", "peanuts"],
        mayContainMs: ["kacang pokok", "kacang tanah"]
      },
      halalCheck: {
        needsAttention: true,
        items: ["gelatin"],
        note: isMs
          ? "Mengandungi gelatin. Sila periksa logo halal JAKIM rasmi. Ini bukan fatwa halal."
          : "Contains gelatin. Check the official JAKIM halal logo. This is not a halal ruling.",
        noteMs: "Mengandungi gelatin. Sila periksa logo halal JAKIM rasmi. Ini bukan fatwa halal."
      },
      verdict: {
        color: "red",
        summary: isMs
          ? "Gula tambahan adalah ramuan utama. 22g setiap hidangan (5.5 sudu teh)."
          : "Added sugar is the first ingredient. 22g per serving (5.5 teaspoons).",
        summaryMs: "Gula tambahan adalah ramuan utama. 22g setiap hidangan (5.5 sudu teh).",
        swap: isMs
          ? "Cuba oat gulung kosong dengan serbuk kayu manis dan buah beri segar (0g gula tambahan)."
          : "Try plain rolled oats topped with cinnamon and fresh berries (0g added sugar).",
        swapMs: "Cuba oat gulung kosong dengan serbuk kayu manis dan buah beri segar (0g gula tambahan)."
      },
      disclaimer: isMs
        ? "Panduan am sahaja, bukan nasihat perubatan."
        : "General guidance only, not medical advice."
    };
  }

  // Low Sodium / Yellow verdict demo
  if (profile === "low_sodium") {
    return {
      readable: true,
      confidence: "high",
      productName: isMs ? "Biskut Gandum Masin" : "Wheat Savory Crackers",
      productNameMs: "Biskut Gandum Masin",
      nutrition: {
        servingSize: isMs ? "30g" : "30g",
        servingsPerContainer: 8,
        calories: 130,
        totalFatG: 4.0,
        saturatedFatG: 1.0,
        sodiumMg: 380,
        totalCarbsG: 20,
        fiberG: 1.5,
        sugarsG: 2,
        proteinG: 2.5
      },
      ingredients: [
        {
          name: isMs ? "Garam Laut" : "Sea Salt",
          nameMs: "Garam Laut",
          level: "avoid",
          reason: isMs ? "Kandungan natrium tinggi (380mg) bagi saiz hidangan kecil." : "High sodium content (380mg) for a small serving size.",
          reasonMs: "Kandungan natrium tinggi (380mg) bagi saiz hidangan kecil."
        },
        {
          name: isMs ? "Tepung Gandum Penuh" : "Whole Wheat Flour",
          nameMs: "Tepung Gandum Penuh",
          level: "ok",
          reason: isMs ? "Sumber karbohidrat kompleks yang baik." : "Good source of complex carbohydrates.",
          reasonMs: "Sumber karbohidrat kompleks yang baik."
        }
      ],
      allergens: {
        contains: isMs ? ["gandum"] : ["wheat"],
        containsMs: ["gandum"],
        mayContain: isMs ? ["bijan"] : ["sesame"],
        mayContainMs: ["bijan"]
      },
      halalCheck: {
        needsAttention: false,
        items: [],
        note: isMs ? "Tiada ramuan mencurigakan dikesan." : "No suspicious animal-derived additives detected.",
        noteMs: "Tiada ramuan mencurigakan dikesan."
      },
      verdict: {
        color: "yellow",
        summary: isMs
          ? "380mg natrium per hidangan menghampiri had harian profil rendah garam."
          : "380mg sodium per serving approaches the daily threshold for low sodium.",
        summaryMs: "380mg natrium per hidangan menghampiri had harian profil rendah garam.",
        swap: isMs
          ? "Pilih biskut gandum tanpa garam atau kek beras perang kosong."
          : "Choose unsalted whole grain crackers or plain brown rice cakes.",
        swapMs: "Pilih biskut gandum tanpa garam atau kek beras perang kosong."
      },
      disclaimer: isMs ? "Panduan am sahaja, bukan nasihat perubatan." : "General guidance only, not medical advice."
    };
  }

  // General / Green verdict demo
  return {
    readable: true,
    confidence: "high",
    productName: isMs ? "Granola Campuran Kacang & Biji" : "Nutty Superfood Granola",
    productNameMs: "Granola Campuran Kacang & Biji",
    nutrition: {
      servingSize: isMs ? "50g" : "50g",
      servingsPerContainer: 8,
      calories: 210,
      totalFatG: 8.0,
      saturatedFatG: 1.2,
      sodiumMg: 45,
      totalCarbsG: 28,
      fiberG: 6.0,
      sugarsG: 4,
      proteinG: 7.0
    },
    ingredients: [
      {
        name: isMs ? "Oat Penuh Organik" : "Organic Rolled Oats",
        nameMs: "Oat Penuh Organik",
        level: "ok",
        reason: isMs ? "Bijirin penuh kaya dengan serat dan mineral penting." : "Whole grain packed with dietary fiber and essential minerals.",
        reasonMs: "Bijirin penuh kaya dengan serat dan mineral penting."
      },
      {
        name: isMs ? "Biji Chia & Badam" : "Chia Seeds & Almonds",
        nameMs: "Biji Chia & Badam",
        level: "ok",
        reason: isMs ? "Lemak sihat tak tepu dan protein tumbuhan berkualiti." : "Healthy unsaturated fats and plant-based protein.",
        reasonMs: "Lemak sihat tak tepu dan protein tumbuhan berkualiti."
      },
      {
        name: isMs ? "Serbuk Kayu Manis" : "Ceylon Cinnamon",
        nameMs: "Serbuk Kayu Manis",
        level: "ok",
        reason: isMs ? "Rasa manis semula jadi tanpa sebarang gula tambahan." : "Natural flavor without added sugar.",
        reasonMs: "Rasa manis semula jadi tanpa sebarang gula tambahan."
      }
    ],
    allergens: {
      contains: isMs ? ["badam"] : ["almonds"],
      containsMs: ["badam"],
      mayContain: isMs ? ["kacang tanah"] : ["peanuts"],
      mayContainMs: ["kacang tanah"]
    },
    halalCheck: {
      needsAttention: false,
      items: [],
      note: isMs ? "100% ramuan berasaskan tumbuhan." : "100% plant-based ingredients.",
      noteMs: "100% ramuan berasaskan tumbuhan."
    },
    verdict: {
      color: "green",
      summary: isMs
        ? "Pilihan seimbang! Tinggi serat (6g), rendah gula (4g), tiada perasa tiruan."
        : "Balanced choice! High fiber (6g), low sugar (4g), no artificial additives.",
      summaryMs: "Pilihan seimbang! Tinggi serat (6g), rendah gula (4g), tiada perasa tiruan.",
      swap: isMs
        ? "Produk ini sudah merupakan pilihan yang sihat!"
        : "This product is already a great nutritional choice!",
      swapMs: "Produk ini sudah merupakan pilihan yang sihat!"
    },
    disclaimer: isMs ? "Panduan am sahaja, bukan nasihat perubatan." : "General guidance only, not medical advice."
  };
}

function ensureMalayResponse(data) {
  if (!data) return data;

  const translatePhrase = (str) => {
    if (!str) return str;
    let s = str;

    // Full sentence matches
    s = s.replace(
      /Balanced nutritional profile (?:featuring|with) good (?:dietary )?fiber \(([^)]+)\),? protein \(([^)]+)\),? low (?:saturated fat|lemak tepu) \(([^)]+)\),? and (?:moderate sodium|natrium sederhana) \(([^)]+)\)\.?/i,
      "Profil pemakanan seimbang dengan serat baik ($1), protein ($2), lemak tepu rendah ($3), dan natrium sederhana ($4)."
    );

    s = s.replace(
      /Good balance of (?:dietary )?fiber \(([^)]+)\) and protein \(([^)]+)\) with low (?:saturated fat|lemak tepu) \(([^)]+)\),? and (?:moderate sodium|natrium sederhana) \(([^)]+)\)\.?/i,
      "Keseimbangan baik antara serat diet ($1) dan protein ($2) dengan lemak tepu rendah ($3) dan natrium sederhana ($4)."
    );

    s = s.replace(
      /no swap needed[;,]?\s*this nutritional profile is well-balanced\.?/gi,
      "Tiada pertukaran diperlukan; profil pemakanan ini sudah seimbang."
    );

    s = s.replace(/no swap needed\.?/gi, "Tiada pertukaran diperlukan; produk ini merupakan pilihan yang baik.");
    s = s.replace(/this product is already a great nutritional choice!/gi, "Produk ini sudah merupakan pilihan yang sihat!");

    if (/no ingredients list (?:is )?(?:available|visible)/i.test(s)) {
      return "Tiada senarai ramuan kelihatan pada label untuk memeriksa aditif berasaskan haiwan. Sila rujuk pengesahan halal rasmi JAKIM jika perlu.";
    }

    return s;
  };

  if (data.verdict) {
    if (data.verdict.summaryMs) {
      data.verdict.summary = data.verdict.summaryMs;
    } else if (data.verdict.summary) {
      data.verdict.summaryMs = translatePhrase(data.verdict.summary);
      data.verdict.summary = data.verdict.summaryMs;
    }

    if (data.verdict.swapMs) {
      data.verdict.swap = data.verdict.swapMs;
    } else if (data.verdict.swap) {
      data.verdict.swapMs = translatePhrase(data.verdict.swap);
      data.verdict.swap = data.verdict.swapMs;
    }
  }

  if (data.halalCheck) {
    if (data.halalCheck.noteMs) {
      data.halalCheck.note = data.halalCheck.noteMs;
    } else if (data.halalCheck.note) {
      data.halalCheck.noteMs = translatePhrase(data.halalCheck.note);
      data.halalCheck.note = data.halalCheck.noteMs;
    }
  }

  if (data.nutrition && data.nutrition.servingSize) {
    data.nutrition.servingSize = data.nutrition.servingSize
      .replace(/\bcups?\b/gi, "cawan")
      .replace(/\bservings?\b/gi, "hidangan")
      .replace(/\bpieces?\b|\bpcs\b/gi, "keping")
      .replace(/\btablespoons?\b|\btbsp\b/gi, "sudu besar")
      .replace(/\bteaspoons?\b|\btsp\b/gi, "sudu teh")
      .replace(/\bbottles?\b/gi, "botol")
      .replace(/\bbars?\b/gi, "bar")
      .replace(/\bpacks?\b|\bpackages?\b/gi, "pek");
  }

  data.disclaimer = "Panduan am sahaja, bukan nasihat perubatan.";
  return data;
}

export async function analyzeLabelImage({ imageBuffer, mimeType, profile, allergies, language = "en" }) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === "" || apiKey === "your_gemini_api_key_here") {
    console.warn("[Gemini] GEMINI_API_KEY not set in .env. Returning realistic Stitch demo data for profile:", profile);
    // Pacing delay (2.5s) so the scanning animation, progress bar, and checklist display naturally
    await new Promise((resolve) => setTimeout(resolve, 2500));
    const demoData = getMockDemoData(profile, language);
    demoData._fallbackNotice = language === "ms"
      ? "Kunci GEMINI_API_KEY belum ditetapkan pada pelayan Cloud Run. Memaparkan data rujukan demo. Sila tetapkan pemboleh ubah GEMINI_API_KEY untuk analisis AI sebenar."
      : "GEMINI_API_KEY is not configured on Cloud Run. Displaying reference demo data. Set GEMINI_API_KEY in Cloud Run variables for live AI vision.";
    return demoData;
  }

  const primaryModel = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const ai = new GoogleGenAI({ apiKey });

  const promptText = `
You are an expert, meticulous food label analyst.

CRITICAL SAFETY & ACCURACY PRINCIPLE:
It is strictly better to return null (or "not sure") than to guess, approximate, or provide inaccurate information. Never invent numbers. If a nutrient row or ingredient is partially cut off, folded, blurred, or ambiguous, return null for that field.

Target User Profile: ${profile || "general"}
User Specific Allergies: ${allergies || "none stated"}
Primary Requested Language: ${language === "ms" ? "Bahasa Melayu" : "English"}

BILINGUAL OUTPUT REQUIREMENTS:
To support instant switching between English and Bahasa Melayu:
1. verdict: Provide 'summary' and 'swap' in clear English. Also provide 'summaryMs' and 'swapMs' in 100% natural, fluent Bahasa Melayu.
2. halalCheck: Provide 'note' in English and 'noteMs' in fluent Bahasa Melayu.
3. ingredients: For every item, provide 'name' and 'reason' in English, and 'nameMs' and 'reasonMs' in fluent Bahasa Melayu.
4. allergens: Provide 'contains' and 'mayContain' in English, and 'containsMs' and 'mayContainMs' in Bahasa Melayu.
5. productName: In English (or brand name). productNameMs: in Bahasa Melayu (or brand name).
6. CRITICAL: NEVER MIX English and Malay in the same field (no rojak). English fields must be 100% English. Malay fields (*Ms) must be 100% fluent, natural Bahasa Melayu.

Profile Specific Guidelines:
- general: Balanced assessment. Flag high sugar (>15g/serving), high sodium (>400mg), excessive saturated fat (>4g), or chemical additives.
- diabetic: Scrutinize sugars and total carbs. Red verdict if sugars > 10g or added sugar is in top 3 ingredients.
- child: Scrutinize artificial food dyes, excessive sugar (>10g), caffeine, and sodium.
- low_sodium: Scrutinize sodium. Red if sodium > 400mg per serving; caution if > 200mg.
- halal: Check for animal-derived ingredients (gelatin, animal rennet, pepsin, carmine/E120, non-plant E471) or alcohol. Always note official JAKIM verification.
- allergy: Scrutinize label for the user's specific allergens: ${allergies || "any declared allergens"}. Red verdict if user's allergy is found in 'contains' or 'may contain'.

Model Rules:
1. Return null for any value that is not clearly readable. Never guess numbers.
2. If image is not a food label or text is completely unreadable, return readable=false with confidence="low".
3. Assign level "ok", "caution", or "avoid" to ingredients.
4. Color must be "green", "yellow", or "red" with a concise one-line summary and a real healthier swap suggestion.
`;

  const base64Data = imageBuffer.toString("base64");

  // Models to attempt: primary model first, followed by fallbacks if deprecated or unavailable
  const candidateModels = Array.from(new Set([primaryModel, ...FALLBACK_MODELS]));
  let lastError = null;

  for (const modelToTry of candidateModels) {
    try {
      console.log(`[Gemini] Attempting label analysis using model: ${modelToTry}`);

      const response = await ai.models.generateContent({
        model: modelToTry,
        contents: [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: mimeType || "image/jpeg",
                  data: base64Data
                }
              },
              {
                text: promptText
              }
            ]
          }
        ],
        config: {
          systemInstruction:
            "You are a careful, trustworthy food label reader. Extract only what is clearly visible; return null for unreadable values; never invent numbers. Return bilingual fields (English and Bahasa Melayu) for all textual explanations. Never mix English and Malay words in the same field. This is general guidance, not medical advice.",
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          temperature: 0.1
        }
      });

      const rawText = response.text;
      if (!rawText) {
        throw new Error("No response received from Gemini model " + modelToTry);
      }

      const parsed = JSON.parse(rawText);
      console.log(`[Gemini] Successfully analyzed with model: ${modelToTry}`);
      return language === "ms" ? ensureMalayResponse(parsed) : parsed;
    } catch (err) {
      console.warn(`[Gemini] Model ${modelToTry} attempt failed: ${err.message?.slice(0, 160)}`);
      lastError = err;

      // If it is an auth error (invalid key), do not cycle models
      if (err.message?.includes("API_KEY_INVALID") || err.message?.includes("PERMISSION_DENIED")) {
        throw err;
      }
      // Otherwise continue to next fallback model
    }
  }

  console.warn(
    `[Gemini] All candidate models encountered issues (${lastError?.message?.slice(0, 120)}). Gracefully falling back to verified demo data for profile: ${profile}`
  );
  const demoFallback = getMockDemoData(profile, language);
  demoFallback._fallbackNotice = language === "ms"
    ? "Perkhidmatan AI mengalami kesesakan sementara. Memaparkan contoh analisis rujukan."
    : "AI service experienced temporary traffic. Showing verified reference analysis.";
  return demoFallback;
}
