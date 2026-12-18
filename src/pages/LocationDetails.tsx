import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, Globe, CheckCircle2, ArrowLeft } from 'lucide-react';
import { getLocationBySlug, locationsData } from '../data/locations';
import { products } from '../data/products';
import { SITE_CONFIG, SITE_URL, ORG_ID } from '../config/site';
import { organizationSchema, faqSchema, breadcrumbSchema } from '../config/schema';
import SEOHead from '../components/SEOHead';
import './Industries.css';

const LocationDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const loc = slug ? getLocationBySlug(slug) : undefined;

  if (!loc) {
    return <Navigate to="/export" replace />;
  }

  const matchedProducts = products.filter((p) =>
    loc.recommendedProductIds.includes(p.id)
  );
  const otherLocations = locationsData.filter((l) => l.slug !== loc.slug);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ADBPack, I need a custom B2B packaging quote for delivery to ${loc.countryParam}. Please share MOQ, transit options, and pricing.`
  )}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": loc.title,
    "description": loc.aeoSummary,
    "url": `${SITE_URL}/locations/${loc.slug}`,
    "provider": { "@id": ORG_ID },
    "serviceType": "Custom B2B Packaging Manufacturing & Export",
    "areaServed": loc.countryParam
  };

  return (
    <div className="industry-page-container">
      <SEOHead
        title={loc.seoTitle}
        description={loc.seoDescription}
        canonicalPath={`/locations/${loc.slug}`}
        keywords={loc.seoKeywords}
        schema={[
          organizationSchema(),
          serviceSchema,
          faqSchema(loc.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Global Export", path: "/export" },
            { name: loc.shortTitle, path: `/locations/${loc.slug}` }
          ])
        ]}
      />

      <section className="industry-hero">
        <div className="container">
          <div style={{ marginBottom: '14px' }}>
            <Link to="/export" style={{ color: '#cbd5e1', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={15} /> Global Export &amp; Delivery Corridors
            </Link>
          </div>
          <div className="industry-hero-badge">
            <Globe size={16} /> {loc.heroBadge}
          </div>
          <h1>{loc.title}</h1>
          <p className="industry-hero-sub">{loc.heroSubtitle}</p>
          <div className="industry-hero-actions">
            <Link
              to={`/quote?country=${encodeURIComponent(loc.countryParam)}`}
              className="btn btn-primary"
            >
              Get a Free 24h Quote for {loc.shortTitle} <ArrowRight size={18} style={{ marginLeft: '6px' }} />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp-cta"
            >
              WhatsApp Export Desk
            </a>
            <Link
              to={`/contact?interest=sample&product=${encodeURIComponent(`Sample Kit for ${loc.shortTitle}`)}`}
              className="btn btn-secondary"
              style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}
            >
              Request Physical Sample Kit
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* AEO Direct Answer Box */}
          <div className="aeo-answer-box">
            <span className="aeo-answer-label">{loc.regionLabel} — Summary</span>
            <p>{loc.aeoSummary}</p>
          </div>

          <p style={{ fontSize: '1.04rem', color: 'var(--text-light)', lineHeight: 1.75, maxWidth: '940px' }}>
            {loc.marketOverview}
          </p>

          {/* Key Regional Strengths */}
          <div style={{ marginTop: '48px' }}>
            <h2>Why Brands in {loc.shortTitle} Choose ADBPack</h2>
            <div className="industry-advantages-grid">
              {loc.topDemandSectors.map((sec, idx) => (
                <div key={idx} className="industry-adv-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <CheckCircle2 size={20} color="var(--primary-color)" />
                    <h3 style={{ margin: 0 }}>{sec.title}</h3>
                  </div>
                  <p>{sec.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transit & Freight Matrix Table */}
          <div style={{ marginTop: '56px' }}>
            <h2>{loc.transitTableTitle}</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '12px' }}>
              Manufactured at ADBPack&apos;s Chandigarh plant. For international orders, ADBPack delivers within India up to your chosen Indian port, airport, or ICD (EXW Chandigarh / FCA / FOB Indian Port) and assists with Indian export preparation &amp; forwarder handoff—from the Indian port onward, the buyer or their freight forwarder continues international shipping and destination customs:
            </p>
            <div className="aeo-table-wrapper">
              <table className="aeo-spec-table">
                <thead>
                  <tr>
                    <th>Shipping Mode</th>
                    <th>Route / Port</th>
                    <th>Transit Time</th>
                    <th>Incoterms</th>
                    <th>Best Suited For</th>
                  </tr>
                </thead>
                <tbody>
                  {loc.transitTable.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{row.mode}</strong></td>
                      <td>{row.originAndDestination}</td>
                      <td><strong>{row.transitTime}</strong></td>
                      <td>{row.incoterms}</td>
                      <td>{row.idealFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recommended Products */}
          <div style={{ marginTop: '56px' }}>
            <h2>Top Packaging Products Supplied to {loc.shortTitle}</h2>
            <div className="industry-products-grid">
              {matchedProducts.map((p) => (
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
                        to={`/quote?product=${encodeURIComponent(p.title)}&country=${encodeURIComponent(loc.countryParam)}`}
                        className="btn btn-primary"
                        style={{ padding: '8px 14px', fontSize: '0.86rem', flex: 1 }}
                      >
                        Quote
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div style={{ marginTop: '56px' }}>
            <h2>Frequently Asked Questions — Packaging Supply to {loc.shortTitle}</h2>
            <div className="industry-faq-list">
              {loc.faqs.map((faq, idx) => (
                <div key={idx} className="industry-faq-card">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Other Corridors & Calculator */}
          <div style={{ marginTop: '56px' }}>
            <h3 style={{ marginBottom: '14px' }}>Other Export Corridors &amp; Tools</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  to={`/locations/${other.slug}`}
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.88rem' }}
                >
                  {other.shortTitle} →
                </Link>
              ))}
              <Link to="/resources" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                Box CBM &amp; Container Calculator →
              </Link>
            </div>
          </div>

          {/* Bottom Conversion Banner */}
          <div className="industry-bottom-cta">
            <div>
              <h2>Free Dieline Review &amp; Digital Mockup in 24 Hours</h2>
              <p>
                Share your product dimensions, quantity, and target port in {loc.shortTitle}. Our export engineers reply with a complete factory quotation and container CBM estimate.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to={`/quote?country=${encodeURIComponent(loc.countryParam)}`}
                className="btn btn-primary"
                style={{ background: '#fff', color: 'var(--primary-color)' }}
              >
                Request {loc.shortTitle} Quote
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp-cta"
              >
                WhatsApp +91 97114 92120
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocationDetails;
