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
      description: "Product name or brand if visible on the packaging."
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
      description: "List of extracted ingredients with assessment level and plain reason.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "Ingredient name"
          },
          level: {
            type: Type.STRING,
            enum: ["ok", "caution", "avoid"],
            description: "Assessment: ok, caution, or avoid"
          },
          reason: {
            type: Type.STRING,
            description: "Plain, non-alarmist explanation of why this ingredient received this level"
          }
        },
        required: ["name", "level", "reason"]
      }
    },
    allergens: {
      type: Type.OBJECT,
      description: "Allergens identified from the label",
      properties: {
        contains: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of allergens explicitly declared as contained (e.g. wheat, soy, milk, egg)"
        },
        mayContain: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of allergens declared as precautionary (e.g. may contain traces of peanuts)"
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
          description: "Helpful note e.g. 'Check for the JAKIM halal logo. This is not a halal ruling.'"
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
          description: "One-line clear summary explanation for the chosen profile"
        },
        swap: {
          type: Type.STRING,
          description: "A healthier alternative product or food swap suggestion"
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
