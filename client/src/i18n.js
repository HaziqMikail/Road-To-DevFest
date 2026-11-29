/**
 * Bilingual (EN <-> MS) Translation Dictionary & Resolvers for Label Lens
 */

export const COMMON_VERDICTS_MS = {
  "added sugar is the first ingredient. 22g per serving (5.5 teaspoons).":
    "Gula tambahan adalah ramuan utama. 22g setiap hidangan (5.5 sudu teh).",
  "try plain rolled oats topped with cinnamon and fresh berries (0g added sugar).":
    "Cuba oat gulung kosong dengan serbuk kayu manis dan buah beri segar (0g gula tambahan).",
  "380mg sodium per serving approaches the daily threshold for low sodium.":
    "380mg natrium per hidangan menghampiri had harian profil rendah garam.",
  "choose unsalted whole grain crackers or plain brown rice cakes.":
    "Pilih biskut gandum tanpa garam atau kek beras perang kosong.",
  "balanced choice! high fiber (6g), low sugar (4g), no artificial additives.":
    "Pilihan seimbang! Tinggi serat (6g), rendah gula (4g), tiada perasa tiruan.",
  "this product is already a great nutritional choice!":
    "Produk ini sudah merupakan pilihan yang sihat!",
  "no swap needed; this nutritional profile is well-balanced.":
    "Tiada pertukaran diperlukan; profil pemakanan ini sudah seimbang.",
  "no swap needed":
    "Tiada pertukaran diperlukan; produk ini merupakan pilihan yang baik.",
  "no food label or readable text was found in the provided image.":
    "Tiada label makanan atau teks jelas dikesan pada foto ini.",
  "no readable food label detected in the image.":
    "Tiada label makanan yang boleh dibaca dikesan dalam foto ini.",
  "please upload a clear photo of the nutrition panel or ingredient list.":
    "Sila muat naik foto panel nutrisi atau senarai ramuan yang lebih jelas."
};

export const COMMON_HALAL_NOTES_MS = {
  "contains gelatin. check the jakim halal logo. this is not a halal ruling.":
    "Mengandungi gelatin. Sila periksa logo halal JAKIM rasmi. Ini bukan fatwa halal.",
  "contains gelatin. check the official jakim halal logo. this is not a halal ruling.":
    "Mengandungi gelatin. Sila periksa logo halal JAKIM rasmi. Ini bukan fatwa halal.",
  "no suspicious animal-derived additives detected.":
    "Tiada ramuan haiwan yang mencurigakan dikesan.",
  "100% plant-based ingredients.":
    "100% ramuan berasaskan tumbuhan.",
  "no food label detected in the image.":
    "Tiada label makanan dikesan dalam imej.",
  "no ingredients list is visible on the label to check for animal-derived products or alcohol":
    "Tiada senarai ramuan kelihatan pada label untuk menyemak bahan berasaskan haiwan atau alkohol.",
  "no ingredients list is visible on the label to check for animal-derived products or alcohol.":
    "Tiada senarai ramuan kelihatan pada label untuk menyemak bahan berasaskan haiwan atau alkohol.",
  "no ingredients list available on label to inspect animal-derived additives. look for official halal certification if required.":
    "Tiada senarai ramuan kelihatan pada label untuk memeriksa aditif berasaskan haiwan. Sila rujuk pengesahan halal rasmi JAKIM jika perlu."
};

