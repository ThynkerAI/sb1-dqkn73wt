export type Variant = {
  id: string;
  concentration_label: string;
  vial_ml: number;
  price_usd?: number | null;
  sku?: string | null;
  dosage_instructions?: string;
  featured?: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "peptide" | "blend" | "metabolic" | "accessory" | "vitamin";
  tags: string[];
  hero_image: string;
  gallery?: string[];
  variants: Variant[];
  compliance_note?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "amino-1mq",
    slug: "5-amino-1mq",
    name: "5-Amino-1mq",
    category: "peptide",
    tags: ["metabolic"],
    hero_image: "/5 Amino.png",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 120 },
      { id: "50mg-3ml", concentration_label: "50 mg", vial_ml: 3, price_usd: 400 }
    ]
  },
  {
    id: "aod-9604",
    slug: "aod-9604",
    name: "AOD-9604",
    category: "peptide",
    tags: ["metabolic"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 200 }
    ]
  },
  {
    id: "ara-290",
    slug: "ara-290",
    name: "ARA-290",
    category: "peptide",
    tags: ["recovery"],
    hero_image: "/ARA.png",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "bacteriostatic-water",
    slug: "bacteriostatic-water",
    name: "Bacteriostatic Water",
    category: "accessory",
    tags: ["diluent"],
    hero_image: "/Bact water.png",
    variants: [
      { id: "30ml", concentration_label: "N/A", vial_ml: 30, price_usd: 30 }
    ]
  },
  {
    id: "bpc-157",
    slug: "bpc-157",
    name: "BPC-157",
    category: "peptide",
    tags: ["recovery"],
    hero_image: "/BPC-157 Blue 5mg.png",
    gallery: ["/BPC-157 Red 10mg.png"],
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150, featured: true },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 200, featured: true },
      { id: "15mg-3ml", concentration_label: "15 mg", vial_ml: 3, price_usd: 250 },
      { id: "15mg-5ml", concentration_label: "15 mg", vial_ml: 5, price_usd: 250 }
    ]
  },
  {
    id: "glow",
    slug: "glow",
    name: "GLOW",
    category: "blend",
    tags: ["cosmetic", "recovery"],
    hero_image: "",
    variants: [
      { id: "10x50x10mg-3ml", concentration_label: "BPC-157 10mg / GHK-CU 50mg / TB-500 10mg", vial_ml: 3, price_usd: 280 }
    ]
  },
  {
    id: "glow-plus",
    slug: "glow-plus",
    name: "GLOW+",
    category: "blend",
    tags: ["cosmetic", "recovery"],
    hero_image: "",
    variants: [
      { id: "10x70x10mg-5ml", concentration_label: "BPC-157 10mg / GHK-CU 70mg / TB-500 10mg", vial_ml: 5, price_usd: 300 }
    ]
  },
  {
    id: "klow",
    slug: "klow",
    name: "KLOW",
    category: "blend",
    tags: ["cosmetic", "recovery"],
    hero_image: "",
    variants: [
      { id: "10x50x10x10mg-3ml", concentration_label: "BPC-157 10mg / GHK-CU 50mg / KPV 10mg / TB-500 10mg", vial_ml: 3, price_usd: 300 }
    ]
  },
  {
    id: "wolverine",
    slug: "wolverine",
    name: "Wolverine",
    category: "blend",
    tags: ["recovery"],
    hero_image: "/Wolverine.png",
    variants: [
      { id: "5x5mg-3ml", concentration_label: "BPC-157 5mg / TB-500 5mg", vial_ml: 3, price_usd: 175 },
      { id: "10x10mg-3ml", concentration_label: "BPC-157 10mg / TB-500 10mg", vial_ml: 3, price_usd: 200 },
      { id: "10x10mg-5ml", concentration_label: "BPC-157 10mg / TB-500 10mg", vial_ml: 5, price_usd: 250 }
    ]
  },
  {
    id: "c-glp1",
    slug: "c-glp1",
    name: "C (GLP-1)",
    category: "metabolic",
    tags: ["glp1"],
    hero_image: "",
    compliance_note: "GLP-1 receptor agonist",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 200 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 240 }
    ]
  },
  {
    id: "c3r-glp1",
    slug: "c3r-glp1",
    name: "C3R (GLP-1)",
    category: "metabolic",
    tags: ["glp1"],
    hero_image: "",
    compliance_note: "GLP-1 receptor agonist",
    variants: [
      { id: "10x10mg-3ml", concentration_label: "10mg × 10mg", vial_ml: 3, price_usd: 600 }
    ]
  },
  {
    id: "c1s-glp1",
    slug: "c1s-glp1",
    name: "C1S (GLP-1)",
    category: "metabolic",
    tags: ["glp1"],
    hero_image: "",
    compliance_note: "GLP-1 receptor agonist",
    variants: [
      { id: "2-5x2-5mg-3ml", concentration_label: "2.5mg × 2.5mg", vial_ml: 3, price_usd: 200 },
      { id: "5x5mg-3ml", concentration_label: "5mg × 5mg", vial_ml: 3, price_usd: 275 },
      { id: "10x10mg-3ml", concentration_label: "10mg × 10mg", vial_ml: 3, price_usd: 300 }
    ]
  },
  {
    id: "c2t-glp1",
    slug: "c2t-glp1",
    name: "C2T (GLP-1)",
    category: "metabolic",
    tags: ["glp1"],
    hero_image: "",
    compliance_note: "GLP-1 receptor agonist",
    variants: [
      { id: "10x10mg-3ml", concentration_label: "10mg × 10mg", vial_ml: 3, price_usd: 360 }
    ]
  },
  {
    id: "cjc-1295-dac",
    slug: "cjc-1295-dac",
    name: "CJC-1295 with DAC",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "cjc-1295",
    slug: "cjc-1295",
    name: "CJC-1295",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      {
        id: "1mgml-5ml",
        concentration_label: "1 mg/mL",
        vial_ml: 5,
        price_usd: 240,
        dosage_instructions: "Inject 10–20 units SQ at night on empty stomach."
      }
    ]
  },
  {
    id: "cjc-1295-ipamorelin",
    slug: "cjc-1295-ipamorelin",
    name: "CJC-1295/Ipamorelin",
    category: "blend",
    tags: ["gh-igf"],
    hero_image: "/Ipamorelin.png",
    variants: [
      { id: "5x5mg-3ml", concentration_label: "CJC 5mg / Ipa 5mg", vial_ml: 3, price_usd: 200 },
      { id: "10x10mg-3ml", concentration_label: "CJC 10mg / Ipa 10mg", vial_ml: 3, price_usd: 250, featured: true },
      { id: "12x6mg-5ml", concentration_label: "CJC 12mg / Ipa 6mg", vial_ml: 5, price_usd: 225 }
    ]
  },
  {
    id: "dsip",
    slug: "dsip",
    name: "DSIP",
    category: "peptide",
    tags: ["sleep"],
    hero_image: "/DSIP.png",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 100 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 125, featured: true }
    ]
  },
  {
    id: "epithalon",
    slug: "epithalon",
    name: "Epithalon",
    category: "peptide",
    tags: ["longevity"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 100 },
      { id: "50mg-3ml", concentration_label: "50 mg", vial_ml: 3, price_usd: 150 },
      { id: "50mg-10ml", concentration_label: "50 mg", vial_ml: 10, price_usd: 200 }
    ]
  },
  {
    id: "follistatin",
    slug: "follistatin",
    name: "Follistatin",
    category: "peptide",
    tags: ["muscle"],
    hero_image: "",
    variants: [
      { id: "1mg-3ml", concentration_label: "1 mg", vial_ml: 3, price_usd: 250 }
    ]
  },
  {
    id: "ghk-cu",
    slug: "ghk-cu",
    name: "GHK-CU",
    category: "peptide",
    tags: ["cosmetic"],
    hero_image: "/GHK-CU.png",
    variants: [
      { id: "50mg-3ml", concentration_label: "50 mg", vial_ml: 3, price_usd: 120, featured: true },
      { id: "70mg-5ml", concentration_label: "70 mg", vial_ml: 5, price_usd: 150 },
      { id: "100mg-3ml", concentration_label: "100 mg", vial_ml: 3, price_usd: 175 }
    ]
  },
  {
    id: "ghrp-2",
    slug: "ghrp-2",
    name: "GHRP-2",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 100 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "ghrp-6",
    slug: "ghrp-6",
    name: "GHRP-6",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 125 }
    ]
  },
  {
    id: "gonadorelin",
    slug: "gonadorelin",
    name: "Gonadorelin",
    category: "peptide",
    tags: ["hormonal"],
    hero_image: "",
    variants: [
      { id: "2mg-3ml", concentration_label: "2 mg", vial_ml: 3, price_usd: 125 }
    ]
  },
  {
    id: "igf-1-lr3",
    slug: "igf-1-lr3",
    name: "IGF-1 LR3",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      { id: "0-1mg-3ml", concentration_label: "0.1 mg", vial_ml: 3, price_usd: 150 },
      { id: "1mg-3ml", concentration_label: "1 mg", vial_ml: 3, price_usd: 200 }
    ]
  },
  {
    id: "igf-des",
    slug: "igf-des",
    name: "IGF-DES",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      { id: "2mg-3ml", concentration_label: "2 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "ipamorelin",
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      {
        id: "1mgml-5ml",
        concentration_label: "1 mg/mL",
        vial_ml: 5,
        price_usd: 200,
        dosage_instructions: "Inject 50 units SQ daily."
      }
    ]
  },
  {
    id: "kisspeptin",
    slug: "kisspeptin",
    name: "Kisspeptin",
    category: "peptide",
    tags: ["hormonal"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 125 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 175 }
    ]
  },
  {
    id: "kpv",
    slug: "kpv",
    name: "KPV",
    category: "peptide",
    tags: ["anti-inflammatory"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "lc-120",
    slug: "lc-120",
    name: "LC-120",
    category: "peptide",
    tags: ["metabolic"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "l-glutathione",
    slug: "l-glutathione",
    name: "L-Glutathione",
    category: "vitamin",
    tags: ["wellness", "antioxidant"],
    hero_image: "",
    variants: [
      {
        id: "200mgml-5ml",
        concentration_label: "200 mg/mL",
        vial_ml: 5,
        price_usd: 160,
        dosage_instructions: ""
      }
    ]
  },
  {
    id: "ll-37",
    slug: "ll-37",
    name: "LL-37",
    category: "peptide",
    tags: ["immune"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "mz",
    slug: "1mz",
    name: "1MZ",
    category: "peptide",
    tags: ["metabolic"],
    hero_image: "/1mz.png",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 250 }
    ]
  },
  {
    id: "mgf",
    slug: "mgf",
    name: "MGF",
    category: "peptide",
    tags: ["recovery"],
    hero_image: "",
    variants: [
      { id: "2mg-3ml", concentration_label: "2 mg", vial_ml: 3, price_usd: 125 }
    ]
  },
  {
    id: "mots-c",
    slug: "mots-c",
    name: "MOTS-C",
    category: "peptide",
    tags: ["metabolic"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 },
      { id: "40mg-3ml", concentration_label: "40 mg", vial_ml: 3, price_usd: 225 }
    ]
  },
  {
    id: "melanotan-1",
    slug: "melanotan-1",
    name: "Melanotan 1",
    category: "peptide",
    tags: ["tanning"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 125 }
    ]
  },
  {
    id: "mt-2",
    slug: "mt-2",
    name: "MT-2 (Melanotan 2 Acetate)",
    category: "peptide",
    tags: ["tanning"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "nad-plus",
    slug: "nad-plus",
    name: "NAD+",
    category: "vitamin",
    tags: ["wellness", "mitochondrial"],
    hero_image: "/NAD+.png",
    variants: [
      {
        id: "200mgml-10ml",
        concentration_label: "200 mg/mL",
        vial_ml: 10,
        price_usd: 200,
        dosage_instructions: "Inject 25–50 units SQ three times weekly."
      }
    ]
  },
  {
    id: "oxytocin",
    slug: "oxytocin",
    name: "Oxytocin",
    category: "peptide",
    tags: ["wellness"],
    hero_image: "",
    variants: [
      { id: "2mg-3ml", concentration_label: "2 mg", vial_ml: 3, price_usd: 125 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 }
    ]
  },
  {
    id: "peg-mgf",
    slug: "peg-mgf",
    name: "PEG MGF",
    category: "peptide",
    tags: ["recovery"],
    hero_image: "",
    variants: [
      { id: "2mg-3ml", concentration_label: "2 mg", vial_ml: 3, price_usd: 130 }
    ]
  },
  {
    id: "pinealon",
    slug: "pinealon",
    name: "Pinealon",
    category: "peptide",
    tags: ["cognitive"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 120 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 },
      { id: "20mg-3ml", concentration_label: "20 mg", vial_ml: 3, price_usd: 200 }
    ]
  },
  {
    id: "pt-141",
    slug: "pt-141",
    name: "PT-141",
    category: "peptide",
    tags: ["libido"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 140 }
    ]
  },
  {
    id: "pt-141-kiss-pinealon",
    slug: "pt-141-kisspeptin-pinealon",
    name: "PT-141/Kisspeptin/Pinealon",
    category: "blend",
    tags: ["libido", "cognitive"],
    hero_image: "",
    variants: [
      { id: "5x2x3mg-5ml", concentration_label: "PT-141 5mg / Kisspeptin 2mg / Pinealon 3mg", vial_ml: 5, price_usd: 210 }
    ]
  },
  {
    id: "r-glp1",
    slug: "3r-glp1",
    name: "3R (GLP-1)",
    category: "metabolic",
    tags: ["glp1"],
    hero_image: "/3R.png",
    compliance_note: "GLP-1 receptor agonist",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 240 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 270 },
      { id: "15mg-3ml", concentration_label: "15 mg", vial_ml: 3, price_usd: 300 },
      { id: "20mg-3ml", concentration_label: "20 mg", vial_ml: 3, price_usd: 400 },
      { id: "30mg-3ml", concentration_label: "30 mg", vial_ml: 3, price_usd: 450 },
      { id: "40mg-3ml", concentration_label: "40 mg", vial_ml: 3, price_usd: 500 },
      { id: "50mg-3ml", concentration_label: "50 mg", vial_ml: 3, price_usd: 550 }
    ]
  },
  {
    id: "selank",
    slug: "selank",
    name: "Selank",
    category: "peptide",
    tags: ["cognitive"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 100 },
      { id: "11mg-3ml", concentration_label: "11 mg", vial_ml: 3, price_usd: 125 }
    ]
  },
  {
    id: "selank-semax",
    slug: "selank-semax",
    name: "Selank/Semax",
    category: "blend",
    tags: ["cognitive"],
    hero_image: "",
    variants: [
      { id: "5x5mg-3ml", concentration_label: "Selank 5mg / Semax 5mg", vial_ml: 3, price_usd: 130 }
    ]
  },
  {
    id: "semax",
    slug: "semax",
    name: "Semax",
    category: "peptide",
    tags: ["cognitive"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 100 },
      { id: "11mg-3ml", concentration_label: "11 mg", vial_ml: 3, price_usd: 125 }
    ]
  },
  {
    id: "sermorelin",
    slug: "sermorelin",
    name: "Sermorelin",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "/Sermoreline.png",
    variants: [
      {
        id: "3mgml-3ml",
        concentration_label: "3 mg/mL",
        vial_ml: 3,
        price_usd: 200,
        dosage_instructions: "Inject 300 mcg SQ daily before bed."
      }
    ]
  },
  {
    id: "slu-pp-332",
    slug: "slu-pp-332",
    name: "SLU-PP-332",
    category: "peptide",
    tags: ["metabolic"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 140 }
    ]
  },
  {
    id: "ss-31",
    slug: "ss-31",
    name: "SS-31",
    category: "peptide",
    tags: ["mitochondrial"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 150 },
      { id: "50mg-3ml", concentration_label: "50 mg", vial_ml: 3, price_usd: 300 }
    ]
  },
  {
    id: "sv",
    slug: "sv",
    name: "SV",
    category: "peptide",
    tags: ["metabolic"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 250 }
    ]
  },
  {
    id: "tb-500",
    slug: "tb-500",
    name: "TB-500",
    category: "peptide",
    tags: ["recovery"],
    hero_image: "/TB-500.png",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 130 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 180, featured: true },
      { id: "15mg-5ml", concentration_label: "15 mg", vial_ml: 5, price_usd: 230 }
    ]
  },
  {
    id: "tesamorelin",
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "peptide",
    tags: ["gh-igf"],
    hero_image: "/Tesamore.png",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 130 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 180 },
      { id: "15mg-3ml", concentration_label: "15 mg", vial_ml: 3, price_usd: 200 },
      { id: "20mg-3ml", concentration_label: "20 mg", vial_ml: 3, price_usd: 225 },
      { id: "15mg-5ml", concentration_label: "15 mg", vial_ml: 5, price_usd: 250 }
    ]
  },
  {
    id: "tesamorelin-ipamorelin",
    slug: "tesamorelin-ipamorelin",
    name: "Tesamorelin/Ipamorelin",
    category: "blend",
    tags: ["gh-igf"],
    hero_image: "",
    variants: [
      { id: "5x5mg-3ml", concentration_label: "Tesa 5mg / Ipa 5mg", vial_ml: 3, price_usd: 175 },
      { id: "10x10mg-3ml", concentration_label: "Tesa 10mg / Ipa 10mg", vial_ml: 3, price_usd: 225 },
      { id: "12x3mg-3ml", concentration_label: "Tesa 12mg / Ipa 3mg", vial_ml: 3, price_usd: 200 },
      { id: "12x6mg-5ml", concentration_label: "Tesa 12mg / Ipa 6mg", vial_ml: 5, price_usd: 200 }
    ]
  },
  {
    id: "thymalin",
    slug: "thymalin",
    name: "Thymalin",
    category: "peptide",
    tags: ["immune"],
    hero_image: "",
    variants: [
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 120 }
    ]
  },
  {
    id: "thymosin-alpha-1",
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha 1",
    category: "peptide",
    tags: ["immune"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 150 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 175 }
    ]
  },
  {
    id: "thymosin-alpha-1-thymulin",
    slug: "thymosin-alpha-1-thymulin",
    name: "Thymosin Alpha 1 / Thymulin",
    category: "blend",
    tags: ["immune"],
    hero_image: "",
    variants: [
      { id: "10mg-6ml", concentration_label: "10 mg", vial_ml: 6, price_usd: 225 }
    ]
  },
  {
    id: "vip",
    slug: "vip",
    name: "VIP",
    category: "peptide",
    tags: ["respiratory"],
    hero_image: "",
    variants: [
      { id: "5mg-3ml", concentration_label: "5 mg", vial_ml: 3, price_usd: 130 },
      { id: "10mg-3ml", concentration_label: "10 mg", vial_ml: 3, price_usd: 200 }
    ]
  },
  {
    id: "vitamin-b12",
    slug: "vitamin-b12",
    name: "Vitamin B-12",
    category: "vitamin",
    tags: ["wellness", "energy"],
    hero_image: "",
    variants: [
      {
        id: "1000mcgml-10ml",
        concentration_label: "1,000 mcg/mL",
        vial_ml: 10,
        price_usd: 150,
        dosage_instructions: "Inject 1 mL IM weekly."
      }
    ]
  }
];

