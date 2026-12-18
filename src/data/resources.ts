export interface GuideComparisonRow {
  feature: string;
  col1: string;
  col2: string;
  col3?: string;
}

export interface ResourceGuide {
  slug: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  directAnswer: string;
  comparisonTitle: string;
  comparisonHeaders: string[];
  comparisonRows: GuideComparisonRow[];
  sections: { heading: string; body: string; bullets?: string[] }[];
  relatedProductIds: string[];
  faqs: { q: string; a: string }[];
}

export interface GlossaryTerm {
  term: string;
  shortCode?: string;
  definition: string;
  relatedProduct?: { label: string; path: string };
}

export const resourceGuides: ResourceGuide[] = [
  {
    slug: "sbs-vs-duplex-vs-kraft-paperboard",
    category: "Material Engineering",
    readTime: "5 min read",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    title: "SBS vs. Duplex vs. Kraft Paperboard: Which Grade Should You Choose for Mono Cartons?",
    seoTitle: "SBS vs Duplex vs Kraft Board for Mono Cartons | ADBPack",
    seoDescription: "Compare Virgin SBS (FBB), Coated Duplex, and Natural Kraft paperboard by GSM, print clarity, food/pharma compliance, stiffness & cost to choose the best carton stock.",
    seoKeywords: "SBS vs duplex board, FBB vs duplex paperboard, best paperboard for pharma mono cartons, kraft vs SBS cosmetic box, GSM guide for mono cartons India",
    directAnswer: "Choose Virgin SBS / FBB (280–400 GSM) for pharmaceuticals, cosmetics, perfumes, and food products where bright white interiors, Pantone accuracy, and odor-free hygiene matter. Choose Coated Duplex Board (300–450 GSM) for cost-sensitive FMCG retail cartons, and Natural Kraft Board (280–400 GSM) for eco-friendly organic or rustic D2C brands.",
    comparisonTitle: "SBS (FBB) vs. Coated Duplex vs. Natural Kraft Board Comparison",
    comparisonHeaders: ["Property", "Virgin SBS / FBB Board", "Coated Duplex Board (Grey/White Back)", "Natural Unbleached Kraft Board"],
    comparisonRows: [
      {
        feature: "Fiber Composition",
        col1: "100% Virgin bleached chemical wood pulp",
        col2: "Recycled fiber base with clay-coated white top liner",
        col3: "Virgin or high-strength recycled unbleached brown kraft fibers"
      },
      {
        feature: "Typical GSM Range",
        col1: "250 – 450 GSM (most common: 300–350 GSM)",
        col2: "280 – 450 GSM (most common: 320–400 GSM)",
        col3: "250 – 400 GSM"
      },
      {
        feature: "Interior Appearance",
        col1: "Bright white & clean inside and out",
        col2: "Grey back (LWC/HWC) or off-white back",
        col3: "Natural brown rustic finish inside and out"
      },
      {
        feature: "Print Clarity & Finishes",
        col1: "Highest — ideal for 4-pt pharma text, foil, embossing & Spot UV",
        col2: "Very good on outer coated face; good for lamination & varnish",
        col3: "Best with bold black/white/spot Pantone & minimalist foil"
      },
      {
        feature: "Food & Pharma Suitability",
        col1: "Excellent (low-odor virgin fibers, preferred for export)",
        col2: "Suitable for secondary retail packaging (non-direct food contact)",
        col3: "Good for dry organic foods, soaps, apparel & eco D2C"
      },
      {
        feature: "Relative Unit Cost",
        col1: "Higher (Premium tier)",
        col2: "Most economical (High-volume value tier)",
        col3: "Mid-tier (Eco-positioning tier)"
      }
    ],
    sections: [
      {
        heading: "1. When to Specify Virgin SBS / FBB Board",
        body: "Solid Bleached Sulfate (SBS) and Folding Box Board (FBB) are the gold standard for pharmaceutical, nutraceutical, skincare, and fragrance mono cartons—especially for export to the USA, UK, Europe, and UAE. Because virgin fibers have higher stiffness-to-weight ratios and consistent caliper thickness, SBS cartons feed smoothly on high-speed automatic cartoning lines and hold sharp Braille embossing without cracking.",
        bullets: [
          "250–300 GSM SBS: Lightweight tablet strips, tube creams, lipsticks, tea bags",
          "320–350 GSM SBS: Skincare serum bottles, vitamin jars, perfumery cartons",
          "380–450 GSM SBS: Heavy glass bottles, luxury cosmetics, premium spirits"
        ]
      },
      {
        heading: "2. When Coated Duplex Board Saves 20–30% Without Sacrificing Shelf Impact",
        body: "If your product is already sealed inside a primary plastic jar, metal tin, or blister strip and competes in price-sensitive FMCG retail, Coated Duplex Board offers a smooth white clay-coated exterior that accepts vibrant CMYK offset printing, matte/gloss lamination, and metallic foiling at significantly lower raw material cost than virgin SBS."
      },
      {
        heading: "3. Choosing GSM Correctly for Heavy Glass Bottles",
        body: "For 500ml–750ml glass bottles (hair oils, syrups, liquor), board GSM alone is not enough. Pair 380–450 GSM board with a Crash-Lock (Auto-Lock) bottom or upgrade to E-Flute litho-laminated corrugated board so the carton base never opens under vertical load."
      }
    ],
    relatedProductIds: ["mono-cartons", "corrugated-boxes", "cold-seal-blisters"],
    faqs: [
      {
        q: "What is the difference between FBB (Folding Box Board) and SBS?",
        a: "Both are virgin boards used for premium mono cartons. SBS (Solid Bleached Sulfate) is bright white throughout every ply, while FBB (Folding Box Board) uses bleached virgin outer plies around a stiff mechanical-pulp middle layer—delivering slightly higher rigidity at the same GSM."
      },
      {
        q: "Can ADBPack send physical board samples before I decide between SBS and Duplex?",
        a: "Yes. Request a sample kit via our Contact or Quote page and we can share swatches of 300–400 GSM SBS, Duplex, and Kraft boards with matte, gloss, velvet, and foil finishes."
      }
    ]
  },
  {
    slug: "mono-carton-vs-rigid-box-vs-corrugated",
    category: "Packaging Selection",
    readTime: "6 min read",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    title: "Mono Cartons vs. Rigid Boxes vs. Corrugated Mailers: Cost, MOQ & Export Guide",
    seoTitle: "Mono Carton vs Rigid Box vs Corrugated Mailer | ADBPack",
    seoDescription: "Side-by-side B2B comparison of folding mono cartons, luxury rigid setup boxes, and printed E-flute corrugated mailers across MOQ, board thickness, freight CBM, and best use.",
    seoKeywords: "mono carton vs rigid box, folding carton vs rigid box cost, rigid box vs corrugated mailer box, best custom box for D2C brand India",
    directAnswer: "Mono cartons (250–450 GSM) ship flat, offer the lowest unit cost and freight volume, and fit pharma, FMCG, and everyday cosmetics (MOQ 2,000 sheets). Rigid boxes (1.5–3.0mm greyboard) deliver luxury unboxing for perfumes, gifting, and high-ticket D2C (MOQ 1,000 boxes). E-flute corrugated mailers combine offset branding with shipping durability (MOQ 2,000 sheets).",
    comparisonTitle: "Mono Carton vs. Luxury Rigid Box vs. E-Flute Corrugated Mailer",
    comparisonHeaders: ["Criterion", "Mono Carton (Folding Carton)", "Luxury Rigid Box (Set-Up Box)", "Printed E-Flute Corrugated Mailer"],
    comparisonRows: [
      {
        feature: "Wall Construction",
        col1: "Single-layer 250–450 GSM paperboard (0.35–0.60mm)",
        col2: "1.5mm–3.0mm high-density greyboard wrapped in art/textured paper",
        col3: "1.5mm E-flute micro-corrugated board laminated with printed sheet"
      },
      {
        feature: "Shipping Format & Freight CBM",
        col1: "Ships 100% flat — lowest export CBM & storage cost",
        col2: "Ships pre-assembled (or collapsible magnetic) — higher CBM",
        col3: "Ships 100% flat — compact warehouse & export footprint"
      },
      {
        feature: "ADBPack Standard MOQ",
        col1: "2,000 Sheets (yields 4,000–20,000+ boxes by size)",
        col2: "1,000 Boxes",
        col3: "2,000 Sheets"
      },
      {
        feature: "Transit Protection",
        col1: "Retail shelf box (requires outer shipper for courier/export)",
        col2: "High crush protection with EVA foam/velvet cavity inserts",
        col3: "Self-shipping mailer — survives direct courier & e-commerce transit"
      },
      {
        feature: "Typical Production Lead Time",
        col1: "7–10 business days",
        col2: "10–15 business days",
        col3: "7–12 business days"
      },
      {
        feature: "Best-Fit Products",
        col1: "Medicines, serums, creams, soaps, spices, tea bags, bottles",
        col2: "Perfumes, oud, jewelry, luxury spirits, watches, corporate gift sets",
        col3: "D2C subscription kits, skincare bundles, electronics, footwear"
      }
    ],
    sections: [
      {
        heading: "1. How Freight Volume (CBM) Affects International Exports",
        body: "If you are importing packaging from India to the UAE, USA, or Europe, shipping air is expensive. Mono cartons and E-flute corrugated mailers ship completely flat, letting you fit tens of thousands of units into a single LCL pallet or 20ft container. For luxury rigid boxes, ask ADBPack about **collapsible magnetic rigid boxes**—they ship flat like cartons to cut ocean freight CBM by up to 65% while assembling into a solid magnetic presentation box in seconds."
      },
      {
        heading: "2. Matching Packaging to Product Retail Price (AOV)",
        body: "As an industry rule of thumb, secondary retail packaging typically accounts for 3%–8% of your retail selling price. Everyday retail SKUs under $25 pair best with virgin SBS mono cartons, multi-SKU D2C bundles thrive in inside-out printed E-flute mailers, and luxury items above $50 (perfumes, watches, reserve spirits, festive hampers) justify magnetic or shoulder-neck rigid boxes."
      }
    ],
    relatedProductIds: ["mono-cartons", "rigid-boxes", "corrugated-boxes"],
    faqs: [
      {
        q: "Can ADBPack manufacture collapsible rigid boxes to save international shipping cost?",
        a: "Yes. We manufacture flat-pack collapsible magnetic closure rigid boxes with peel-and-stick corner tabs that drastically reduce air and sea freight CBM while maintaining a true 2mm+ rigid luxury feel."
      },
      {
        q: "Can I pair an inner mono carton with a matching outer E-flute mailer box?",
        a: "Yes. Producing your inner folding cartons, bottle roll labels, outer E-flute D2C mailer, and branded BOPP tape together at ADBPack ensures exact Pantone color consistency."
      }
    ]
  },
  {
    slug: "3-ply-vs-5-ply-vs-eflute-corrugated-boxes",
    category: "Logistics & Corrugated",
    readTime: "5 min read",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    title: "3-Ply vs. 5-Ply vs. E-Flute Corrugated Boxes: Strength, ECT & Shipping Guide",
    seoTitle: "3-Ply vs 5-Ply vs E-Flute Corrugated Boxes | ADBPack",
    seoDescription: "Understand corrugated box ply counts, flute profiles (E, B, C), bursting factor (BF), and edge crush test (ECT) to prevent transit damage in e-commerce & global exports.",
    seoKeywords: "3 ply vs 5 ply corrugated box, E flute mailer box vs 3 ply, corrugated box bursting factor ECT India, export master carton specification",
    directAnswer: "Use 3-Ply E-Flute (1.5mm thin wall) for high-resolution offset-printed D2C mailer boxes and retail display cartons. Use 3-Ply B/C-Flute (3–4mm) for lightweight shipping up to 8–10 kg, and upgrade to 5-Ply Double-Wall (6–7mm) high-ECT corrugated cartons for heavy industrial goods (10–35+ kg), glass bottles, and sea/air export master cartons.",
    comparisonTitle: "3-Ply E-Flute vs. 3-Ply B/C-Flute vs. 5-Ply Double-Wall Comparison",
    comparisonHeaders: ["Specification", "3-Ply E-Flute (Micro-Flute)", "3-Ply B/C-Flute (Single Wall)", "5-Ply B+C / B+E (Double Wall)"],
    comparisonRows: [
      {
        feature: "Board Thickness",
        col1: "~1.5 mm (90 flutes/ft)",
        col2: "3.0 – 4.0 mm (42–50 flutes/ft)",
        col3: "6.0 – 7.0 mm (2 fluted layers + 3 liners)"
      },
      {
        feature: "Recommended Payload",
        col1: "0.5 kg – 4 kg",
        col2: "2 kg – 10 kg",
        col3: "10 kg – 35+ kg"
      },
      {
        feature: "Print Surface Quality",
        col1: "Excellent — ideal for litho-laminated CMYK offset & inside-out print",
        col2: "Good for 1–3 color flexo branding & shipping icons",
        col3: "Strong flexo branding + optional litho-laminated outer liner"
      },
      {
        feature: "Stacking & Humidity Resilience",
        col1: "Moderate — best as inner mailer or retail gift shipper",
        col2: "Good for domestic parcel courier networks",
        col3: "Maximum — built for 5–8 high pallet stacking & ocean freight"
      },
      {
        feature: "Best Applications",
        col1: "D2C subscription boxes, cosmetics kits, apparel, electronics",
        col2: "Standard Amazon/Flipkart shipping cartons, lightweight FMCG",
        col3: "Export master cartons, liquor/glass bottle dividers, pharma bulk"
      }
    ],
    sections: [
      {
        heading: "1. Why Edge Crush Test (ECT) Matters More Than Ply Count Alone",
        body: "Two 5-ply boxes can perform completely differently depending on paper GSM and Bursting Factor (BF). For international ocean freight—where pallets sit stacked in humid containers for 10 to 35 days—ADBPack recommends virgin or high-BF (22–28 BF) Kraft outer liners with moisture-resistant aqueous coating so boxes do not collapse at the bottom of a container stack."
      },
      {
        heading: "2. Adding Interlocking Partitions for Glass Bottles & Jars",
        body: "When shipping glass liquor bottles, cosmetic serums, or syrup vials, combine 5-ply master cartons with die-cut 3-ply corrugated 6-cell or 12-cell interlocking dividers to isolate every bottle from lateral shock."
      }
    ],
    relatedProductIds: ["corrugated-boxes", "promotional-tape-roll", "self-adhesive-labels"],
    faqs: [
      {
        q: "Are ADBPack corrugated boxes 100% recyclable for EU and US export standards?",
        a: "Yes. All our 3-ply, 4-ply, and 5-ply corrugated boxes are 100% recyclable and biodegradable, manufactured from sustainably sourced kraft and virgin liners."
      },
      {
        q: "What is the MOQ for custom printed E-flute mailer boxes?",
        a: "Our MOQ for custom printed corrugated and E-flute boxes starts at 2,000 sheets."
      }
    ]
  },
  {
    slug: "cold-seal-vs-hot-seal-blister-packaging",
    category: "Pharmaceutical & Retail",
    readTime: "4 min read",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    title: "Cold Seal vs. Hot Seal Blister Packaging: Choosing the Right Blister Card",
    seoTitle: "Cold Seal vs Hot Seal Blister Packaging Guide | ADBPack",
    seoDescription: "Compare pressure-sensitive cold seal blister cards vs. traditional heat-seal blister packs for pharmaceuticals, probiotics, confectionery, and retail hanging goods.",
    seoKeywords: "cold seal vs hot seal blister packaging, pharmaceutical cold seal blister cards India, heat seal coated blister backing card manufacturer",
    directAnswer: "Choose Cold Seal Blister Cards when packing heat-sensitive products (pharmaceuticals, probiotics, chocolates, biologics) or when you need faster, energy-saving pressure-only sealing. Choose Hot Seal Blister Cards for general retail hanging items (toothbrushes, hardware, electronics, stationery, cosmetics) where a PVC/PET thermoformed blister bonds to a varnish-coated backing card.",
    comparisonTitle: "Cold Seal vs. Hot Seal Blister Backing Cards",
    comparisonHeaders: ["Parameter", "Cold Seal Blister Cards", "Hot Seal Blister Cards"],
    comparisonRows: [
      {
        feature: "Sealing Mechanism",
        col1: "Pressure-only cohesive bond (zero heat required)",
        col2: "Heat + pressure activates blister varnish against PVC/PET/PETG"
      },
      {
        feature: "Board Coating Type",
        col1: "Cohesive pressure-sensitive cold-seal coating",
        col2: "Formulated heat-sealable blister varnish"
      },
      {
        feature: "Heat-Sensitive Product Safety",
        col1: "100% safe — zero thermal exposure to product",
        col2: "Not suitable for melting/heat-degrading actives"
      },
      {
        feature: "Line Speed & Energy",
        col1: "Faster dwell cycle, lower sealing energy consumption",
        col2: "Standard heat-press dwell time (1–3 seconds)"
      },
      {
        feature: "Typical Industries",
        col1: "Pharmaceuticals, probiotics, nutraceuticals, chocolates, delicate FMCG",
        col2: "Consumer electronics, razors, toothbrushes, hardware, stationery, toys"
      }
    ],
    sections: [
      {
        heading: "1. Ensuring Fiber-Tear Tamper Evidence",
        body: "Both cold-seal and hot-seal blister cards manufactured at ADBPack are engineered for a complete fiber-tearing bond—meaning any attempt to open the blister visibly tears the backing card paper fibers, deterring retail pilferage and counterfeiting."
      },
      {
        heading: "2. Board Selection & Hang-Hole Engineering",
        body: "We print blister cards on 300–450 GSM high-stiffness virgin SBS or coated Duplex board with custom euro-slot or round peg holes so retail displays hang cleanly without tearing under product weight."
      }
    ],
    relatedProductIds: ["cold-seal-blisters", "hot-seal-blisters", "mono-cartons"],
    faqs: [
      {
        q: "Do ADBPack hot seal blister cards work with both PVC and eco-friendly PET blisters?",
        a: "Yes. Let us know whether your thermoformed tray uses PVC, PET, or PETG so we apply the matched heat-seal blister coating formulation for maximum bond strength."
      }
    ]
  }
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "GSM (Grams per Square Meter)",
    shortCode: "GSM",
    definition: "Standard measurement of paper and paperboard weight/density. Mono cartons typically use 250–450 GSM board, while corrugated liners range from 120–250 GSM.",
    relatedProduct: { label: "Mono Cartons", path: "/product/mono-cartons" }
  },
  {
    term: "SBS (Solid Bleached Sulfate)",
    shortCode: "SBS",
    definition: "Premium virgin white paperboard made from 100% bleached chemical pulp. Bright white on both sides, odor-free, and preferred for pharmaceuticals, cosmetics, and export cartons.",
    relatedProduct: { label: "Mono Cartons", path: "/product/mono-cartons" }
  },
  {
    term: "FBB (Folding Box Board)",
    shortCode: "FBB",
    definition: "Multi-ply virgin paperboard with bright bleached outer layers and a stiff mechanical-pulp core, offering high rigidity per GSM for pharma and FMCG folding cartons."
  },
  {
    term: "Duplex Board (Grey Back / White Back)",
    definition: "Double-layered paperboard with a clay-coated printable white top surface and a recycled grey or off-white reverse side—widely used for economical retail cartons."
  },
  {
    term: "Straight Tuck End (STE)",
    shortCode: "STE",
    definition: "A folding carton style where both top and bottom tuck flaps fold from the back panel to the front, creating a clean, uninterrupted front display edge ideal for cosmetics and pharma."
  },
  {
    term: "Reverse Tuck End (RTE)",
    shortCode: "RTE",
    definition: "A folding carton where the top and bottom tuck flaps hinge from opposite panels, enabling tighter sheet nesting and lower paperboard waste during die-cutting."
  },
  {
    term: "Crash-Lock / Auto-Lock Bottom",
    definition: "A pre-glued interlocking carton base that snaps shut automatically when opened, engineered to hold heavy glass bottles (syrups, hair oils, 750ml spirits) without bottom blowout."
  },
  {
    term: "Greyboard (Kappa Board)",
    definition: "High-density rigid board (1.2mm to 3.0mm thick) used as the structural core of luxury rigid setup boxes before wrapping with printed art or textured paper.",
    relatedProduct: { label: "Rigid Boxes", path: "/product/rigid-boxes" }
  },
  {
    term: "Bursting Factor (BF)",
    shortCode: "BF",
    definition: "Measure of kraft paper resistance to rupture under pressure. Higher BF kraft paper (18–28 BF) produces stronger corrugated shipping cartons for heavy and export cargo.",
    relatedProduct: { label: "Corrugated Boxes", path: "/product/corrugated-boxes" }
  },
  {
    term: "Edge Crush Test (ECT)",
    shortCode: "ECT",
    definition: "Standard compression strength test measuring how much vertical stacking weight a corrugated box wall can bear before crushing—critical for palletized ocean and warehouse storage."
  },
  {
    term: "E-Flute Corrugated Board",
    shortCode: "E-Flute",
    definition: "Thin ~1.5mm micro-corrugated fluting (~90 flutes/foot) that provides crush resistance while remaining smooth enough for litho-laminated high-definition offset printing on D2C mailers."
  },
  {
    term: "Litho-Lamination",
    definition: "Process of bonding an offset-printed, laminated paper sheet onto single-face corrugated board (E-flute or B-flute) to combine magazine-grade graphics with corrugated strength."
  },
  {
    term: "Spot UV & Raised UV",
    definition: "Selective application of high-gloss ultraviolet-cured varnish onto specific logos or design elements over a matte-laminated surface to create tactile visual contrast."
  },
  {
    term: "Drip-Off UV Coating",
    definition: "Inline offset finishing technique combining matte textured varnish and high-gloss UV coating in one pass, creating a luxury sandy/metallic contrast effect popular on liquor and cosmetic cartons."
  },
  {
    term: "Hot Foil Stamping",
    definition: "Applying metallic gold, silver, rose-gold, or holographic foil onto paperboard using heat and an engraved metal die for luxury brand prominence."
  },
  {
    term: "Braille Embossing",
    definition: "Precision raised tactile dot embossing on pharmaceutical mono cartons complying with international medication accessibility regulations."
  },
  {
    term: "Die-Line (CAD Structural Drawing)",
    definition: "2D vector blueprint showing exact cut lines, crease/fold lines, bleed margins, and glue flaps used to prepare print artwork and manufacture the physical cutting die."
  },
  {
    term: "Rotogravure Printing",
    definition: "High-speed engraved-cylinder printing process supporting up to 9 colors with ultra-consistent photographic reproduction for flexible laminated pouches.",
    relatedProduct: { label: "Flexible Pouches", path: "/product/pouches" }
  },
  {
    term: "PET / AL / PE Barrier Laminate",
    definition: "Three-layer flexible pouch film combining printable polyester (PET), an impermeable aluminum foil oxygen/moisture barrier (AL), and food-safe heat-sealable polyethylene (PE)."
  },
  {
    term: "BOPP (Biaxially Oriented Polypropylene)",
    shortCode: "BOPP",
    definition: "Durable, waterproof, oil-resistant film used for cosmetic/beverage roll labels and tamper-evident custom printed carton sealing tapes.",
    relatedProduct: { label: "Self-Adhesive Labels", path: "/product/self-adhesive-labels" }
  },
  {
    term: "Cold Seal Cohesive Coating",
    definition: "Pressure-sensitive coating applied to blister cards that bonds only to itself without heat, protecting temperature-sensitive medicines and confectionery.",
    relatedProduct: { label: "Cold Seal Blisters", path: "/product/cold-seal-blisters" }
  },
  {
    term: "Aluminum Canister Box",
    definition: "Rigid cylindrical aluminum canister container (not paper or cardboard inside) engineered for airtight, lightproof product protection, paired with custom printed art or textured paper wrap strictly for external 360-degree branding.",
    relatedProduct: { label: "Canister Boxes", path: "/product/canister-boxes" }
  },
  {
    term: "CBM (Cubic Meter)",
    shortCode: "CBM",
    definition: "Standard ocean and air freight volume unit calculated as Length (m) × Width (m) × Height (m) × Cartons. A 20ft container holds ~28 CBM usable; a 40ft HQ holds ~68 CBM."
  },
  {
    term: "ISPM-15 Fumigated Pallets",
    shortCode: "ISPM-15",
    definition: "International phytosanitary standard requiring heat-treated and stamped wood pallets for export ocean and air cargo entering the USA, EU, UK, Australia, and GCC."
  },
  {
    term: "HS Code 4819.20",
    shortCode: "HS 4819.20",
    definition: "Harmonized System international customs classification code for folding cartons, boxes, and cases made of non-corrugated paper or paperboard (mono cartons)."
  }
];

export const getGuideBySlug = (slug: string): ResourceGuide | undefined =>
  resourceGuides.find((g) => g.slug === slug);