export const COMMON_INGREDIENTS_MS = {
  sugar: "Gula",
  "added sugar": "Gula Tambahan",
  "high fructose corn syrup": "Sirap Jagung Fruktosa Tinggi",
  "corn syrup": "Sirap Jagung",
  "wheat flour": "Tepung Gandum",
  "enriched wheat flour": "Tepung Gandum Diperkaya",
  "whole wheat flour": "Tepung Gandum Penuh",
  "palm oil": "Minyak Kelapa Sawit",
  "vegetable oil": "Minyak Sayuran",
  "soybean oil": "Minyak Kacang Soya",
  "canola oil": "Minyak Kanola",
  gelatin: "Gelatin",
  oats: "Oat",
  "rolled oats": "Oat Gulung",
  "organic rolled oats": "Oat Penuh Organik",
  "chia seeds": "Biji Chia",
  "chia seeds & almonds": "Biji Chia & Badam",
  almonds: "Badam",
  almond: "Badam",
  peanuts: "Kacang Tanah",
  peanut: "Kacang Tanah",
  "cinnamon powder": "Serbuk Kayu Manis",
  "ceylon cinnamon": "Serbuk Kayu Manis",
  cinnamon: "Kayu Manis",
  "sea salt": "Garam Laut",
  salt: "Garam",
  sodium: "Natrium",
  milk: "Susu",
  "skim milk": "Susu Skim",
  "cocoa powder": "Serbuk Koko",
  "soy lecithin": "Lesitin Soya",
  "natural flavors": "Perisa Semula Jadi",
  "natural flavor": "Perisa Semula Jadi",
  "artificial flavors": "Perisa Tiruan",
  "artificial flavor": "Perisa Tiruan",
  preservatives: "Bahan Pengawet",
  preservative: "Bahan Pengawet",
  "monosodium glutamate": "Monosodium Glutamat (MSG)",
  msg: "MSG",
  water: "Air"
};

export const COMMON_REASONS_MS = {
  "listed first by weight; causes a quick blood sugar spike.":
    "Disenaraikan paling awal mengikut berat; menyebabkan lonjakan gula dalam darah dengan pantas.",
  "refined grain with less fiber than whole wheat.":
    "Bijirin halus dengan serat yang lebih rendah berbanding gandum penuh.",
  "higher in saturated fat; best kept moderate.":
    "Tinggi lemak tepu; lebih baik dihadkan.",
  "animal-derived thickener; source is not listed on the pack.":
    "Pemekat berasaskan haiwan; sumber tidak dinyatakan pada label.",
  "whole grain rich in soluble fiber.":
    "Bijirin penuh kaya dengan serat larut.",
  "whole grain rich in soluble fiber beta-glucan.":
    "Bijirin penuh kaya dengan serat larut beta-glukan.",
  "high sodium content (380mg) for a small serving size.":
    "Kandungan natrium tinggi (380mg) bagi saiz hidangan kecil.",
  "good source of complex carbohydrates.":
    "Sumber karbohidrat kompleks yang baik.",
  "whole grain packed with dietary fiber and essential minerals.":
    "Bijirin penuh kaya dengan serat dan mineral penting.",
  "healthy unsaturated fats and plant-based protein.":
    "Lemak sihat tak tepu dan protein tumbuhan berkualiti.",
  "natural flavor without added sugar.":
    "Rasa manis semula jadi tanpa sebarang gula tambahan."
};

export const ALLERGEN_MS_MAP = {
  wheat: "gandum",
  egg: "telur",
  eggs: "telur",
  milk: "susu",
  dairy: "tenusu",
  soy: "soya",
  soybean: "kacang soya",
  soybeans: "kacang soya",
  peanut: "kacang tanah",
  peanuts: "kacang tanah",
  "tree nut": "kacang pokok",
  "tree nuts": "kacang pokok",
  almond: "badam",
  almonds: "badam",
  fish: "ikan",
  shellfish: "makanan laut bercangkerang",
  crustacean: "krustasea",
  crustaceans: "krustasea",
  sesame: "bijan",
  gluten: "gluten",
  mustard: "biji sawi",
  celery: "saderi",
  sulfites: "sulfit",
  sulphites: "sulfit"
};

export const COMMON_PRODUCT_NAMES_MS = {
  "honey crunch oat clusters": "Kluster Oat Rangup Madu",
  "nutty superfood granola": "Granola Campuran Kacang & Biji",
  "wheat savory crackers": "Biskut Gandum Masin"
};

/**
 * Translates a verdict summary string to fluent Malay.
 * Accepts existing summaryMs if present.
 */
