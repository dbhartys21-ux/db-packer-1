import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, BookOpen, ArrowRight, Globe } from 'lucide-react';
import { resourceGuides, glossaryTerms } from '../data/resources';
import { locationsData } from '../data/locations';
import { SITE_CONFIG, SITE_URL } from '../config/site';
import { organizationSchema, breadcrumbSchema } from '../config/schema';
import SEOHead from '../components/SEOHead';
import './Industries.css';
import './Resources.css';

type PackFormat = 'mono-carton' | 'rigid-assembled' | 'rigid-collapsible' | 'corrugated-mailer' | 'pouch';

const Resources = () => {
  const [packFormat, setPackFormat] = useState<PackFormat>('mono-carton');
  const [unit, setUnit] = useState<'mm' | 'in'>('mm');
  const [length, setLength] = useState<string>('120');
  const [width, setWidth] = useState<string>('80');
  const [height, setHeight] = useState<string>('180');
  const [quantity, setQuantity] = useState<string>('10000');
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');

  const calc = useMemo(() => {
    const mult = unit === 'in' ? 25.4 : 1;
    const L = Math.max(10, (parseFloat(length) || 0) * mult);
    const W = Math.max(10, (parseFloat(width) || 0) * mult);
    const H = Math.max(10, (parseFloat(height) || 0) * mult);
    const qty = Math.max(100, parseInt(quantity, 10) || 1000);

    // Estimate packed unit volume in cubic meters based on shipping format
    let unitPackedCbm = 0;
    let productLabel = 'Mono Cartons';
    let recommendedSpec = '300–350 GSM Virgin SBS (FBB) or Coated Duplex Board';

    if (packFormat === 'mono-carton') {
      // Flat-folded carton footprint: (L+W) x (H+W*0.7) x ~1.1mm folded thickness
      const flatL = L + W;
      const flatW = H + W * 0.7;
      unitPackedCbm = (flatL * flatW * 1.1) / 1e9;
      productLabel = 'Mono Cartons';
      recommendedSpec = '300–350 GSM Virgin SBS (FBB) / Duplex Board (Ships 100% Flat)';
    } else if (packFormat === 'rigid-assembled') {
      // Pre-assembled rigid box occupies outer volume + 12% carton allowance
      unitPackedCbm = ((L + 8) * (W + 8) * (H + 8) * 1.12) / 1e9;
      productLabel = 'Rigid Luxury Boxes';
      recommendedSpec = '2.0mm–2.5mm Greyboard + 150 GSM Art/Textured Wrap';
    } else if (packFormat === 'rigid-collapsible') {
      // Flat collapsible magnetic box ~10mm folded thickness
      const flatL = L + H * 1.1;
      const flatW = W + H * 1.1;
      unitPackedCbm = (flatL * flatW * 10) / 1e9;
      productLabel = 'Rigid Luxury Boxes';
      recommendedSpec = '2.0mm Collapsible Magnetic Greyboard (Cuts freight CBM up to 65%)';
    } else if (packFormat === 'corrugated-mailer') {
      // Flat E-flute mailer ~3.2mm folded
      const flatL = L + 2 * H;
      const flatW = W + 2 * H;
      unitPackedCbm = (flatL * flatW * 3.2) / 1e9;
      productLabel = 'Corrugated Shippers';
      recommendedSpec = '3-Ply E-Flute Litho-Laminated or 5-Ply High-ECT Master Carton';
    } else {
      // Flexible pouches flat-packed ~0.45mm thickness
      unitPackedCbm = (L * H * 0.45) / 1e9;
      productLabel = 'Flexible Pouches';
      recommendedSpec = '3-Layer PET/AL/PE or MET-PET Barrier Laminate (Up to 9-Color Rotogravure)';
    }

    // Add 15% master export carton & pallet allowance
    const totalCbm = +(unitPackedCbm * qty * 1.15).toFixed(2);
    // Standard 5-ply export master shipper ~0.075 CBM (e.g. 50x40x37.5 cm)
    const masterCartons = Math.max(1, Math.ceil(totalCbm / 0.075));
    const pct20ft = Math.min(999, Math.round((totalCbm / 28) * 100));
    const pct40hq = Math.min(999, Math.round((totalCbm / 68) * 100));

    let freightSuggestion = 'Air Express (DHL/FedEx) or Air Cargo — fast 3–6 day global delivery';
    if (totalCbm > 1.5 && totalCbm <= 15) {
      freightSuggestion = 'LCL Consolidated Sea Freight (Palletized on ISPM-15 Pallets)';
    } else if (totalCbm > 15 && totalCbm <= 28) {
      freightSuggestion = `1 × 20ft FCL Ocean Container (~${pct20ft}% utilized)`;
    } else if (totalCbm > 28) {
      freightSuggestion = `40ft High-Cube (HQ) FCL Ocean Container (~${pct40hq}% of one 40ft HQ)`;
    }

    return {
      totalCbm,
      masterCartons,
      pct20ft,
      pct40hq,
      freightSuggestion,
      productLabel,
      recommendedSpec
    };
  }, [packFormat, unit, length, width, height, quantity]);

  const filteredGlossary = glossaryTerms.filter(
    (g) =>
      g.term.toLowerCase().includes(glossaryQuery.toLowerCase()) ||
      g.definition.toLowerCase().includes(glossaryQuery.toLowerCase())
  );

  const calcSummaryText = `Hi ADBPack, I used your Box CBM Calculator on adbpack.com:\n• Format: ${calc.productLabel} (${packFormat})\n• Box Size: ${length} × ${width} × ${height} ${unit}\n• Quantity: ${quantity} units\n• Est. Volume: ${calc.totalCbm} CBM (~${calc.masterCartons} master cartons)\nPlease send a factory quotation and dieline review.`;

  const glossarySchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "name": "ADBPack B2B Custom Packaging & Export Technical Glossary",
    "url": `${SITE_URL}/resources#glossary`,
    "hasDefinedTerm": glossaryTerms.map((t) => ({
      "@type": "DefinedTerm",
      "name": t.term,
      "description": t.definition
    }))
  };

  return (
    <div className="resources-page-container">
      <SEOHead
        title="Packaging CBM Calculator, Buyer Guides & Glossary | ADBPack"
        description="Free B2B packaging CBM & 20ft/40ft container load calculator, SBS vs Duplex vs Kraft guides, corrugated strength matrices & 25-term packaging glossary."
        canonicalPath="/resources"
        keywords="box CBM container calculator, packaging buyer guides India, SBS vs duplex board guide, mono carton vs rigid box, 3 ply vs 5 ply corrugated guide, packaging technical glossary"
        schema={[
          organizationSchema(),
          glossarySchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Packaging Resources & CBM Calculator", path: "/resources" }
          ])
        ]}
      />

      <section className="industry-hero">
        <div className="container">
          <div className="industry-hero-badge">
            <BookOpen size={16} /> Free B2B Packaging Engineering Tools, Comparison Guides &amp; Glossary
          </div>
          <h1>Packaging Resources, CBM Calculator &amp; Technical Guides</h1>
          <p className="industry-hero-sub">
            Estimate ocean/air freight CBM for your custom box order, compare paperboard &amp; corrugated specifications side-by-side, and reference industry-standard export packaging terminology.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Interactive Box CBM & Container Load Calculator */}
          <div id="cbm-calculator">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <Calculator size={26} color="var(--primary-color)" />
              <h2 style={{ margin: 0 }}>Interactive Packaging CBM &amp; Container Load Calculator</h2>
            </div>
            <p style={{ color: 'var(--text-light)', maxWidth: '780px' }}>
              Planning a domestic bulk dispatch or international export from India? Enter your unit dimensions and order volume to estimate packed master cartons, total CBM, and 20ft/40ft container utilization.
            </p>

            <div className="cbm-calculator-card">
              <div className="cbm-grid">
                <div>
                  <div className="cbm-inputs-grid">
                    <div className="cbm-field" style={{ gridColumn: '1 / -1' }}>
                      <label htmlFor="cbm-format">Packaging Type</label>
                      <select
                        id="cbm-format"
                        className="form-control"
                        value={packFormat}
                        onChange={(e) => setPackFormat(e.target.value as PackFormat)}
                      >
                        <option value="mono-carton">Mono Cartons (Flat-Packed Folding Cartons)</option>
                        <option value="rigid-assembled">Luxury Rigid Boxes (Pre-Assembled)</option>
                        <option value="rigid-collapsible">Collapsible Magnetic Rigid Boxes (Flat-Packed)</option>
                        <option value="corrugated-mailer">E-Flute Corrugated Mailer Boxes (Flat-Packed)</option>
                        <option value="pouch">Flexible Barrier Pouches (Flat-Packed)</option>
                      </select>
                    </div>

                    <div className="cbm-field">
                      <label htmlFor="cbm-unit">Dimension Unit</label>
                      <select
                        id="cbm-unit"
                        className="form-control"
                        value={unit}
                        onChange={(e) => setUnit(e.target.value as 'mm' | 'in')}
                      >
                        <option value="mm">Millimeters (mm)</option>
                        <option value="in">Inches (in)</option>
                      </select>
                    </div>

                    <div className="cbm-field">
                      <label htmlFor="cbm-qty">Order Quantity (Units)</label>
                      <input
                        id="cbm-qty"
                        type="number"
                        min={500}
                        step={500}
                        className="form-control"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                      />
                    </div>

                    <div className="cbm-field">
                      <label htmlFor="cbm-l">Length ({unit})</label>
                      <input
                        id="cbm-l"
                        type="number"
                        min={1}
                        className="form-control"
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                      />
                    </div>

                    <div className="cbm-field">
                      <label htmlFor="cbm-w">Width ({unit})</label>
                      <input
                        id="cbm-w"
                        type="number"
                        min={1}
                        className="form-control"
                        value={width}
                        onChange={(e) => setWidth(e.target.value)}
                      />
                    </div>

                    <div className="cbm-field">
                      <label htmlFor="cbm-h">Height ({unit})</label>
                      <input
                        id="cbm-h"
                        type="number"
                        min={1}
                        className="form-control"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="cbm-results-panel">
                  <div className="cbm-stat-row">
                    <div className="cbm-stat-box">
                      <span>Est. Export Volume</span>
                      <strong>{calc.totalCbm} CBM</strong>
                    </div>
                    <div className="cbm-stat-box">
                      <span>Est. Master Cartons</span>
                      <strong>~{calc.masterCartons}</strong>
                    </div>
                    <div className="cbm-stat-box">
                      <span>20ft FCL Usage</span>
                      <strong>{calc.pct20ft}%</strong>
                    </div>
                    <div className="cbm-stat-box">
                      <span>40ft HQ Usage</span>
                      <strong>{calc.pct40hq}%</strong>
                    </div>
                  </div>

                  <div className="cbm-recommendation">
                    <div><strong>Recommended Board/Spec:</strong> {calc.recommendedSpec}</div>
                    <div style={{ marginTop: '6px' }}><strong>Suggested Freight Mode:</strong> {calc.freightSuggestion}</div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <Link
                      to={`/quote?product=${encodeURIComponent(calc.productLabel)}&dimensions=${encodeURIComponent(`${length}x${width}x${height} ${unit}`)}`}
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                    >
                      Get Exact Quote <ArrowRight size={16} style={{ marginLeft: '6px' }} />
                    </Link>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(calcSummaryText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp-cta"
                      style={{ flex: 1 }}
                    >
                      Send via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 AEO Comparison & Engineering Guides */}
          <div style={{ marginTop: '68px' }} id="guides">
            <h2>B2B Packaging Buyer &amp; Engineering Guides</h2>
            <p style={{ color: 'var(--text-light)', maxWidth: '760px' }}>
              Practical, table-driven specification guides written for procurement managers, pharma/cosmetic QA teams, and international brand founders.
            </p>
            <div className="guides-grid">
              {resourceGuides.map((g) => (
                <div key={g.slug} className="guide-card">
                  <div>
                    <div className="guide-meta">{g.category} • {g.readTime}</div>
                    <h3><Link to={`/resources/${g.slug}`}>{g.title}</Link></h3>
                    <p>{g.directAnswer}</p>
                  </div>
                  <Link to={`/resources/${g.slug}`} className="btn btn-secondary" style={{ width: '100%' }}>
                    Read Comparison &amp; Specs <ArrowRight size={16} style={{ marginLeft: '6px' }} />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Export Corridors Directory */}
          <div style={{ marginTop: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <Globe size={24} color="var(--primary-color)" />
              <h2 style={{ margin: 0 }}>Global Export Corridors &amp; Indian Hub Guides</h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
              {locationsData.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="btn btn-secondary"
                  style={{ padding: '10px 18px', fontSize: '0.9rem' }}
                >
                  {loc.shortTitle} →
                </Link>
              ))}
            </div>
          </div>

          {/* 25-Term Packaging Technical Glossary */}
          <div style={{ marginTop: '68px' }} id="glossary">
            <h2>B2B Packaging Technical Glossary (25+ Essential Terms)</h2>
            <p style={{ color: 'var(--text-light)' }}>
              Quick reference definitions for paperboard grades, carton structures, printing finishes, and international export shipping terms.
            </p>
            <div className="glossary-search-bar">
              <label htmlFor="glossary-filter" className="visually-hidden">Filter packaging glossary terms</label>
              <input
                id="glossary-filter"
                type="text"
                className="form-control"
                placeholder="Filter terms (e.g. GSM, SBS, ECT, HS 4819, STE, Foil)..."
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
              />
            </div>
            <div className="glossary-grid">
              {filteredGlossary.map((item) => (
                <div key={item.term} className="glossary-item">
                  <h3>{item.term}</h3>
                  <p>{item.definition}</p>
                  {item.relatedProduct && (
                    <Link to={item.relatedProduct.path} className="glossary-link">
                      Explore {item.relatedProduct.label} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
