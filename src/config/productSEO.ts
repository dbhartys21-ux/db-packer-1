/**
 * SEO & GEO metadata configuration for each product page.
 * Maps product IDs to keyword-optimized titles, descriptions, keywords, and structured FAQs.
 */
export const productSEO: Record<string, {
  title: string;
  description: string;
  keywords: string;
  faqs: { q: string; a: string }[];
}> = {
  "mono-cartons": {
    title: "Mono Carton Manufacturer & Exporter in India | ADBPack",
    description: "ISO 9001:2015 mono carton manufacturer in New Delhi. Custom SBS, Duplex & Kraft folding cartons (MOQ 2,000 sheets). Free 24h dieline review & quote.",
    keywords: "mono carton manufacturer India, mono carton exporter, custom printed mono cartons, pharmaceutical carton manufacturer India, cosmetic box manufacturer, FMCG carton packaging, folding carton supplier India, mono carton printing Delhi",
    faqs: [
      {
        q: "What paperboard grades does ADBPack use for custom mono cartons?",
        a: "ADBPack manufactures mono cartons using virgin SBS (Solid Bleached Sulfate / FBB) board for pharmaceuticals and cosmetics, coated Duplex board for cost-effective FMCG retail packaging, and natural Kraft board for eco-friendly brands, typically ranging from 250 GSM to 450 GSM."
      },
      {
        q: "What is the minimum order quantity (MOQ) for printed mono cartons?",
        a: "Our standard MOQ for custom printed mono cartons starts at 2,000 sheets, which yields several thousand cartons depending on your box flat size (ups per sheet). Pricing is customized based on dimensions, board GSM, and finishing."
      },
      {
        q: "Can ADBPack supply mono cartons for international export orders?",
        a: "Yes. ADBPack manufactures export-ready folding cartons at our Chandigarh, India plant for brands targeting the Middle East, Europe, North America, Africa, and South Asia. Cartons are shipped flat-packed, shrink-wrapped, and palletized up to your chosen Indian port or airport (EXW Chandigarh / FCA / FOB Indian Port), with export guidance inside India so your freight forwarder can continue onward international transit."
      }
    ]
  },
  "rigid-boxes": {
    title: "Luxury Rigid Box Manufacturer in New Delhi, India | ADBPack",
    description: "ISO 9001:2015 luxury rigid box manufacturer in New Delhi, India. Magnetic, drawer, perfume, liquor & corporate gift boxes with EVA/velvet inserts. MOQ 1,000.",
    keywords: "luxury rigid box manufacturer New Delhi, rigid box manufacturer Delhi NCR, rigid box manufacturer India, luxury rigid boxes exporter, magnetic closure box supplier Delhi, custom gift box manufacturer India, perfume box manufacturer, liquor presentation box, corporate gifting boxes Delhi, luxury packaging India",
    faqs: [
      {
        q: "What types of luxury rigid boxes does ADBPack manufacture?",
        a: "ADBPack produces magnetic flap closure boxes, collapsible rigid boxes, two-piece lift-off lid (telescope) boxes, shoulder-neck boxes, and slide drawer boxes using 1.5mm to 3mm Kappa greyboard wrapped in specialty art, linen, or textured papers."
      },
      {
        q: "Does ADBPack supply custom luxury rigid boxes across New Delhi NCR and worldwide?",
        a: "Yes. From our 50,000 sq.ft ISO 9001:2015 manufacturing plant in Chandigarh (with sales support in New Delhi), we supply direct factory rigid gift and cosmetic boxes across Delhi NCR (Okhla, Noida, Gurugram, Faridabad, Ghaziabad), Chandigarh Tricity, pan-India, and deliver export-packed collapsible or assembled rigid boxes up to Indian ports/airports (EXW / FCA / FOB India) for international buyers."
      },
      {
        q: "Do you provide custom inserts inside rigid boxes?",
        a: "Yes. We engineer die-cut EVA foam, velvet-flocked trays, satin linings, molded pulp, and paperboard inserts tailored to hold glass bottles, cosmetics, electronics, or gift sets securely during international transit."
      },
      {
        q: "What is the MOQ and lead time for custom rigid boxes?",
        a: "Our MOQ for custom rigid boxes is 1,000 units. Production typically takes 10 to 15 business days after structural sample and artwork approval."
      }
    ]
  },
  "corrugated-boxes": {
    title: "E-Flute Corrugated Box & Mailer Manufacturer India | ADBPack",
    description: "Custom printed E-flute corrugated boxes, D2C mailer boxes & 3-ply/5-ply export shipping cartons. High ECT/BF, 100% recyclable (MOQ 2,000 sheets). Free 24h quote.",
    keywords: "e flute corrugated box, e flute mailer box, e flute boxes India, corrugated box manufacturer India, 3 ply 5 ply corrugated cartons, e-commerce packaging manufacturer India, export master cartons, custom shipping boxes Delhi",
    faqs: [
      {
        q: "Should I choose 3-ply, 5-ply, or E-flute corrugated boxes?",
        a: "Choose E-flute 3-ply boxes for D2C mailer boxes and retail display packaging where crisp offset print quality matters. Choose B-flute or C-flute 3-ply for standard shipping up to 10 kg, and 5-ply double-wall corrugated boxes for heavy industrial goods or international export master cartons."
      },
      {
        q: "Can you print inside and outside of corrugated mailer boxes?",
        a: "Yes. ADBPack offers full-color offset litho-laminated and flexographic printing on both the exterior and interior of corrugated boxes, along with matte, gloss, or aqueous protective coatings."
      },
      {
        q: "Are ADBPack corrugated boxes recyclable and export-compliant?",
        a: "All our corrugated boxes are 100% recyclable and manufactured under ISO 9001:2015 quality controls with high bursting factor (BF) and edge crush test (ECT) strength suitable for domestic and international sea/air freight."
      }
    ]
  },
  "pouches": {
    title: "Custom Printed Pouches & Prototype Supplier India | ADBPack",
    description: "Custom stand-up zipper, flat & spout pouches in PET/AL/PE & BOPP laminates (up to 9-color rotogravure). Pre-production pouch prototypes & samples. MOQ 5,000.",
    keywords: "custom flexible pouch prototype suppliers, pre-fabricated pouches, stand up pouch manufacturer India, custom printed pouches exporter, flexible packaging manufacturer India, food grade laminated pouches, coffee tea protein pouch supplier",
    faqs: [
      {
        q: "Can ADBPack supply custom flexible pouch prototypes and physical samples before bulk production?",
        a: "Yes. We provide pre-production pouch prototypes, digital mockups, and material laminate swatches (PET/PE, MET-PET, Aluminum Foil) so you can verify fill volume, zipper strength, and barrier performance before committing to a bulk run."
      },
      {
        q: "What laminate structures are used for food and supplement pouches?",
        a: "ADBPack manufactures multi-layer barrier pouches using PET/PE, BOPP/PE, PET/AL/PE (aluminum foil), and metallized PET structures that protect food, coffee, tea, spices, and nutraceutical powders from moisture, oxygen, and UV light."
      },
      {
        q: "What pouch styles and closures are available?",
        a: "We produce stand-up pouches (doypacks), flat 3-side seal pouches, center-seal gusseted bags, and spout pouches for liquids, with options for press-to-close zippers, tear notches, euro hang holes, degassing valves, and clear windows."
      },
      {
        q: "What is the MOQ for custom printed flexible pouches?",
        a: "The minimum order quantity starts at 5,000 pouches per SKU with up to 9-color high-definition rotogravure printing in matte, gloss, or holographic finishes."
      }
    ]
  },
  "cold-seal-blisters": {
    title: "Cold Seal Blister Packaging Manufacturer India — Heat-Free Pharma & FMCG Cards | ADBPack",
    description: "Pressure-sensitive cold seal blister card manufacturer in India. Heat-free sealing for pharmaceuticals, nutraceuticals, confectionery & FMCG. Tamper-evident SBS & Duplex blister cards. MOQ 3,000 sheets.",
    keywords: "cold seal blister manufacturer India, cold seal blister cards, pharmaceutical blister packaging supplier, heat-free blister packaging, cohesive coated blister cards, tamper evident blister cards India",
    faqs: [
      {
        q: "How does cold seal blister packaging work?",
        a: "Cold seal blister cards use a specialized cohesive coating that bonds only to itself under pressure, requiring zero heat during sealing. This protects heat-sensitive pharmaceuticals, probiotics, chocolates, and biologics from thermal degradation."
      },
      {
        q: "What is the MOQ and board specification for cold seal blister cards?",
        a: "Our MOQ is 3,000 to 5,000 sheets printed on high-stiffness SBS or Duplex board, available with security features like holographic lamination, foil stamping, and tamper-evident perforations."
      }
    ]
  },
  "hot-seal-blisters": {
    title: "Hot Seal Blister Packaging Manufacturer India — Retail Blister Cards | ADBPack",
    description: "Custom heat-seal blister card manufacturer in India. Coated SBS & Duplex backing cards engineered for strong bond with PVC/PET thermoformed blisters. Ideal for electronics, hardware, toys, stationery & personal care.",
    keywords: "hot seal blister packaging India, blister backing card manufacturer, heat seal coated blister cards, retail hanging blister packaging, PVC PET blister card supplier India",
    faqs: [
      {
        q: "What products are best suited for hot seal blister packaging?",
        a: "Hot seal blister cards are ideal for retail hanging items such as toothbrushes, razors, batteries, electronics accessories, hardware tools, stationery, automotive parts, and cosmetics that require crystal-clear visibility and theft deterrence."
      },
      {
        q: "Do your blister backing cards bond with both PVC and PET blisters?",
        a: "Yes. We apply formulated heat-sealable blister varnish compatible with PVC, PET, and PETG thermoformed blisters to ensure a fiber-tearing tamper-evident seal."
      }
    ]
  },
  "self-adhesive-labels": {
    title: "Self Adhesive Label Manufacturer & Exporter India — Roll & Sheet Product Labels | ADBPack",
    description: "Custom self-adhesive label manufacturer in New Delhi, India. Waterproof BOPP, PET, PE & Chromo paper roll labels for automated bottling lines in pharma, cosmetics, food, beverage & logistics. MOQ 5,000 labels.",
    keywords: "self adhesive label manufacturer India, custom roll labels exporter, BOPP waterproof labels India, cosmetic bottle labels, pharmaceutical vial label printer, product sticker manufacturer Delhi",
    faqs: [
      {
        q: "Are ADBPack roll labels compatible with automatic labeling machines?",
        a: "Yes. We supply die-cut self-adhesive labels on standardized core rolls (76mm / 3-inch or custom cores) with specified unwind directions and gap spacing for high-speed automatic bottle, jar, vial, and pouch applicators."
      },
      {
        q: "Which label material is waterproof and oil-resistant?",
        a: "White, clear, and metallized BOPP (polypropylene), PE, and PET film labels with gloss/matte lamination or UV varnish are waterproof, oil-resistant, and smudge-proof—ideal for cosmetics, hair oils, beverages, and chilled products."
      },
      {
        q: "What adhesive types do you offer?",
        a: "We offer permanent acrylic, high-tack rubber hot-melt (for curved or low-surface-energy containers), deep-freeze adhesives, and clean-peel removable adhesives."
      }
    ]
  },
  "canister-boxes": {
    title: "Aluminum Canister Box Packaging Manufacturer India | ADBPack",
    description: "Custom rigid aluminum canister boxes (not paper/cardboard inside) with 360° printed exterior branding wraps for tea, coffee, spices, cosmetics & liquor. MOQ 2,000.",
    keywords: "aluminum canister box, aluminum canister box packaging, metal canister manufacturer India, custom branded aluminum canisters, tea coffee aluminum canister packaging, cosmetic aluminum canister supplier, cylindrical gift canister India",
    faqs: [
      {
        q: "Are ADBPack canister boxes made of aluminum or paper/cardboard?",
        a: "We deal exclusively in rigid aluminum canister boxes—never paper or cardboard tubes—for the inner container holding your product. Art paper or textured wraps are used strictly on the exterior for custom 360-degree design and branding."
      },
      {
        q: "What diameters, heights, and branding finishes are available?",
        a: "We manufacture rigid aluminum canisters in custom diameters from 50mm to 150mm and custom heights to match your fill weight or bottle dimensions, paired with custom printed exterior paper wraps featuring foil stamping, embossing, and velvet lamination. MOQ starts at 2,000 canisters."
      }
    ]
  },
  "promotional-tape-roll": {
    title: "Custom Printed BOPP Packaging Tape Manufacturer India — Branded Logo Tape | ADBPack",
    description: "Custom logo printed BOPP packaging tape manufacturer in India. Tamper-evident 48mm & 72mm branded carton sealing rolls in up to 3 colors with strong acrylic or hot-melt adhesive. MOQ 500 rolls.",
    keywords: "custom printed packaging tape India, branded logo BOPP tape manufacturer, tamper evident carton sealing tape, promotional adhesive tape exporter, printed parcel tape supplier Delhi",
    faqs: [
      {
        q: "What is the minimum order quantity for custom logo printed tape?",
        a: "Our MOQ for custom printed BOPP packaging tape is 500 rolls, available in 48mm (2-inch) and 72mm (3-inch) widths and 65m or custom roll lengths with up to 3-color brand printing."
      },
      {
        q: "Does branded tape help prevent pilferage during shipping?",
        a: "Yes. Custom printed BOPP tape acts as a tamper-evident seal because cannot be replaced with generic clear or brown tape if opened in transit, protecting e-commerce and export shipments."
      }
    ]
  }
};