export function getVerdictSummary(verdict, language) {
  if (!verdict) return "";
  if (language !== "ms") {
    return verdict.summaryEn || verdict.summary || "";
  }

  // 1. If explicit Malay field provided by AI/mock, use it directly
  if (verdict.summaryMs && verdict.summaryMs.trim()) {
    return verdict.summaryMs;
  }

  const text = verdict.summary || "";
  const lower = text.trim().toLowerCase();
  if (COMMON_VERDICTS_MS[lower]) {
    return COMMON_VERDICTS_MS[lower];
  }

  let s = text;

  // Handle "Balanced nutritional profile featuring good fiber (7g)..." (pure English or mixed mangled)
  s = s.replace(
    /Balanced nutritional profile (?:featuring|with) good (?:dietary )?fiber \(([^)]+)\),? protein \(([^)]+)\),? low (?:saturated fat|lemak tepu) \(([^)]+)\),? and (?:moderate sodium|natrium sederhana) \(([^)]+)\)\.?/i,
    "Profil pemakanan seimbang dengan serat baik ($1), protein ($2), lemak tepu rendah ($3), dan natrium sederhana ($4)."
  );

  // Handle "Good balance of dietary fiber (Xg) and protein (Yg)..."
  s = s.replace(
    /Good balance of (?:dietary )?fiber \(([^)]+)\) and protein \(([^)]+)\) with low (?:saturated fat|lemak tepu) \(([^)]+)\),? and (?:moderate sodium|natrium sederhana) \(([^)]+)\)\.?/i,
    "Keseimbangan baik antara serat diet ($1) dan protein ($2) dengan lemak tepu rendah ($3) dan natrium sederhana ($4)."
  );

  s = s.replace(
    /Good balance of (?:dietary )?fiber \(([^)]+)\) and protein \(([^)]+)\) with low (?:saturated fat|lemak tepu) and (?:moderate sodium|natrium sederhana)\.?/i,
    "Keseimbangan baik antara serat diet ($1) dan protein ($2) dengan lemak tepu rendah dan natrium sederhana."
  );

  // Handle "Added sugar is the first/main ingredient..."
  s = s.replace(
    /Added sugar is the (?:first|main) ingredient\.? (\d+g) per serving \(([^)]+)\)\.?/i,
    "Gula tambahan adalah ramuan utama. $1 setiap hidangan ($2)."
  );

  s = s.replace(
    /High in sugar with (\d+g) per serving \(([^)]+)\)\.?/i,
    "Tinggi kandungan gula dengan $1 setiap hidangan ($2)."
  );

  s = s.replace(
    /(\d+mg) sodium per serving approaches the daily threshold for low sodium\.?/i,
    "$1 natrium per hidangan menghampiri had harian profil rendah garam."
  );

  s = s.replace(
    /High in sodium with (\d+mg) per serving\.?/i,
    "Tinggi kandungan natrium dengan $1 setiap hidangan."
  );

  s = s.replace(
    /Balanced choice! High fiber \(([^)]+)\), low sugar \(([^)]+)\), no artificial additives\.?/i,
    "Pilihan seimbang! Tinggi serat ($1), rendah gula ($2), tiada perasa tiruan."
  );

  // Generic sentence fragment fallbacks
  s = s
    .replace(/per serving/gi, "setiap hidangan")
    .replace(/dietary fiber/gi, "serat pemakanan")
    .replace(/saturated fat/gi, "lemak tepu")
    .replace(/moderate sodium/gi, "natrium sederhana")
    .replace(/low sodium/gi, "rendah natrium")
    .replace(/high sodium/gi, "tinggi natrium")
    .replace(/high sugar/gi, "tinggi gula")
    .replace(/low sugar/gi, "rendah gula")
    .replace(/is well-balanced/gi, "adalah seimbang");

  return s;
}

/**
 * Translates healthier swap suggestion to fluent Malay.
 */
export function getVerdictSwap(verdict, language) {
  if (!verdict) return "";
  if (language !== "ms") {
    return verdict.swapEn || verdict.swap || "";
  }

  if (verdict.swapMs && verdict.swapMs.trim()) {
    return verdict.swapMs;
  }

  const text = verdict.swap || "";
  const lower = text.trim().toLowerCase();
  if (COMMON_VERDICTS_MS[lower]) {
    return COMMON_VERDICTS_MS[lower];
  }

  if (/no swap needed/i.test(text)) {
    return "Tiada pertukaran diperlukan; profil pemakanan ini sudah seimbang.";
  }

  if (/this product is already/i.test(text)) {
    return "Produk ini sudah merupakan pilihan yang sihat!";
  }

  let s = text;
  s = s.replace(
    /Try plain rolled oats topped with cinnamon and fresh berries \(([^)]+)\)\.?/i,
    "Cuba oat gulung kosong dengan serbuk kayu manis dan buah beri segar ($1)."
  );
  s = s.replace(
    /Choose unsalted whole grain crackers or plain brown rice cakes\.?/i,
    "Pilih biskut gandum tanpa garam atau kek beras perang kosong."
  );

  return s;
}

