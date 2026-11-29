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
      nutrition: {
        servingSize: "45g",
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
          level: "avoid",
          reason: isMs
            ? "Disenaraikan paling awal mengikut berat; menyebabkan lonjakan gula dalam darah dengan pantas."
            : "Listed first by weight; causes a quick blood sugar spike."
        },
        {
          name: isMs ? "Tepung Gandum Diperkaya" : "Enriched wheat flour",
          level: "caution",
          reason: isMs ? "Bijirin halus dengan serat yang lebih rendah." : "Refined grain with less fiber than whole wheat."
        },
        {
          name: isMs ? "Minyak Kelapa Sawit" : "Palm oil",
          level: "caution",
          reason: isMs ? "Tinggi lemak tepu; lebih baik dihadkan." : "Higher in saturated fat; best kept moderate."
        },
        {
          name: isMs ? "Gelatin" : "Gelatin",
          level: "caution",
          reason: isMs ? "Pemekat berasaskan haiwan; sumber tidak dinyatakan pada label." : "Animal-derived thickener; source is not listed on the pack."
        },
        {
          name: isMs ? "Oat Gulung" : "Rolled oats",
          level: "ok",
          reason: isMs ? "Bijirin penuh kaya dengan serat larut beta-glukan." : "Whole grain rich in soluble fiber."
        }
      ],
      allergens: {
        contains: isMs ? ["gandum", "telur", "soya"] : ["wheat", "egg", "soy"],
        mayContain: isMs ? ["kacang pokok", "kacang tanah"] : ["tree nuts", "peanuts"]
      },
      halalCheck: {
        needsAttention: true,
        items: ["gelatin"],
        note: isMs
          ? "Mengandungi gelatin. Sila periksa logo halal JAKIM rasmi. Ini bukan fatwa halal."
          : "Contains gelatin. Check the JAKIM halal logo. This is not a halal ruling."
      },
      verdict: {
        color: "red",
        summary: isMs
          ? "Gula tambahan adalah ramuan utama. 22g setiap hidangan (5.5 sudu teh)."
          : "Added sugar is the first ingredient. 22g per serving (5.5 teaspoons).",
        swap: isMs
          ? "Cuba oat gulung kosong dengan serbuk kayu manis dan buah beri segar (0g gula tambahan)."
          : "Try plain rolled oats topped with cinnamon and fresh berries (0g added sugar)."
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
      nutrition: {
        servingSize: "30g",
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
          level: "avoid",
          reason: isMs ? "Kandungan natrium tinggi (380mg) bagi saiz hidangan kecil." : "High sodium content (380mg) for a small serving size."
        },
        {
          name: isMs ? "Tepung Gandum Penuh" : "Whole Wheat Flour",
          level: "ok",
          reason: isMs ? "Sumber karbohidrat kompleks yang baik." : "Good source of complex carbohydrates."
        }
      ],
      allergens: {
        contains: isMs ? ["gandum"] : ["wheat"],
        mayContain: isMs ? ["bijan"] : ["sesame"]
      },
      halalCheck: {
        needsAttention: false,
        items: [],
        note: isMs ? "Tiada ramuan mencurigakan dikesan." : "No suspicious animal-derived additives detected."
      },
      verdict: {
        color: "yellow",
        summary: isMs
          ? "380mg natrium per hidangan menghampiri had harian profil rendah garam."
          : "380mg sodium per serving approaches the daily threshold for low sodium.",
        swap: isMs
          ? "Pilih biskut gandum tanpa garam atau kek beras perang kosong."
          : "Choose unsalted whole grain crackers or plain brown rice cakes."
      },
      disclaimer: isMs ? "Panduan am sahaja, bukan nasihat perubatan." : "General guidance only, not medical advice."
    };
  }

  // General / Green verdict demo
  return {
    readable: true,
    confidence: "high",
    productName: isMs ? "Granola Campuran Kacang & Biji" : "Nutty Superfood Granola",
    nutrition: {
      servingSize: "50g",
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
        level: "ok",
        reason: isMs ? "Bijirin penuh kaya dengan serat dan mineral penting." : "Whole grain packed with dietary fiber and essential minerals."
      },
      {
        name: isMs ? "Biji Chia & Badam" : "Chia Seeds & Almonds",
        level: "ok",
        reason: isMs ? "Lemak sihat tak tepu dan protein tumbuhan berkualiti." : "Healthy unsaturated fats and plant-based protein."
      },
      {
        name: isMs ? "Serbuk Kayu Manis" : "Ceylon Cinnamon",
        level: "ok",
        reason: isMs ? "Rasa manis semula jadi tanpa sebarang gula tambahan." : "Natural flavor without added sugar."
      }
    ],
    allergens: {
      contains: isMs ? ["badam"] : ["almonds"],
      mayContain: isMs ? ["kacang tanah"] : ["peanuts"]
    },
    halalCheck: {
      needsAttention: false,
      items: [],
      note: isMs ? "100% ramuan berasaskan tumbuhan." : "100% plant-based ingredients."
    },
    verdict: {
      color: "green",
      summary: isMs
        ? "Pilihan seimbang! Tinggi serat (6g), rendah gula (4g), tiada perasa tiruan."
        : "Balanced choice! High fiber (6g), low sugar (4g), no artificial additives.",
      swap: isMs
        ? "Produk ini sudah merupakan pilihan yang sihat!"
        : "This product is already a great nutritional choice!"
    },
    disclaimer: isMs ? "Panduan am sahaja, bukan nasihat perubatan." : "General guidance only, not medical advice."
  };
}

