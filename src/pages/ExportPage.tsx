import { Link } from 'react-router-dom';
import { ArrowRight, Globe, ShieldCheck, CheckCircle2, Truck, FileCheck, PackageCheck } from 'lucide-react';
import { products } from '../data/products';
import { industriesData } from '../data/industries';
import { locationsData } from '../data/locations';
import { SITE_CONFIG, SITE_URL, ORG_ID } from '../config/site';
import { EXPORT_MARKETS, organizationSchema, faqSchema, breadcrumbSchema } from '../config/schema';
import SEOHead from '../components/SEOHead';
import './Industries.css';

const exportFaqs = [
  {
    q: "How far does ADBPack deliver for international export orders?",
    a: "ADBPack manufactures at our 50,000 sq.ft ISO 9001:2015 plant in Chandigarh, India and delivers strictly within India up to your chosen Indian factory gate, ICD, airport, or seaport (EXW Chandigarh / FCA Indian Airport or ICD / FOB Indian Port such as Mundra, Nhava Sheva, ICD Ludhiana, ICD Tughlakabad, or IGI Airport). From the Indian port onward, the buyer or their nominated freight forwarder continues international shipping and destination customs clearance. We gladly assist and guide you on export preparation steps inside India."
  },
  {
    q: "What Incoterms and Indian port handoff options do you support?",
    a: "We support EXW (Chandigarh Plant), FCA (Indian Airport / ICD), and FOB (Indian Seaport — Mundra, Nhava Sheva, or Inland Container Depot). Our physical delivery and logistics support remain within India up to the Indian port; we also assist international buyers with export guidance, HS codes, Commercial Invoice, Packing List, and handover to their freight forwarder/CHA in India."
  },
  {
    q: "How does ADBPack protect paperboard packaging from moisture during ocean freight?",
    a: "All export-ready consignments are packed inside heavy-duty 5-ply high-ECT master corrugated cartons with internal poly-bag moisture liners, silica gel desiccant packs, corner edge-board protectors, stretch-film wrapping, and ISPM-15 heat-treated fumigated pallets prior to Indian port handover."
  },
  {
    q: "Can we review physical pre-production samples before mass production?",
    a: "Yes. We provide 3D digital mockups, die-line templates, and physical pre-production samples dispatched from our Chandigarh plant to your Indian representative/courier pickup or freight forwarder so your team can verify structural fit, board GSM, and print finishes before bulk manufacturing begins."
  },
  {
    q: "Why should international brands source packaging from India instead of local or Chinese suppliers?",
    a: "Sourcing from ADBPack's Chandigarh manufacturing plant delivers 30–50% cost savings compared to Western domestic printers, competitive duty rates across many trade corridors, English-first engineering communication, lower minimum order quantities (starting at 1,000 rigid boxes or 2,000 carton sheets), and ISO 9001:2015 certified quality."
  }
];

const exportSteps = [
  {
    name: "Step 1: Share Specifications or Dieline",
    text: "Submit your box dimensions, material preference (SBS, Duplex, Kraft, Greyboard, or Laminate), finish requirements, and quantity via our quote form, email (info@adbpack.com), or WhatsApp (+91 97114 92120)."
  },
  {
    name: "Step 2: Receive Export Quotation (EXW Chandigarh / FCA / FOB India)",
    text: "Within 24 hours, our export desk provides a transparent B2B quotation up to our Chandigarh plant or your preferred Indian port/airport along with flat-pack master carton counts, gross weight, and CBM volume calculations."
  },
  {
    name: "Step 3: Structural CAD & Physical Sample Approval",
    text: "Our engineers verify your artwork on the exact dieline, share digital proofs, and prepare physical samples for inspection or pickup by your nominated courier/agent in India."
  },
  {
    name: "Step 4: ISO 9001:2015 Mass Production & QC in Chandigarh",
    text: "Your packaging is printed and converted at our 50,000 sq.ft Chandigarh manufacturing plant with multi-stage quality inspection for color ΔE, crease stiffness, and bond strength."
  },
  {
    name: "Step 5: Export Palletization & Handover at Indian Port",
    text: "Finished goods are moisture-wrapped, packed in 5-ply export shippers on ISPM-15 pallets, and delivered up to the designated Indian port, airport, or ICD with export guidance & documentation support inside India—from the Indian port onward, your freight forwarder continues international transit and destination customs."
  }
];

