import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { getGuideBySlug, resourceGuides } from '../data/resources';
import { products } from '../data/products';
import { SITE_CONFIG, SITE_URL, ORG_ID } from '../config/site';
import { organizationSchema, faqSchema, breadcrumbSchema } from '../config/schema';
import SEOHead from '../components/SEOHead';
import './Industries.css';
import './Resources.css';

const GuideDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  if (!guide) {
    return <Navigate to="/resources" replace />;
  }

  const matchedProducts = products.filter((p) =>
    guide.relatedProductIds.includes(p.id)
  );
  const otherGuides = resourceGuides.filter((g) => g.slug !== guide.slug);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ADBPack, I just read your guide "${guide.title}" and would like expert advice + a custom packaging quote.`
  )}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "description": guide.seoDescription,
    "datePublished": guide.datePublished,
    "dateModified": guide.dateModified,
    "url": `${SITE_URL}/resources/${guide.slug}`,
    "image": `${SITE_URL}/assets/hero-mono-cartons.png`,
    "author": {
      "@type": "Person",
      "name": SITE_CONFIG.founder,
      "jobTitle": "Founder & CEO, ADBPack"
    },
    "publisher": { "@id": ORG_ID }
  };

  return (
    <div className="resources-page-container">
      <SEOHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        canonicalPath={`/resources/${guide.slug}`}
        ogType="article"
        keywords={guide.seoKeywords}
        schema={[
          organizationSchema(),
          articleSchema,
          faqSchema(guide.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: guide.title, path: `/resources/${guide.slug}` }
          ])
        ]}
      />

      <section className="industry-hero">
        <div className="container">
          <div style={{ marginBottom: '14px' }}>
            <Link to="/resources" style={{ color: '#cbd5e1', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={15} /> All Packaging Guides &amp; CBM Calculator
            </Link>
          </div>
          <div className="industry-hero-badge">
            <BookOpen size={16} /> {guide.category} • {guide.readTime} • Updated {guide.dateModified}
          </div>
          <h1>{guide.title}</h1>
          <p className="industry-hero-sub" style={{ marginBottom: '10px' }}>
            By <strong>{SITE_CONFIG.founder}</strong>, Founder &amp; CEO at ADBPack (ISO 9001:2015 Packaging Manufacturer, New Delhi)
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* AEO Direct Answer Box */}
          <div className="aeo-answer-box">
            <span className="aeo-answer-label">Quick Answer</span>
            <p>{guide.directAnswer}</p>
          </div>

          {/* Side-by-Side HTML Comparison Table */}
          <div style={{ marginTop: '40px' }}>
            <h2>{guide.comparisonTitle}</h2>
            <div className="aeo-table-wrapper">
              <table className="aeo-spec-table">
                <thead>
                  <tr>
                    {guide.comparisonHeaders.map((header) => (
                      <th key={header}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guide.comparisonRows.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{row.feature}</strong></td>
                      <td>{row.col1}</td>
                      <td>{row.col2}</td>
                      {row.col3 !== undefined && <td>{row.col3}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Engineering Sections */}
          {guide.sections.map((sec, idx) => (
            <div key={idx} className="guide-article-section">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
              {sec.bullets && (
                <ul className="guide-article-bullets">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Matching Products */}
          <div style={{ marginTop: '56px' }}>
            <h2>Explore Matching Packaging Products</h2>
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
                        to={`/quote?product=${encodeURIComponent(p.title)}`}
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

          {/* Guide FAQs */}
          <div style={{ marginTop: '56px' }}>
            <h2>Frequently Asked Questions</h2>
            <div className="industry-faq-list">
              {guide.faqs.map((faq, idx) => (
                <div key={idx} className="industry-faq-card">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* More Guides */}
          <div style={{ marginTop: '52px' }}>
            <h3 style={{ marginBottom: '14px' }}>More Packaging Guides &amp; Tools</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {otherGuides.map((og) => (
                <Link key={og.slug} to={`/resources/${og.slug}`} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                  {og.title.split(':')[0]} →
                </Link>
              ))}
              <Link to="/resources#cbm-calculator" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                Box CBM Calculator →
              </Link>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="industry-bottom-cta">
            <div>
              <h2>Need Help Picking the Right Board or Structure?</h2>
              <p>
                Send us your product dimensions or existing sample photo. Our packaging engineers provide a free dieline check and itemized quotation within 24 hours.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/quote" className="btn btn-primary" style={{ background: '#fff', color: 'var(--primary-color)' }}>
                Request Free 24h Quote <ArrowRight size={17} style={{ marginLeft: '6px' }} />
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp-cta">
                WhatsApp Engineer
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GuideDetails;
