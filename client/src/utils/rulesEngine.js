import ingredientsDb from "../../../ingredients_data.json";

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
  // Use word boundaries for short/alphanumeric terms to avoid false substring hits
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(clean)}([^a-z0-9]|$)`, "i");
  return pattern.test(haystackLower);
}

function parseCustomAllergies(allergies) {
  if (!allergies || typeof allergies !== "string") return [];
  return allergies
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2);
}

function evaluateEntrySeverity(entry, profile, dietaryRules = [], healthConditions = []) {
  const tags = entry.health_risk_tags || [];
  const allergens = entry.associated_allergens || [];

  // Multi-select health conditions
  if (healthConditions.includes("celiac") && (allergens.includes("gluten") || allergens.includes("wheat") || tags.includes("celiac_disease"))) {
    return "avoid";
  }
  if (healthConditions.includes("lactose_intolerance") && (allergens.includes("dairy") || allergens.includes("milk") || tags.includes("lactose_intolerance"))) {
    return "avoid";
  }

  // Multi-select dietary rules
  if (dietaryRules.includes("vegan") && (tags.includes("non_vegan") || tags.includes("insect_derived") || allergens.includes("dairy") || allergens.includes("milk") || allergens.includes("egg") || allergens.includes("fish") || allergens.includes("shellfish"))) {
    return "avoid";
  }
  if (dietaryRules.includes("vegetarian") && (tags.includes("insect_derived") || allergens.includes("fish") || allergens.includes("shellfish"))) {
    return "avoid";
  }
  if ((dietaryRules.includes("halal") || profile === "halal") && (tags.includes("non_vegan") || tags.includes("insect_derived"))) {
    return "caution";
  }

  if (tags.includes("beneficial_nutrient") || tags.includes("generally_safe")) {
    return "ok";
  }

  // Severe universal risks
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

  if (profile === "diabetic") {
    if (
      tags.some((t) =>
        [
          "diabetes_risk",
          "diabetes_caution",
          "high_glycemic_index",
          "very_high_glycemic_index",
          "blood_sugar_spike"
        ].includes(t)
      )
    ) {
      return "avoid";
    }
  }

  if (profile === "low_sodium") {
    if (tags.includes("high_sodium") || entry.category === "flavor_enhancer") {
      return "avoid";
    }
  }

  if (profile === "child") {
    if (
      tags.some((t) =>
        [
          "hyperactivity_in_children",
          "hyperactivity_trigger",
          "irritability_in_children",
          "asthma_trigger",
          "severe_asthma_trigger"
        ].includes(t)
      ) ||
      entry.category === "colorant"
    ) {
      return "avoid";
    }
  }

  if (entry.category === "allergen") {
    return "caution";
  }

  if (tags.length > 0) {
    return "caution";
  }

  return "ok";
}

function formatRiskReason(entry, level, language) {
  const isMs = language === "ms";
  const tags = entry.health_risk_tags || [];

  if (entry.category === "allergen") {
    const allergens = (entry.associated_allergens || [])
      .map((a) => (isMs ? ALLERGEN_LABELS_MS[a] || a : ALLERGEN_LABELS_EN[a] || a))
      .join(", ");
    return isMs
      ? `Alergen dikenal pasti (${allergens || entry.canonical_name}).`
      : `Recognized allergen (${allergens || entry.canonical_name}).`;
  }

  if (tags.includes("beneficial_nutrient")) {
    return isMs ? "Bahan nutrien yang umumnya bermanfaat." : "Generally beneficial nutrient ingredient.";
  }

  if (tags.includes("generally_safe")) {
    return isMs ? "Bahan tambahan yang umumnya dianggap selamat." : "Generally recognized as safe additive.";
  }

  const readableTags = tags
    .slice(0, 3)
    .map((t) => t.replace(/_/g, " "))
    .join(", ");

  if (level === "avoid") {
    return isMs
      ? `Risiko tinggi untuk profil anda: ${readableTags}.`
      : `High concern for your profile: ${readableTags}.`;
  }

  return isMs
    ? `Perlu perhatian (${entry.category.replace(/_/g, " ")}): ${readableTags}.`
    : `Use with caution (${entry.category.replace(/_/g, " ")}): ${readableTags}.`;
}

/**
 * Deterministically analyze a raw ingredient text string against ingredients_data.json.
 */
export function analyzeTextIngredients({
  text,
  profile = "general",
  allergies = "",
  dietaryRules = [],
  healthConditions = [],
  language = "en"
}) {
  const isMs = language === "ms";
  const cleanedText = (text || "")
    .replace(/^(ingredients|ramuan|kandungan)\s*:\s*/i, "")
    .trim();

  const lowerText = cleanedText.toLowerCase();
  const customAllergens = parseCustomAllergies(allergies);

  const matchedEntries = [];
  const seenCanonical = new Set();

  for (const entry of ingredientsDb) {
    const candidates = [entry.canonical_name, ...(entry.aliases || [])];
    const hit = candidates.find((term) => matchesTerm(lowerText, term));
    if (hit && !seenCanonical.has(entry.canonical_name)) {
      seenCanonical.add(entry.canonical_name);
      matchedEntries.push({ entry, matchedTerm: hit });
    }
  }

  const allergensEn = new Set();
  const allergensMs = new Set();
  const halalItems = new Set();
  const ingredients = [];

  for (const { entry, matchedTerm } of matchedEntries) {
    let level = evaluateEntrySeverity(entry, profile, dietaryRules, healthConditions);

    // Check custom user allergies against canonical name, aliases, and associated_allergens
    const isCustomHit = customAllergens.some((ca) => {
      const caLower = ca.toLowerCase();
      return (
        entry.canonical_name.toLowerCase().includes(caLower) ||
        (entry.aliases || []).some((a) => a.toLowerCase().includes(caLower)) ||
        (entry.associated_allergens || []).some((a) => a.toLowerCase().includes(caLower))
      );
    });

    if (isCustomHit) {
      level = "avoid";
    }

    if (entry.category === "allergen" || (entry.associated_allergens || []).length > 0) {
      for (const a of entry.associated_allergens || []) {
        allergensEn.add(ALLERGEN_LABELS_EN[a] || a);
        allergensMs.add(ALLERGEN_LABELS_MS[a] || a);
      }
    }

    const tags = entry.health_risk_tags || [];
    if (
      tags.includes("non_vegan") ||
      tags.includes("insect_derived") ||
      HALAL_ATTENTION_TERMS.some((t) => matchesTerm(matchedTerm.toLowerCase(), t))
    ) {
      halalItems.add(matchedTerm);
    }

    ingredients.push({
      name: entry.canonical_name,
      nameMs: entry.aliases?.[0] || entry.canonical_name,
      level,
      reason: formatRiskReason(entry, level, "en"),
      reasonMs: formatRiskReason(entry, level, "ms")
    });
  }

  // Also check raw text for Halal attention terms not in ingredients_data.json (e.g. gelatin, lard)
  for (const term of HALAL_ATTENTION_TERMS) {
    if (matchesTerm(lowerText, term)) {
      halalItems.add(term);
      if (!seenCanonical.has(term)) {
        ingredients.push({
          name: term.charAt(0).toUpperCase() + term.slice(1),
          nameMs: term.charAt(0).toUpperCase() + term.slice(1),
          level: profile === "halal" ? "avoid" : "caution",
          reason: "Animal-derived or halal-sensitive ingredient; source is not specified.",
          reasonMs: "Bahan sensitif halal atau berasaskan haiwan; sumber tidak dinyatakan."
        });
      }
    }
  }

  // Check custom allergies directly against raw text
  for (const ca of customAllergens) {
    if (matchesTerm(lowerText, ca)) {
      allergensEn.add(ca);
      allergensMs.add(ca);
      const alreadyListed = ingredients.some((i) => i.name.toLowerCase() === ca.toLowerCase());
      if (!alreadyListed) {
        ingredients.unshift({
          name: ca,
          nameMs: ca,
          level: "avoid",
          reason: `Matches your specified allergy: ${ca}.`,
          reasonMs: `Sepadan dengan alahan anda: ${ca}.`
        });
      }
    }
  }

  // Compute verdict color
  const avoidCount = ingredients.filter((i) => i.level === "avoid").length;
  const cautionCount = ingredients.filter((i) => i.level === "caution").length;
  const hasCustomAllergyHit = customAllergens.some((ca) => matchesTerm(lowerText, ca));

  let verdictColor = "green";
  if (avoidCount > 0 || hasCustomAllergyHit) {
    verdictColor = "red";
  } else if (cautionCount > 0 || allergensEn.size > 0 || (profile === "halal" && halalItems.size > 0)) {
    verdictColor = "yellow";
  }

  const summaryEn =
    verdictColor === "red"
      ? `Found ${avoidCount} high-concern ingredient(s) for your selected profile.`
      : verdictColor === "yellow"
        ? `Contains ${cautionCount} ingredient(s) or allergens to review before consuming.`
        : "No flagged high-risk ingredients matched in the ingredient database.";

  const summaryMs =
    verdictColor === "red"
      ? `Ditemui ${avoidCount} ramuan berisiko tinggi untuk profil pilihan anda.`
      : verdictColor === "yellow"
        ? `Mengandungi ${cautionCount} ramuan atau alergen yang perlu diberi perhatian.`
        : "Tiada ramuan berisiko tinggi dikesan dalam pangkalan data ramuan.";

  const swapEn =
    verdictColor === "green"
      ? "Looks reasonable based on listed ingredients; check nutrition facts for sugar and sodium."
      : "Look for minimally processed alternatives with shorter ingredient lists and no artificial additives.";

  const swapMs =
    verdictColor === "green"
      ? "Kelihatan baik berdasarkan senarai ramuan; semak fakta nutrisi untuk gula dan garam."
      : "Cari alternatif kurang diproses dengan senarai ramuan yang lebih ringkas tanpa bahan tambahan tiruan.";

  const halalNeedsAttention = halalItems.size > 0;
  const halalList = Array.from(halalItems);

  return {
    readable: true,
    confidence: "high",
    productName: isMs ? "Analisis Teks Ramuan" : "Ingredient Text Analysis",
    productNameMs: "Analisis Teks Ramuan",
    nutrition: {
      servingSize: null,
      servingsPerContainer: null,
      calories: null,
      totalFatG: null,
      saturatedFatG: null,
      sodiumMg: null,
      totalCarbsG: null,
      fiberG: null,
      sugarsG: null,
      proteinG: null
    },
    ingredients,
    allergens: {
      contains: Array.from(allergensEn),
      containsMs: Array.from(allergensMs),
      mayContain: [],
      mayContainMs: []
    },
    halalCheck: {
      needsAttention: halalNeedsAttention,
      items: halalList,
      note: halalNeedsAttention
        ? `Flagged item(s): ${halalList.join(", ")}. Please check the official JAKIM halal logo. This is not a halal ruling.`
        : "No obvious animal-derived additives matched in text. Always verify the official JAKIM halal logo on pack.",
      noteMs: halalNeedsAttention
        ? `Item dikenal pasti: ${halalList.join(", ")}. Sila semak logo halal JAKIM rasmi. Ini bukan fatwa halal.`
        : "Tiada bahan tambahan haiwan yang ketara dikesan. Sentiasa sahkan logo halal JAKIM rasmi pada bungkusan."
    },
    verdict: {
      color: verdictColor,
      summary: isMs ? summaryMs : summaryEn,
      summaryMs,
      swap: isMs ? swapMs : swapEn,
      swapMs
    },
    disclaimer: isMs
      ? "Panduan am sahaja, bukan nasihat perubatan atau fatwa halal."
      : "General guidance only, not medical advice or a halal ruling.",
    _source: "rules_engine"
  };
}

/**
 * Enrich an existing Gemini or RulesEngine result with deterministic checks
 * from ingredients_data.json for the active profile and custom allergies.
 */
export function enrichAnalysisWithRules(
  result,
  { profile = "general", allergies = "", dietaryRules = [], healthConditions = [] } = {}
) {
  if (!result || result.readable === false) return result;

  const customAllergens = parseCustomAllergies(allergies);
  const ingredientNamesText = (result.ingredients || [])
    .map((i) => `${i.name || ""} ${i.nameMs || ""}`)
    .join(", ");

  const lowerAllText = ingredientNamesText.toLowerCase();
  const containsEn = new Set(result.allergens?.contains || []);
  const containsMs = new Set(result.allergens?.containsMs || []);
  const halalItems = new Set(result.halalCheck?.items || []);

  // 1. Check all ingredients against ingredients_data.json
  const updatedIngredients = (result.ingredients || []).map((ing) => {
    const ingText = `${ing.name || ""} ${ing.nameMs || ""}`.toLowerCase();
    let newLevel = ing.level || "ok";

    for (const entry of ingredientsDb) {
      const candidates = [entry.canonical_name, ...(entry.aliases || [])];
      if (candidates.some((term) => matchesTerm(ingText, term))) {
        const ruleLevel = evaluateEntrySeverity(entry, profile, dietaryRules, healthConditions);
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

  // 2. Check custom allergies against all text
  let customAllergyTriggered = false;
  for (const ca of customAllergens) {
    if (matchesTerm(lowerAllText, ca)) {
      customAllergyTriggered = true;
      containsEn.add(ca);
      containsMs.add(ca);
    }
  }

  // 3. Escalate verdict color if deterministic rules found a severe conflict
  let verdictColor = result.verdict?.color || "green";
  const hasAvoid = updatedIngredients.some((i) => i.level === "avoid");
  if ((hasAvoid || customAllergyTriggered) && verdictColor === "green") {
    verdictColor = "red";
  } else if (customAllergyTriggered) {
    verdictColor = "red";
  }

  const halalNeedsAttention = Boolean(result.halalCheck?.needsAttention) || halalItems.size > 0;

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
      needsAttention: halalNeedsAttention,
      items: Array.from(halalItems)
    },
    verdict: {
      ...(result.verdict || {}),
      color: verdictColor
    }
  };
}