const ExportPage = () => {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    "Hi ADBPack Export Desk, I am looking to import custom printed packaging from India. My country and product requirements are:"
  )}`;

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Import Custom Printed Packaging from ADBPack India",
    "description": "Step-by-step process for international brands to order and import custom mono cartons, rigid boxes, pouches, and labels from ADBPack in New Delhi, India.",
    "step": exportSteps.map((s, idx) => ({
      "@type": "HowToStep",
      "position": idx + 1,
      "name": s.name,
      "text": s.text
    }))
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Global Custom Packaging Manufacturing & Export from India",
    "provider": { "@id": ORG_ID },
    "serviceType": "B2B Custom Packaging Manufacturing & International Export",
    "areaServed": EXPORT_MARKETS.map((name) => ({ "@type": "Country", "name": name })),
    "url": `${SITE_URL}/export`
  };

  return (
    <div className="industry-page-container">
      <SEOHead
        title="Custom Packaging Manufacturer & Indian-Port Export Supply | ADBPack (Chandigarh, India)"
        description="Manufactured at ADBPack's 50,000 sq.ft ISO 9001:2015 Chandigarh plant. Custom mono cartons, rigid boxes, corrugated boxes, pouches & labels delivered up to Indian ports (EXW / FCA / FOB India) with export guidance."
        canonicalPath="/export"
        keywords="custom packaging exporter India, packaging manufacturer India for export, import packaging boxes from India, mono carton exporter India, rigid box manufacturer India export, packaging supplier for UAE USA UK Nepal Africa"
        schema={[
          organizationSchema(),
          serviceSchema,
          howToSchema,
          faqSchema(exportFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Global Export Desk", path: "/export" }
          ])
        ]}
      />

      <section className="industry-hero">
        <div className="container">
          <div className="industry-hero-badge">
            <Globe size={16} /> Manufactured in Chandigarh, India • Delivered up to Indian Ports (EXW / FCA / FOB India) • ISO 9001:2015
          </div>
          <h1>Custom Packaging Manufacturing &amp; Indian-Port Export Supply</h1>
          <p className="industry-hero-sub">
            Source factory-direct mono cartons, luxury rigid boxes, corrugated shippers, barrier pouches, blister cards, aluminum canisters, and roll labels from our 50,000 sq.ft automated plant in Chandigarh—delivered up to your chosen Indian port or airport with full India-side export guidance.
          </p>
          <div className="industry-hero-actions">
            <Link to="/quote" className="btn btn-primary">
              Request an Export Quotation (EXW / FCA / FOB India) <ArrowRight size={18} style={{ marginLeft: '6px' }} />
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp-cta">
              WhatsApp Export Desk (+91 97114 92120)
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* AEO Direct Summary */}
          <div className="aeo-answer-box">
            <span className="aeo-answer-label">Manufacturing &amp; Export Support Scope (Up to Indian Port Only)</span>
            <p>
              <strong>ADBPack</strong> is an ISO 9001:2015, GeM, and MSME certified custom packaging manufacturer operating a <strong>50,000 sq.ft automated manufacturing plant in Chandigarh, India</strong> (with sales office in New Delhi) and producing <strong>10 million+ packaging units monthly</strong>. For international buyers in the <strong>Middle East, South Asia (Nepal), Africa, Europe, UK, North America, and Australia</strong>, we deliver export-packed consignments strictly within India up to your chosen Indian factory gate, ICD, airport, or seaport (<strong>EXW Chandigarh / FCA / FOB Indian Port</strong>). We guide you on export preparation steps inside India, while your freight forwarder or logistics partner continues onward international shipping and destination customs from the Indian port.
            </p>
          </div>

          {/* Why Source from ADBPack India */}
          <div style={{ marginTop: '48px' }}>
            <h2>Why Global Brands Source Custom Packaging from ADBPack India</h2>
            <div className="industry-advantages-grid">
              <div className="industry-adv-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <ShieldCheck size={20} color="var(--primary-color)" />
                  <h3 style={{ margin: 0 }}>30–50% Factory Cost Advantage</h3>
                </div>
                <p>Direct-from-manufacturer pricing in India cuts unit packaging costs significantly compared to domestic printers in the US, UK, EU, or GCC while maintaining ISO 9001:2015 quality.</p>
              </div>
              <div className="industry-adv-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <PackageCheck size={20} color="var(--primary-color)" />
                  <h3 style={{ margin: 0 }}>Flexible Mid-Market MOQs</h3>
                </div>
                <p>Start from 1,000 luxury rigid boxes, 2,000 mono carton sheets, 2,000 aluminum canisters, or 5,000 pouches/labels—ideal for growing D2C and mid-market international brands.</p>
              </div>
              <div className="industry-adv-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Truck size={20} color="var(--primary-color)" />
                  <h3 style={{ margin: 0 }}>Moisture-Barrier Export Packing</h3>
                </div>
                <p>Every export consignment is sealed in poly-lined 5-ply master cartons with desiccants, corner protectors, stretch wrap, and ISPM-15 fumigated pallets.</p>
              </div>
              <div className="industry-adv-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <FileCheck size={20} color="var(--primary-color)" />
                  <h3 style={{ margin: 0 }}>India-Side Export Guidance &amp; Port Handoff</h3>
                </div>
                <p>We guide international buyers on export readiness inside India—HS codes (Chapter 48 &amp; 39), Commercial Invoice, Packing List, export palletization, and smooth handover to your freight forwarder/CHA at the Indian port. Our direct support covers up to the Indian port only.</p>
              </div>
            </div>
          </div>

          {/* Export Logistics & Freight Matrix Table */}
          <div style={{ marginTop: '56px' }}>
            <h2>Indian Port Handoff, Container &amp; Incoterms Matrix</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '12px' }}>
              Manufactured at our Chandigarh plant and delivered within India up to ICD Ludhiana, ICD Tughlakabad (New Delhi), Mundra Port, Nhava Sheva, or IGI Airport—from the Indian port onward, the buyer or their freight forwarder continues international transit:
            </p>
            <div className="aeo-table-wrapper">
              <table className="aeo-spec-table">
                <thead>
                  <tr>
                    <th>Shipping Mode (Buyer Onward)</th>
                    <th>Typical Volume / Load</th>
                    <th>Typical International Transit (Buyer Carrier)</th>
                    <th>ADBPack Delivery Terms (Up to India Port)</th>
                    <th>Best Suited For</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Courier / Air Express Pickup</strong></td>
                    <td>Samples &amp; 50 kg – 500 kg</td>
                    <td>3–6 Business Days Worldwide (via Buyer Courier)</td>
                    <td>EXW Chandigarh / FCA Indian Airport</td>
                    <td>Pre-production samples, urgent product launches, high-value labels &amp; folding cartons</td>
                  </tr>
                  <tr>
                    <td><strong>Air Cargo Handoff (DEL / IXC Airport)</strong></td>
                    <td>500 kg – 3,000 kg (Palletized)</td>
                    <td>5–8 Business Days (Buyer Air Carrier)</td>
                    <td>EXW Chandigarh / FCA Indian Airport</td>
                    <td>Mid-sized pharma, cosmetic &amp; nutraceutical carton runs</td>
                  </tr>
                  <tr>
                    <td><strong>LCL Ocean Handoff (Consolidated)</strong></td>
                    <td>2 CBM – 15 CBM (1–8 Pallets)</td>
                    <td>12–28 Days (Buyer Freight Forwarder)</td>
                    <td>EXW Chandigarh / FOB Indian Port (Mundra / Nhava Sheva / ICD)</td>
                    <td>1,000–5,000 rigid boxes, aluminum canisters, or mixed-SKU orders</td>
                  </tr>
                  <tr>
                    <td><strong>20ft / 40ft HQ Full Container Load (FCL)</strong></td>
                    <td>28 CBM (20ft) / 68 CBM (40ft HQ)</td>
                    <td>10–30 Days (Buyer Shipping Line)</td>
                    <td>EXW Chandigarh / FOB Indian Port (Mundra / Nhava Sheva / ICD)</td>
                    <td>High-volume mono cartons, corrugated boxes, liquor packaging &amp; flexible pouches</td>
                  </tr>
                  <tr>
                    <td><strong>Cross-Border Road Handoff (South Asia)</strong></td>
                    <td>FTL / Part-Load Truck</td>
                    <td>4–7 Days (via Indian Border / Buyer CHA)</td>
                    <td>EXW Chandigarh / Delivery to Indian Border Port</td>
                    <td>Dispatches headed to Nepal, Bhutan &amp; Bangladesh borders</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Proven Export Case Study */}
          <div style={{ marginTop: '56px', background: 'var(--surface-1)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '32px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              International Client Spotlight
            </span>
            <h2 style={{ marginTop: '6px', marginBottom: '12px' }}>Trusted by Shree Distillery Limited, Nepal</h2>
            <blockquote style={{ fontSize: '1.08rem', fontStyle: 'italic', color: 'var(--text-color)', borderLeft: '4px solid var(--primary-color)', paddingLeft: '18px', margin: '0 0 14px' }}>
              "Shree Distillery Limited, Nepal has procured packaging materials from ADBPack India for one of its flagship brands of liquor. The company is fully satisfied with the quality of the product and the service of the vendor."
            </blockquote>
            <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-light)' }}>
              — Hari K. Sampang, Shree Distillery Limited (Nepal)
            </p>
          </div>

          {/* Step-by-Step How to Import */}
          <div style={{ marginTop: '56px' }}>
            <h2>How to Import Custom Packaging from ADBPack in 5 Steps</h2>
            <div className="industry-advantages-grid">
              {exportSteps.map((step, idx) => (
                <div key={idx} className="industry-adv-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <CheckCircle2 size={20} color="var(--primary-color)" />
                    <h3 style={{ margin: 0 }}>{step.name}</h3>
                  </div>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Export Product Range */}
          <div style={{ marginTop: '56px' }}>
            <h2>Export-Ready Packaging Catalog</h2>
            <div className="industry-products-grid">
              {products.map((p) => (
                <div key={p.id} className="industry-prod-card">
                  <Link to={`/product/${p.id}`} className="industry-prod-img">
                    <img src={p.img} alt={p.title} loading="lazy" />
                  </Link>
                  <div className="industry-prod-body">
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-color)', textTransform: 'uppercase', marginBottom: '4px' }}>
                      MOQ: {p.specifications.MOQ || 'Custom'}
                    </span>
                    <h3><Link to={`/product/${p.id}`}>{p.title}</Link></h3>
                    <p>{p.desc}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link to={`/product/${p.id}`} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.86rem', flex: 1 }}>
                        Specs
                      </Link>
                      <Link
                        to={`/quote?product=${encodeURIComponent(p.title)}`}
                        className="btn btn-primary"
                        style={{ padding: '8px 14px', fontSize: '0.86rem', flex: 1 }}
                      >
                        Export Quote
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Regional Export Corridors & Indian Hubs */}
          <div style={{ marginTop: '56px' }}>
            <h2>Country Export Corridors &amp; Indian Hub Guides</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '14px' }}>
              Explore port-to-port transit times, Incoterms, and regional packaging specifications:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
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
              <Link
                to="/resources#cbm-calculator"
                className="btn btn-primary"
                style={{ padding: '10px 18px', fontSize: '0.9rem' }}
              >
                Box CBM &amp; Container Calculator →
              </Link>
            </div>
          </div>

          {/* Case Studies & Proof Callout */}
          <div style={{ marginTop: '56px' }}>
            <h3 style={{ marginBottom: '14px' }}>Verified Export &amp; B2B Packaging Case Studies</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <Link to="/case-studies" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                All Case Studies →
              </Link>
              <Link to="/case-studies/shree-distillery-nepal-liquor-packaging" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                Shree Distillery Nepal (Spirits) →
              </Link>
              <Link to="/case-studies/pharma-baddi-haridwar-mono-cartons-blisters" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                Baddi &amp; Haridwar Pharma →
              </Link>
              <Link to="/case-studies/luxury-cosmetic-rigid-boxes-global-export" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                Global Cosmetic Rigid Boxes →
              </Link>
            </div>
          </div>

          {/* Industries Links */}
          <div style={{ marginTop: '56px' }}>
            <h3 style={{ marginBottom: '14px' }}>Browse Packaging by Industry Vertical</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {industriesData.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.88rem' }}
                >
                  {ind.shortTitle} →
                </Link>
              ))}
            </div>
          </div>

          {/* Export FAQs */}
          <div style={{ marginTop: '56px' }}>
            <h2>Frequently Asked Questions — Importing Packaging from India</h2>
            <div className="industry-faq-list">
              {exportFaqs.map((faq, idx) => (
                <div key={idx} className="industry-faq-card">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="industry-bottom-cta">
            <div>
              <h2>Ready to Request Your Export Quotation?</h2>
              <p>
                Send us your box dimensions, target quantity, and destination port/country. Our export specialists respond within 2–4 business hours.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/quote" className="btn btn-primary" style={{ background: '#fff', color: 'var(--primary-color)' }}>
                Start Export RFQ
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp-cta">
                WhatsApp +91 97114 92120
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExportPage;