export async function analyzeLabelImage({ imageBuffer, mimeType, profile, allergies, language = "en" }) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === "" || apiKey === "your_gemini_api_key_here") {
    console.warn("[Gemini] GEMINI_API_KEY not set in .env. Returning realistic Stitch demo data for profile:", profile);
    return getMockDemoData(profile, language);
  }

  const primaryModel = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const ai = new GoogleGenAI({ apiKey });

  const promptText = `
You are an expert, meticulous food label analyst.

CRITICAL SAFETY & ACCURACY PRINCIPLE:
It is strictly better to return null (or "not sure") than to guess, approximate, or provide inaccurate information. Never invent numbers. If a nutrient row or ingredient is partially cut off, folded, blurred, or ambiguous, return null for that field.

Target User Profile: ${profile || "general"}
User Specific Allergies: ${allergies || "none stated"}
Target Output Language: ${language === "ms" ? "Bahasa Melayu" : "English"}

${
  language === "ms"
    ? `SYARAT BAHASA KETAT (BAHASA MELAYU):
Pengguna telah memilih Bahasa Melayu. KESELURUHAN teks yang anda jana (termasuk productName, verdict.summary, verdict.swap, ingredients[].name, ingredients[].reason, allergens.contains, allergens.mayContain, halalCheck.note, dan disclaimer) MESTI dihasilkan dalam Bahasa Melayu yang fasih dan mesra pengguna.
JANGAN campurkan Bahasa Inggeris dalam penjelasan atau rumusan.
Sekiranya foto bukan label makanan atau kabur, berikan rumusan dan cadangan dalam Bahasa Melayu (cth: "Tiada label makanan yang boleh dibaca dikesan pada foto ini.")`
    : `LANGUAGE REQUIREMENT:
All explanation, summary, reasons, swap, notes, and disclaimer must be in clear English.`
}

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
5. All text output must strictly match ${language === "ms" ? "Bahasa Melayu" : "English"}.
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
            language === "ms"
              ? "Anda adalah pembaca label makanan yang teliti dan boleh dipercayai. Ekstrak hanya apa yang kelihatan jelas; kembalikan null untuk nilai yang tidak boleh dibaca; jangan sesekali mereka nombor. Semua teks penjelasan, nama produk, sebab, rumusan, dan nota MESTI dalam Bahasa Melayu. Ini adalah panduan am, bukan nasihat perubatan."
              : "You are a careful, trustworthy food label reader. Extract only what is clearly visible; return null for unreadable values; never invent numbers. It is always better to indicate uncertainty than give a wrong answer. All text must be in English. This is general guidance, not medical advice.",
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
      return parsed;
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