/**
 * Translates halal note to fluent Malay.
 */
export function getHalalNote(halalCheck, language) {
  if (!halalCheck) return "";
  if (language !== "ms") {
    return halalCheck.noteEn || halalCheck.note || "Check for the official JAKIM halal logo.";
  }

  if (halalCheck.noteMs && halalCheck.noteMs.trim()) {
    return halalCheck.noteMs;
  }

  const note = halalCheck.note || "";
  const lower = note.trim().toLowerCase();
  if (COMMON_HALAL_NOTES_MS[lower]) {
    return COMMON_HALAL_NOTES_MS[lower];
  }

  if (/no ingredients list (?:is )?(?:available|visible)/i.test(note)) {
    return "Tiada senarai ramuan kelihatan pada label untuk memeriksa aditif berasaskan haiwan. Sila rujuk pengesahan halal rasmi JAKIM jika perlu.";
  }

  if (/contains gelatin/i.test(note)) {
    return "Mengandungi gelatin. Sila periksa logo halal JAKIM rasmi. Ini bukan fatwa halal.";
  }

  if (/no (?:suspicious )?animal-derived/i.test(note)) {
    return "Tiada ramuan haiwan yang mencurigakan dikesan.";
  }

  if (/100% plant-based/i.test(note) || /plant-based ingredients/i.test(note)) {
    return "100% ramuan berasaskan tumbuhan.";
  }

  return note || "Sila semak logo halal rasmi JAKIM pada bungkusan.";
}

/**
 * Translates ingredient name.
 */
export function getIngredientName(ing, language) {
  if (!ing) return "";
  if (language !== "ms") return ing.name || "";
  if (ing.nameMs && ing.nameMs.trim()) return ing.nameMs;

  const lower = (ing.name || "").trim().toLowerCase();
  return COMMON_INGREDIENTS_MS[lower] || ing.name || "";
}

/**
 * Translates ingredient reason.
 */
export function getIngredientReason(ing, language) {
  if (!ing) return "";
  if (language !== "ms") return ing.reason || "";
  if (ing.reasonMs && ing.reasonMs.trim()) return ing.reasonMs;

  const lower = (ing.reason || "").trim().toLowerCase();
  return COMMON_REASONS_MS[lower] || ing.reason || "";
}

/**
 * Translates an allergen name.
 */
export function formatAllergen(name, language) {
  if (language !== "ms" || !name) return name;
  const lower = name.trim().toLowerCase();
  return ALLERGEN_MS_MAP[lower] || name;
}

/**
 * Translates product name.
 */
export function formatProductName(name, nameMs, language) {
  if (!name && !nameMs) {
    return language === "ms" ? "Label Makanan" : "Food Nutrition Label";
  }
  if (language === "ms") {
    if (nameMs && nameMs.trim()) return nameMs;
    const lower = (name || "").trim().toLowerCase();
    return COMMON_PRODUCT_NAMES_MS[lower] || name;
  }
  return name || "Food Nutrition Label";
}

/**
 * Formats serving size with Malay metric units.
 */
export function formatServingSize(size, language) {
  if (!size) return "";
  if (language !== "ms") return size;
  return size
    .replace(/\bcups?\b/gi, "cawan")
    .replace(/\bservings?\b/gi, "hidangan")
    .replace(/\bpieces?\b|\bpcs\b/gi, "keping")
    .replace(/\btablespoons?\b|\btbsp\b/gi, "sudu besar")
    .replace(/\bteaspoons?\b|\btsp\b/gi, "sudu teh")
    .replace(/\bbottles?\b/gi, "botol")
    .replace(/\bbars?\b/gi, "bar")
    .replace(/\bpacks?\b|\bpackages?\b/gi, "pek");
}
