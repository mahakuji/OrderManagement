// Balaji Amanora catalogue. Category rules are defined once; only exceptions are overrides.
const BALAJI_AMANORA_CATEGORY_RULES = {
  Flour: { units: "kg", quantity: { min: 1, max: 500, step: 1 } },
  Spices: { units: "g", quantity: { min: 50, max: 5000, step: 50 } },
  Pulses: { units: "kg", quantity: { min: 1, max: 100, step: 1 } },
  Oil: { units: "no of pieces", quantity: { min: 1, max: 200, step: 1 } },
  Grocery: { units: "kg", quantity: { min: 1, max: 200, step: 1 } },
  Dryfruits: { units: "kg", quantity: { min: 1, max: 50, step: 1 } },
};
const BALAJI_AMANORA_UNIT_OVERRIDES = {
  ARRAROT: "kg",
  "BHATURE KA ATTA": "no of pkt",
  "MASTARD OIL": "no of pieces",
  "SUNFLOWER OIL": "no of pieces",
  "PALM OIL": "no of pieces",
  GHEE: "L",
  ROOHAFZA: "no of pieces",
  "GREEN FOOD COLOUR": "no of pieces",
  "RED FOOD COLOUR": "no of pieces",
  "COFFEE POWDER 1ORS": "no of pkt",
  "AKKHA LAL MIRCHI": "g",
};
const BALAJI_AMANORA_QUANTITY_OVERRIDES = {
  ARRAROT: { min: 1, max: 50, step: 1 },
};
const BALAJI_AMANORA_PRODUCT_NAMES = {
  Flour: [
    "MAIDA",
    "ATTA",
    "SUJI MOTA",
    "SUJI BARIK",
    "ARRAROT",
    "BHATURE KA ATTA",
  ],
  Spices: [
    "AMCHUR POWDER",
    "CHAAT MASALA",
    "JEERA",
    "KALA NAMAK",
    "TATA NAMAK",
    "JAL JEERA POWDER",
    "BLACK PEPPER POWDER",
    "KITCHEN KING MASALA",
    "GARAM MASALA",
    "HALDI POWDER",
    "SAUNTH POWDER",
    "DHANIYA POWDER",
    "TEJ PATTA",
    "PAV BHAJI MASALA",
    "CHICKEN MASALA",
    "BADI ILAICHI",
    "RAI",
    "DALCHINI",
    "STAR PHOOL",
    "AJVAIN",
    "RED CHILLI POWDER",
    "KASURI METHI",
    "KASHMIRI CHILLI POWDER",
    "HING POWDER",
  ],
  Pulses: [
    "KABULI CHANA",
    "KALA CHANA",
    "CHANA DAL",
    "MATKI",
    "STAFF RICE",
    "MASOOR DAL",
  ],
  Oil: ["MASTARD OIL", "SUNFLOWER OIL", "PALM OIL", "GHEE"],
  Grocery: [
    "SUGAR",
    "ACHAR",
    "IMLI",
    "SEV BARIK",
    "BOONDI",
    "ROOHAFZA",
    "COFFEE POWDER 1ORS",
    "NIRMA",
    "GREEN FOOD COLOUR",
    "RED FOOD COLOUR",
    "SOYA BEAN",
    "BAKING POWDER",
    "BAKING SODA",
    "COFFE POWDER 500 GM",
  ],
  Dryfruits: ["KAJU", "BADAM"],
};
const BALAJI_AMANORA_PRODUCTS = Object.entries(
  BALAJI_AMANORA_PRODUCT_NAMES,
).flatMap(([category, names]) =>
  names.map((name) => {
    const rule = BALAJI_AMANORA_CATEGORY_RULES[category];
    return {
      category,
      name,
      units: [BALAJI_AMANORA_UNIT_OVERRIDES[name] || rule.units],
      quantity: BALAJI_AMANORA_QUANTITY_OVERRIDES[name] || rule.quantity,
    };
  }),
);
