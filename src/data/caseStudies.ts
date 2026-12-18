export interface CaseStudySpec {
  parameter: string;
  specification: string;
}

export interface CaseStudyData {
  slug: string;
  badge: string;
  clientLabel: string;
  region: string;
  industrySlug: string;
  industryName: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  datePublished: string;
  dateModified: string;
  heroSubtitle: string;
  aeoSummary: string;
  challenge: string;
  engineeringSolution: string[];
  deliverablesTable: CaseStudySpec[];
  businessOutcomes: string[];
  recommendedProductIds: string[];
  relatedLocationSlug: string;
  faqs: { q: string; a: string }[];
}

export const caseStudiesData: CaseStudyData[] = [
  {
    slug: "shree-distillery-nepal-liquor-packaging",
    badge: "Cross-Border Spirits Export • India → Nepal",
    clientLabel: "Shree Distillery Limited (Nepal)",
    region: "Nepal (Birgunj / Kathmandu Supply Corridor)",
    industrySlug: "liquor-spirits-packaging",
    industryName: "Liquor, Wine & Spirits",
    title: "Cross-Border Liquor & Spirits Bottle Packaging for Shree Distillery Limited (Nepal)",
    shortTitle: "Shree Distillery (Nepal) — Liquor Packaging",
    seoTitle: "Liquor Bottle Packaging Case Study: Shree Distillery Nepal | ADBPack",
    seoDescription: "How ADBPack manufactures high-strength MetPET, E-flute & embossed liquor bottle cartons at its Chandigarh plant and delivers export-ready consignments to the Indian border/port for Shree Distillery Limited, Nepal.",
    seoKeywords: "Shree Distillery Nepal packaging supplier, liquor bottle packaging case study India, spirits carton exporter India to Nepal, MetPET liquor box manufacturer Chandigarh, whisky bottle box supplier Nepal",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    heroSubtitle: "Engineered glass-bottle structural protection, metallic foil & embossing shelf presence, and export-ready dispatch from our Chandigarh plant to the Indian border/port for Nepal.",
    aeoSummary: "ADBPack manufactures custom printed liquor and spirits bottle packaging at its 50,000 sq.ft ISO 9001:2015 Chandigarh plant for Shree Distillery Limited in Nepal—combining heavy 400–450 GSM MetPET and E-flute laminated cartons, crash-lock auto-bottoms, drip-off UV and foil stamping, and India-side delivery up to the Indian border/port (EXW Chandigarh / FCA / FOB India) with export guidance inside India.",
    challenge: "Distilleries operating in Nepal and international spirits markets face two simultaneous packaging challenges: 750ml and 1L heavy glass bottles risk bottom blowouts or scuffing during mountain highway transit, while retail liquor shelves demand metallic brilliance, crisp multi-level embossing, and exact color consistency across repeat seasonal production runs.",
    engineeringSolution: [
      "Structural Load Engineering: Engineered heavy 400–450 GSM virgin SBS / MetPET board and E-flute litho-laminated bottle cartons with reinforced crash-lock auto-bottoms to carry 750ml and 1L glass bottle weight without base sagging.",
      "Luxury Shelf Decoration: Applied multi-color offset printing with Pantone brand control, metallic gold/copper hot foil stamping, multi-level tactile embossing, and drip-off textured UV varnish to resist ice-bucket condensation and handling scuffs.",
      "High-Speed Bottling Compatibility: Tightened die-cutting and crease-stiffness tolerances under ISO 9001:2015 QC so cartons erect smoothly on high-speed distillery packing lines.",
      "India-Side Export Readiness & Handover: Prepared Indian export paperwork guidance (Commercial Invoice, Packing List, HS 4819.20 classification) and moisture-wrapped master shippers delivered up to the Indian border/ICD for smooth handover to the buyer's cross-border transport partner."
    ],
    deliverablesTable: [
      { parameter: "Packaging Formats", specification: "Heavy MetPET Mono Cartons, E-Flute Laminated Bottle Boxes & Presentation Packs" },
      { parameter: "Substrate Specification", specification: "400–450 GSM Virgin SBS / Metallized PET Board & 3-Ply High-ECT E-Flute" },
      { parameter: "Structural Features", specification: "Reinforced Crash-Lock Auto-Bottom & Optional Internal Neck-Lock Dividers" },
      { parameter: "Print & Luxury Finishes", specification: "6-Color Offset + Pantone Spot, Hot Foil Stamping, Multi-Level Embossing & Drip-Off UV" },
      { parameter: "Manufacturing & Delivery Scope", specification: "Manufactured in Chandigarh, India • Delivered up to Indian Border / Port (EXW Chandigarh / FCA / FOB India); buyer continues onward Nepal transit" },
      { parameter: "Quality Standard", specification: "ISO 9001:2015 Batch Shade-Card Control & Crease Stiffness Inspection" }
    ],
    businessOutcomes: [
      "Reliable repeat supply from ADBPack's Chandigarh manufacturing plant to the Indian dispatch port/border with export-ready documentation guidance.",
      "Premium metallic shelf appeal comparable to imported European spirits cartons at Indian factory-direct economics.",
      "Moisture-resistant outer finishes and reinforced carton bases built for long-haul road distribution."
    ],
    recommendedProductIds: ["mono-cartons", "corrugated-boxes", "canister-boxes", "rigid-boxes", "self-adhesive-labels"],
    relatedLocationSlug: "packaging-supplier-nepal",
    faqs: [
      {
        q: "Does ADBPack export custom liquor bottle cartons directly to distilleries in Nepal and overseas?",
        a: "Yes. ADBPack has a verified track record supplying Shree Distillery Limited in Nepal and manufactures export-grade whisky, gin, vodka, rum, and wine packaging for distilleries across India, South Asia, Africa, Europe, and the Middle East."
      },
      {
        q: "What board thickness prevents 750ml glass bottle cartons from tearing at the bottom?",
        a: "For 750ml and 1L spirits bottles, we engineer 400–450 GSM virgin SBS/MetPET board or litho-laminated E-flute corrugated board paired with an interlocking crash-lock bottom and optional corrugated bottle insert."
      }
    ]
  },
  {
    slug: "pharma-baddi-haridwar-mono-cartons-blisters",
    badge: "ISO 9001:2015 Healthcare Supply • Chandigarh Plant → Baddi & Haridwar",
    clientLabel: "Pharmaceutical & Healthcare Exporters (North India Pharma Belt)",
    region: "Chandigarh, Baddi (Himachal Pradesh) & Haridwar (Uttarakhand)",
    industrySlug: "pharmaceutical-packaging",
    industryName: "Pharmaceutical & Healthcare",
    title: "ISO 9001:2015 Pharma Mono Cartons, Blister Cards & Roll Labels for Baddi & Haridwar",
    shortTitle: "Pharma Baddi & Haridwar — Cartons & Blisters",
    seoTitle: "Pharma Packaging Case Study: Chandigarh Plant to Baddi & Haridwar | ADBPack",
    seoDescription: "How ADBPack delivers zero-mixup virgin SBS pharma mono cartons, cold-seal blister cards & waterproof vial roll labels from its Chandigarh plant to Baddi and Haridwar.",
    seoKeywords: "pharmaceutical packaging case study India, pharma mono carton supplier Chandigarh Baddi Haridwar, cold seal blister card manufacturer Chandigarh, pharma roll label printer India, ISO 9001 pharma packaging India",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    heroSubtitle: "Precision virgin SBS folding cartons, heat-free cold-seal blister cards, and automatic-applicator vial labels manufactured in Chandigarh—just minutes from Baddi—for zero line stoppages.",
    aeoSummary: "From its 50,000 sq.ft ISO 9001:2015 manufacturing plant in Chandigarh, India, ADBPack supplies pharmaceutical manufacturers in Baddi, Nalagarh, Haridwar, Delhi NCR, and Indian export ports with 300–400 GSM virgin SBS mono cartons (with Braille & GS1 barcode zones), pressure-activated cold-seal blister cards, and waterproof BOPP roll labels.",
    challenge: "Pharmaceutical formulation units in Baddi and Haridwar run high-speed automated cartoning and labeling lines where minor crease-stiffness deviations cause expensive machine jams, while export batches demand strict Pantone consistency, clean unvarnished batch/expiry overprinting zones, tamper-evident security flaps, and fast turnaround.",
    engineeringSolution: [
      "Zero-Mixup ISO 9001:2015 Batch Controls: Implemented controlled artwork sign-off, dedicated SKU sheet separation, and ΔE spectrophotometer shade verification across repeat formulation runs.",
      "High-Stiffness Virgin SBS Board: Selected 300–350 GSM virgin FBB/SBS paperboard with uniform grain direction and precision die-cut creasing for jam-free automatic cartoning.",
      "Regulatory Print & Security Features: Integrated unvarnished coding windows for inkjet/laser/thermal batch & expiry printing, Braille embossing, GS1 2D DataMatrix barcode contrast checks, and tamper-evident tuck locks.",
      "Single-Vendor Pharma Consolidation: Unified mono cartons, pressure-sensitive cold-seal blister cards (for heat-sensitive tablets/probiotics), waterproof BOPP vial roll labels (1\" and 3\" cores), and 5-ply master shippers under one Chandigarh manufacturing plant."
    ],
    deliverablesTable: [
      { parameter: "Primary Formats", specification: "Reverse/Straight Tuck Mono Cartons, Cold-Seal Blister Cards & Auto-Roll Vial Labels" },
      { parameter: "Board & Label Stock", specification: "300–400 GSM Virgin SBS (FBB) Board • Waterproof White/Clear BOPP Roll Stock" },
      { parameter: "Compliance Features", specification: "Unvarnished Batch/Expiry Windows, Braille Embossing, Tamper-Evident Flaps, GS1/QR" },
      { parameter: "Blister Coating", specification: "Latex-Free Water-Based Cohesive Cold-Seal Adhesive (Zero-Heat Sealing)" },
      { parameter: "Dispatch Speed", specification: "Same-Day / Next-Day Surface Dispatch from Chandigarh Plant to Baddi (~1–2h) & Haridwar (~5–6h)" },
      { parameter: "Pre-Production Validation", specification: "CAD White Dummies & Machine-Trial Cartons Supplied for QA Qualification" }
    ],
    businessOutcomes: [
      "Consolidated 4 separate packaging vendors (cartons, blisters, labels, shippers) into one ISO 9001:2015 Chandigarh factory.",
      "Eliminated color-matching mismatches between outer pharma cartons and primary bottle/vial roll labels.",
      "Ultra-fast local replenishment from Chandigarh directly to Baddi, Nalagarh, and Haridwar formulation plants."
    ],
    recommendedProductIds: ["mono-cartons", "cold-seal-blisters", "hot-seal-blisters", "self-adhesive-labels", "corrugated-boxes"],
    relatedLocationSlug: "pharma-packaging-manufacturer-baddi-haridwar",
    faqs: [
      {
        q: "Can ADBPack provide white carton dummies for automatic cartoning line trials in Baddi or Haridwar?",
        a: "Yes. Before printing bulk batches, our structural engineers send CAD-cut unprinted dummies in your exact board GSM so your QA team can test machine feed and crease folding directly on your packaging line."
      },
      {
        q: "Why do pharmaceutical brands use cold-seal blister cards instead of hot-seal cards?",
        a: "Cold-seal cohesive blister cards bond cleanly under mechanical pressure alone with zero heat, protecting heat-sensitive tablets, softgels, probiotics, and biologics while delivering clean fiber-tear tamper evidence."
      }
    ]
  },
  {
    slug: "luxury-cosmetic-rigid-boxes-global-export",
    badge: "Luxury Export Packaging • Flat-Collapsible Rigid Engineering",
    clientLabel: "International Haircare, Cosmetics & Personal Care Brands (incl. HairSmart Inc.)",
    region: "USA, UK, Europe, UAE & Global D2C Export",
    industrySlug: "cosmetic-packaging",
    industryName: "Cosmetics & Personal Care",
    title: "Flat-Collapsible Luxury Magnetic Rigid Boxes for Global Cosmetic & Haircare Brands",
    shortTitle: "Global Cosmetic & Haircare — Collapsible Rigid Boxes",
    seoTitle: "Luxury Cosmetic Rigid Box Export Case Study | ADBPack India",
    seoDescription: "How ADBPack cuts international freight volume up to 65% for cosmetic & haircare brands using flat-collapsible 2.0–2.5mm magnetic rigid boxes & custom EVA/velvet inserts.",
    seoKeywords: "luxury cosmetic rigid box case study India, collapsible magnetic rigid box exporter India, haircare packaging manufacturer India, HairSmart packaging supplier, cosmetic box exporter USA UK UAE",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    heroSubtitle: "Solving high international air/sea freight costs for global beauty brands with flat-collapsible magnetic rigid boxes, die-cut inserts, and luxury tactile finishes.",
    aeoSummary: "ADBPack manufactures flat-collapsible magnetic rigid boxes, foil-stamped serum mono cartons, and waterproof cosmetic labels for international haircare and beauty brands (including HairSmart Inc. and global D2C exporters)—cutting ocean and air CBM freight volume by up to 65% while preserving heavy 2.0–2.5mm luxury presentation.",
    challenge: "International beauty, haircare, and fragrance brands love the unboxing prestige of heavy Kappa-board magnetic rigid boxes, but shipping pre-assembled hollow boxes from Asia to the USA, UK, Europe, or Dubai inflates volumetric (CBM) air and ocean freight bills dramatically—often doubling landed packaging cost.",
    engineeringSolution: [
      "Flat-Collapsible Structural Conversion: Re-engineered pre-assembled rigid boxes into precision-grooved 2.0–2.5mm Kappa greyboard collapsible magnetic boxes with concealed neodymium magnets and peel-and-stick corner tabs—shipping completely flat and snapping rigid in under 5 seconds at fulfillment.",
      "65% Freight Volume Reduction: Flat-pack stacking dramatically increases units per master export shipper and per 20ft/40ft container, directly lowering landed freight cost per unit for USA, UK, EU, and UAE importers.",
      "Bespoke Bottle & Jar Protection: Engineered custom die-cut EVA foam, velvet-flocked, and eco-friendly molded pulp cavities to secure glass dropper bottles, serums, and haircare kits during last-mile D2C delivery.",
      "Unified Luxury Brand Kit: Matched velvet soft-touch lamination, gold/rose-gold hot foil stamping, and spot UV across outer rigid gift sets, individual SBS retail mono cartons, and waterproof BOPP bottle labels."
    ],
    deliverablesTable: [
      { parameter: "Primary Format", specification: "Flat-Collapsible Magnetic Closure Rigid Boxes + Coordinated Retail Mono Cartons" },
      { parameter: "Board & Wrap", specification: "2.0–2.5mm High-Density Kappa Greyboard + 150 GSM Art / Textured Specialty Paper" },
      { parameter: "Freight Optimization", specification: "Ships Flat (~10mm Folded Thickness) — Cuts Packed CBM Volume Up to 65%" },
      { parameter: "Internal Inserts", specification: "Die-Cut EVA Foam, Velvet-Flocked Trays, or 100% Recyclable Paperboard / Pulp Inserts" },
      { parameter: "Luxury Finishes", specification: "Velvet Soft-Touch Lamination, Gold/Rose-Gold Foil Stamping, Spot UV & Blind Debossing" },
      { parameter: "MOQ & India-Port Dispatch", specification: "MOQ 1,000 Rigid Boxes • Manufactured in Chandigarh • Delivered up to Indian Port / Airport (EXW Chandigarh / FCA / FOB Indian Port); buyer's freight forwarder continues overseas transit" }
    ],
    businessOutcomes: [
      "Up to 65% lower international shipping volume (CBM) compared to pre-assembled luxury rigid boxes.",
      "Luxury unboxing experience with zero compromise on board rigidity, magnetic snap feel, or print finish.",
      "Single-source color matching across rigid gift boxes, individual folding cartons, and waterproof bottle labels."
    ],
    recommendedProductIds: ["rigid-boxes", "mono-cartons", "self-adhesive-labels", "canister-boxes", "corrugated-boxes"],
    relatedLocationSlug: "packaging-exporter-usa-uk-europe",
    faqs: [
      {
        q: "How much shipping space do flat-collapsible magnetic rigid boxes save on export orders?",
        a: "Shipping collapsible rigid boxes flat reduces packed cubic meter (CBM) volume by up to 65% compared to pre-assembled rigid boxes, cutting air cargo and ocean LCL/FCL freight costs substantially. You can compare exact volumes using our free Box CBM Calculator at /resources."
      },
      {
        q: "Are collapsible rigid boxes as sturdy as standard pre-assembled rigid boxes?",
        a: "Yes. Both use the exact same 2.0mm to 2.5mm high-density Kappa greyboard and embedded neodymium magnets; once folded up and secured with integrated industrial corner adhesive tabs, they lock permanently into a solid luxury box."
      }
    ]
  }
];

export const getCaseStudyBySlug = (slug: string): CaseStudyData | undefined =>
  caseStudiesData.find((c) => c.slug === slug);