export const OLD_SLUG_REDIRECTS: Record<string, string> = {
  "5-amino-1mq-5mg-3ml": "5-amino-1mq",
  "5-amino-1mq-50mg-3ml": "5-amino-1mq",
  "aod-9604-5mg-3ml": "aod-9604",
  "aod-9604-10mg-3ml": "aod-9604",
  "ara-290-10mg-3ml": "ara-290",
  "bacteriostatic-water-30ml": "bacteriostatic-water",
  "bpc-157-5mg-3ml": "bpc-157",
  "bpc-157-10mg-3ml": "bpc-157",
  "bpc-157-15mg-3ml": "bpc-157",
  "bpc-157-15mg-5ml": "bpc-157",
  "bpc-ghkcu-tb500-10x50x10mg-3ml": "glow",
  "bpc-ghkcu-tb500-10x70x10mg-5ml": "glow-plus",
  "bpc-ghkcu-kpv-tb500-10x50x10x10mg-3ml": "klow",
  "bpc-tb500-5x5mg-3ml": "wolverine",
  "bpc-tb500-10x10mg-3ml": "wolverine",
  "bpc-tb500-10x10mg-5ml": "wolverine",
  "c-5mg-3ml": "c-glp1",
  "c-10mg-3ml": "c-glp1",
  "c3r-10x10mg-3ml": "c3r-glp1",
  "c1s-2-5x2-5mg-3ml": "c1s-glp1",
  "c1s-5x5mg-3ml": "c1s-glp1",
  "c1s-10x10mg-3ml": "c1s-glp1",
  "c2t-10x10mg-3ml": "c2t-glp1",
  "cjc-1295-dac-5mg-3ml": "cjc-1295-dac",
  "cjc-1295-ipamorelin-5x5mg-3ml": "cjc-1295-ipamorelin",
  "cjc-1295-ipamorelin-10x10mg-3ml": "cjc-1295-ipamorelin",
  "cjc-1295-ipamorelin-12x6mg-5ml": "cjc-1295-ipamorelin",
  "dsip-5mg-3ml": "dsip",
  "dsip-10mg-3ml": "dsip",
  "epithalon-10mg-3ml": "epithalon",
  "epithalon-50mg-3ml": "epithalon",
  "epithalon-50mg-10ml": "epithalon",
  "follistatin-1mg-3ml": "follistatin",
  "ghk-cu-50mg-3ml": "ghk-cu",
  "ghk-cu-70mg-5ml": "ghk-cu",
  "ghk-cu-100mg-3ml": "ghk-cu",
  "ghrp-2-5mg-3ml": "ghrp-2",
  "ghrp-2-10mg-3ml": "ghrp-2",
  "ghrp-6-5mg-3ml": "ghrp-6",
  "ghrp-6-10mg-3ml": "ghrp-6",
  "gonadorelin-2mg-3ml": "gonadorelin",
  "igf-1lr3-0-1mg-3ml": "igf-1-lr3",
  "igf-1lr3-1mg-3ml": "igf-1-lr3",
  "igf-des-2mg-3ml": "igf-des",
  "kisspeptin-5mg-3ml": "kisspeptin",
  "kisspeptin-10mg-3ml": "kisspeptin",
  "kpv-10mg-3ml": "kpv",
  "lc-120-5mg-3ml": "lc-120",
  "ll-37-5mg-3ml": "ll-37",
  "1mz-5mg-3ml": "1mz",
  "1mz-10mg-3ml": "1mz",
  "mgf-2mg-3ml": "mgf",
  "mots-c-10mg-3ml": "mots-c",
  "mots-c-40mg-3ml": "mots-c",
  "melanotan-1-10mg-3ml": "melanotan-1",
  "mt-2-10mg-3ml": "mt-2",
  "oxytocin-2mg-3ml": "oxytocin",
  "oxytocin-10mg-3ml": "oxytocin",
  "peg-mgf-2mg-3ml": "peg-mgf",
  "pinealon-5mg-3ml": "pinealon",
  "pinealon-10mg-3ml": "pinealon",
  "pinealon-20mg-3ml": "pinealon",
  "pt-141-10mg-3ml": "pt-141",
  "pt-141-kisspeptin-pinealon-5x2x3mg-5ml": "pt-141-kisspeptin-pinealon",
  "3r-5mg-3ml": "3r-glp1",
  "3r-10mg-3ml": "3r-glp1",
  "3r-15mg-3ml": "3r-glp1",
  "3r-20mg-3ml": "3r-glp1",
  "3r-30mg-3ml": "3r-glp1",
  "3r-40mg-3ml": "3r-glp1",
  "3r-50mg-3ml": "3r-glp1",
  "selank-5mg-3ml": "selank",
  "selank-11mg-3ml": "selank",
  "selank-semax-5x5mg-3ml": "selank-semax",
  "semax-5mg-3ml": "semax",
  "semax-11mg-3ml": "semax",
  "slu-pp-332-5mg-3ml": "slu-pp-332",
  "ss-31-10mg-3ml": "ss-31",
  "ss-31-50mg-3ml": "ss-31",
  "sv-10mg-3ml": "sv",
  "tb-500-5mg-3ml": "tb-500",
  "tb-500-10mg-3ml": "tb-500",
  "tb-500-15mg-5ml": "tb-500",
  "tesamorelin-5mg-3ml": "tesamorelin",
  "tesamorelin-10mg-3ml": "tesamorelin",
  "tesamorelin-15mg-3ml": "tesamorelin",
  "tesamorelin-20mg-3ml": "tesamorelin",
  "tesamorelin-15mg-5ml": "tesamorelin",
  "tesamorelin-ipamorelin-5x5mg-3ml": "tesamorelin-ipamorelin",
  "tesamorelin-ipamorelin-10x10mg-3ml": "tesamorelin-ipamorelin",
  "tesamorelin-ipamorelin-12x3mg-3ml": "tesamorelin-ipamorelin",
  "tesamorelin-ipamorelin-12x6mg-5ml": "tesamorelin-ipamorelin",
  "thymalin-10mg-3ml": "thymalin",
  "thymosin-alpha-1-5mg-3ml": "thymosin-alpha-1",
  "thymosin-alpha-1-10mg-3ml": "thymosin-alpha-1",
  "thymosin-alpha-1-thymulin-10mg-6ml": "thymosin-alpha-1-thymulin",
  "vip-5mg-3ml": "vip",
  "vip-10mg-3ml": "vip"
};

export const generateOrderId = (prefix: string = "HERO"): string => {
  const num = Math.floor(Math.random() * 100000).toString().padStart(5, "0");
  return `${prefix}-${num}`;
};
