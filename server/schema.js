import { Type } from "@google/genai";

export const responseSchema = {
  type: Type.OBJECT,
  properties: {
    readable: {
      type: Type.BOOLEAN,
      description: "True if the image is a food label and text can be extracted. False if it is not a food label or unreadable."
    },
    confidence: {
      type: Type.STRING,
      enum: ["high", "medium", "low"],
      description: "Confidence in label readability: high, medium, or low."
    },
    productName: {
      type: Type.STRING,
      nullable: true,
      description: "Product name or brand if visible on the packaging in English."
    },
    productNameMs: {
      type: Type.STRING,
      nullable: true,
      description: "Product name translated into Bahasa Melayu (or keep brand name)."
    },
    nutrition: {
      type: Type.OBJECT,
      nullable: true,
      description: "Nutritional values per serving. Return null if not readable. Never guess numbers.",
      properties: {
        servingSize: {
          type: Type.STRING,
          nullable: true,
          description: "Serving size e.g. 60g or 1 cup"
        },
        servingsPerContainer: {
          type: Type.NUMBER,
          nullable: true,
          description: "Number of servings per container"
        },
        calories: {
          type: Type.NUMBER,
          nullable: true,
          description: "Calories per serving in kcal"
        },
        totalFatG: {
          type: Type.NUMBER,
          nullable: true,
          description: "Total fat in grams"
        },
        saturatedFatG: {
          type: Type.NUMBER,
          nullable: true,
          description: "Saturated fat in grams"
        },
        sodiumMg: {
          type: Type.NUMBER,
          nullable: true,
          description: "Sodium in milligrams"
        },
        totalCarbsG: {
          type: Type.NUMBER,
          nullable: true,
          description: "Total carbohydrates in grams"
        },
        fiberG: {
          type: Type.NUMBER,
          nullable: true,
          description: "Dietary fiber in grams"
        },
        sugarsG: {
          type: Type.NUMBER,
          nullable: true,
          description: "Total sugars in grams"
        },
        proteinG: {
          type: Type.NUMBER,
          nullable: true,
          description: "Protein in grams"
        }
      }
    },
    ingredients: {
      type: Type.ARRAY,
      description: "List of extracted ingredients with assessment level and plain reason in both English and Bahasa Melayu.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "Ingredient name in English"
          },
          nameMs: {
            type: Type.STRING,
            description: "Ingredient name in Bahasa Melayu (e.g. Gula, Tepung Gandum, Garam)"
          },
          level: {
            type: Type.STRING,
            enum: ["ok", "caution", "avoid"],
            description: "Assessment: ok, caution, or avoid"
          },
          reason: {
            type: Type.STRING,
            description: "Plain, non-alarmist explanation of why this ingredient received this level in English"
          },
          reasonMs: {
            type: Type.STRING,
            description: "Plain, non-alarmist explanation translated into fluent Bahasa Melayu (Malay)"
          }
        },
        required: ["name", "level", "reason"]
      }
    },
    allergens: {
      type: Type.OBJECT,
      description: "Allergens identified from the label in English and Bahasa Melayu",
      properties: {
        contains: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of allergens explicitly declared as contained in English (e.g. wheat, soy, milk, egg)"
        },
        containsMs: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of allergens explicitly declared as contained in Bahasa Melayu (e.g. gandum, soya, susu, telur)"
        },
        mayContain: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of allergens declared as precautionary in English"
        },
        mayContainMs: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of allergens declared as precautionary in Bahasa Melayu"
        }
      },
      required: ["contains", "mayContain"]
    },
    halalCheck: {
      type: Type.OBJECT,
      description: "Halal ingredients awareness check",
      properties: {
        needsAttention: {
          type: Type.BOOLEAN,
          description: "True if animal-derived ingredients (gelatin, enzymes, lard) or alcohol are detected"
        },
        items: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of ingredients that need halal verification"
        },
        note: {
          type: Type.STRING,
          description: "Helpful note in English e.g. 'Check for the JAKIM halal logo. This is not a halal ruling.'"
        },
        noteMs: {
          type: Type.STRING,
          description: "Helpful note translated into fluent Bahasa Melayu (Malay)"
        }
      },
      required: ["needsAttention", "items", "note"]
    },
    verdict: {
      type: Type.OBJECT,
      description: "Personalised verdict based on the chosen profile",
      properties: {
        color: {
          type: Type.STRING,
          enum: ["green", "yellow", "red"],
          description: "Verdict color: green, yellow, or red"
        },
        summary: {
          type: Type.STRING,
          description: "One-line clear summary explanation for the chosen profile in English"
        },
        summaryMs: {
          type: Type.STRING,
          description: "One-line clear summary explanation translated into fluent Bahasa Melayu (Malay)"
        },
        swap: {
          type: Type.STRING,
          description: "A healthier alternative product or food swap suggestion in English"
        },
        swapMs: {
          type: Type.STRING,
          description: "Healthier alternative suggestion translated into fluent Bahasa Melayu (Malay)"
        }
      },
      required: ["color", "summary", "swap"]
    },
    disclaimer: {
      type: Type.STRING,
      description: "Mandatory disclaimer: General guidance only, not medical advice."
    }
  },
  required: [
    "readable",
    "confidence",
    "nutrition",
    "ingredients",
    "allergens",
    "halalCheck",
    "verdict",
    "disclaimer"
  ]
};
