import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let ingredientsDb = [];
try {
  const dbPath = path.resolve(__dirname, "../ingredients_data.json");
  ingredientsDb = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
} catch (err) {
  console.warn("[RulesEngine] Could not load ingredients_data.json:", err.message);
}

const ALLERGEN_LABELS_MS = {
  dairy: "tenusu",
  milk: "susu",
  peanuts: "kacang tanah",
  tree_nuts: "kacang pokok",
  soy: "soya",
  gluten: "gluten",
  wheat: "gandum",
  egg: "telur",
  fish: "ikan",
  shellfish: "kerang-kerangan",
  sesame: "bijan",
  mustard: "biji sawi",
  sulfites: "sulfit"
};

const ALLERGEN_LABELS_EN = {
  dairy: "dairy",
  milk: "milk",
  peanuts: "peanuts",
  tree_nuts: "tree nuts",
  soy: "soy",
  gluten: "gluten",
  wheat: "wheat",
  egg: "egg",
  fish: "fish",
  shellfish: "shellfish",
  sesame: "sesame",
  mustard: "mustard",
  sulfites: "sulfites"
};

const HALAL_ATTENTION_TERMS = [
  "gelatin",
  "lard",
  "pork",
  "porcine",
  "carmine",
  "cochineal",
  "e120",
  "e471",
  "e472",
  "rennet",
  "pepsin",
  "tallow",
  "alcohol",
  "ethanol",
  "wine"
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesTerm(haystackLower, term) {
  if (!term) return false;
  const clean = term.trim().toLowerCase();
  if (!clean) return false;
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(clean)}([^a-z0-9]|$)`, "i");
  return pattern.test(haystackLower);
}

function evaluateEntrySeverity(entry, profile) {
  const tags = entry.health_risk_tags || [];
  if (tags.includes("beneficial_nutrient") || tags.includes("generally_safe")) return "ok";

  if (
    tags.some((t) =>
      [
        "banned_in_eu",
        "banned_in_many_countries",
        "genotoxicity_risk",
        "trans_fat",
        "possible_carcinogen",
        "possible_human_carcinogen",
        "carcinogenic_risk",
        "carcinogenic_nitrosamines_risk"
      ].includes(t)
    )
  ) {
    return "avoid";
  }

  if (
    profile === "diabetic" &&
    tags.some((t) =>
      ["diabetes_risk", "diabetes_caution", "high_glycemic_index", "very_high_glycemic_index", "blood_sugar_spike"].includes(t)
    )
  ) {
    return "avoid";
  }

  if (profile === "low_sodium" && (tags.includes("high_sodium") || entry.category === "flavor_enhancer")) {
    return "avoid";
  }

  if (
    profile === "child" &&
    (tags.some((t) =>
      ["hyperactivity_in_children", "hyperactivity_trigger", "irritability_in_children", "asthma_trigger", "severe_asthma_trigger"].includes(t)
    ) ||
      entry.category === "colorant")
  ) {
    return "avoid";
  }

  return tags.length > 0 || entry.category === "allergen" ? "caution" : "ok";
}

export function enrichAnalysisWithRules(result, { profile = "general", allergies = "" } = {}) {
  if (!result || result.readable === false || ingredientsDb.length === 0) return result;

  const customAllergens = (allergies || "")
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2);

  const containsEn = new Set(result.allergens?.contains || []);
  const containsMs = new Set(result.allergens?.containsMs || []);
  const halalItems = new Set(result.halalCheck?.items || []);

  const updatedIngredients = (result.ingredients || []).map((ing) => {
    const ingText = `${ing.name || ""} ${ing.nameMs || ""}`.toLowerCase();
    let newLevel = ing.level || "ok";

    for (const entry of ingredientsDb) {
      const candidates = [entry.canonical_name, ...(entry.aliases || [])];
      if (candidates.some((term) => matchesTerm(ingText, term))) {
        const ruleLevel = evaluateEntrySeverity(entry, profile);
        if (ruleLevel === "avoid" || (ruleLevel === "caution" && newLevel === "ok")) {
          newLevel = ruleLevel;
        }
        for (const a of entry.associated_allergens || []) {
          containsEn.add(ALLERGEN_LABELS_EN[a] || a);
          containsMs.add(ALLERGEN_LABELS_MS[a] || a);
        }
        const tags = entry.health_risk_tags || [];
        if (tags.includes("non_vegan") || tags.includes("insect_derived")) {
          halalItems.add(ing.name);
        }
      }
    }

    if (customAllergens.some((ca) => matchesTerm(ingText, ca))) {
      newLevel = "avoid";
    }

    if (HALAL_ATTENTION_TERMS.some((t) => matchesTerm(ingText, t))) {
      halalItems.add(ing.name);
      if (profile === "halal" && newLevel === "ok") {
        newLevel = "caution";
      }
    }

    return { ...ing, level: newLevel };
  });

  const allText = updatedIngredients.map((i) => `${i.name || ""} ${i.nameMs || ""}`).join(", ").toLowerCase();
  let customAllergyTriggered = false;
  for (const ca of customAllergens) {
    if (matchesTerm(allText, ca)) {
      customAllergyTriggered = true;
      containsEn.add(ca);
      containsMs.add(ca);
    }
  }

  let verdictColor = result.verdict?.color || "green";
  if ((updatedIngredients.some((i) => i.level === "avoid") || customAllergyTriggered) && verdictColor === "green") {
    verdictColor = "red";
  } else if (customAllergyTriggered) {
    verdictColor = "red";
  }

  return {
    ...result,
    ingredients: updatedIngredients,
    allergens: {
      ...(result.allergens || {}),
      contains: Array.from(containsEn),
      containsMs: Array.from(containsMs)
    },
    halalCheck: {
      ...(result.halalCheck || {}),
      needsAttention: Boolean(result.halalCheck?.needsAttention) || halalItems.size > 0,
      items: Array.from(halalItems)
    },
    verdict: {
      ...(result.verdict || {}),
      color: verdictColor
    }
  };
}
