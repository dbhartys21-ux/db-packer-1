import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Globe } from 'lucide-react';
import { getCaseStudyBySlug, caseStudiesData } from '../data/caseStudies';
import { products } from '../data/products';
import { SITE_CONFIG, SITE_URL, ORG_ID } from '../config/site';
import { organizationSchema, faqSchema, breadcrumbSchema } from '../config/schema';
import SEOHead from '../components/SEOHead';
import './Industries.css';

const CaseStudyDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const cs = slug ? getCaseStudyBySlug(slug) : undefined;

  if (!cs) {
    return <Navigate to="/case-studies" replace />;
  }

  const matchedProducts = products.filter((p) =>
    cs.recommendedProductIds.includes(p.id)
  );
  const otherStudies = caseStudiesData.filter((c) => c.slug !== cs.slug);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ADBPack, I read your case study "${cs.shortTitle}" and would like a custom B2B packaging quotation.`
  )}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": cs.title,
    "description": cs.seoDescription,
    "datePublished": cs.datePublished,
    "dateModified": cs.dateModified,
    "url": `${SITE_URL}/case-studies/${cs.slug}`,
    "image": `${SITE_URL}/assets/hero-mono-cartons.png`,
    "author": {
      "@type": "Person",
      "name": SITE_CONFIG.founder,
      "jobTitle": "Founder & CEO, ADBPack"
    },
    "publisher": { "@id": ORG_ID }
  };

  return (
    <div className="industry-page-container">
      <SEOHead
        title={cs.seoTitle}
        description={cs.seoDescription}
        canonicalPath={`/case-studies/${cs.slug}`}
        ogType="article"
        keywords={cs.seoKeywords}
        schema={[
          organizationSchema(),
          articleSchema,
          faqSchema(cs.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
            { name: cs.shortTitle, path: `/case-studies/${cs.slug}` }
          ])
        ]}
      />

      <section className="industry-hero">
        <div className="container">
          <div style={{ marginBottom: '14px' }}>
            <Link to="/case-studies" style={{ color: '#cbd5e1', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={15} /> All Packaging Case Studies
            </Link>
          </div>
          <div className="industry-hero-badge">
            <Award size={16} /> {cs.badge}
          </div>
          <h1>{cs.title}</h1>
          <p className="industry-hero-sub">{cs.heroSubtitle}</p>
          <div className="industry-hero-actions">
            <Link
              to={`/quote?industry=${encodeURIComponent(cs.industryName)}`}
              className="btn btn-primary"
            >
              Request a Similar Custom Quote <ArrowRight size={18} style={{ marginLeft: '6px' }} />
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp-cta">
              WhatsApp +91 97114 92120
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="aeo-answer-box">
            <span className="aeo-answer-label">Executive Summary • {cs.clientLabel}</span>
            <p>{cs.aeoSummary}</p>
          </div>

          <div className="industry-section-block">
            <h2>1. The Packaging &amp; Supply Chain Challenge</h2>
            <p className="industry-body-text">{cs.challenge}</p>
          </div>

          <div className="industry-section-block">
            <h2>2. ADBPack Engineering &amp; Production Solution</h2>
            <div className="industry-challenges-grid">
              {cs.engineeringSolution.map((item, idx) => {
                const [heading, ...rest] = item.split(':');
                return (
                  <div key={idx} className="industry-challenge-card">
                    <CheckCircle2 size={20} className="challenge-icon" />
                    <div>
                      <h3>{heading}</h3>
                      <p>{rest.join(':').trim()}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="industry-section-block">
            <h2>3. Technical Specifications &amp; Deliverables</h2>
            <div className="industry-table-wrap">
              <table className="industry-spec-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Verified Engineering Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {cs.deliverablesTable.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{row.parameter}</strong></td>
                      <td>{row.specification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="industry-section-block">
            <h2>4. Commercial &amp; Operational Impact</h2>
            <ul style={{ display: 'grid', gap: '12px', paddingLeft: '20px', color: 'var(--text-color)', lineHeight: 1.7 }}>
              {cs.businessOutcomes.map((outcome, idx) => (
                <li key={idx}><strong>{outcome}</strong></li>
              ))}
            </ul>
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to={`/industries/${cs.industrySlug}`} className="btn btn-outline">
                Explore {cs.industryName} Packaging
              </Link>
              <Link to={`/locations/${cs.relatedLocationSlug}`} className="btn btn-outline">
                <Globe size={15} style={{ marginRight: '6px' }} /> View Supply Corridor Details
              </Link>
            </div>
          </div>

          <div className="industry-section-block">
            <h2>Recommended Packaging Formats</h2>
            <div className="industry-products-grid">
              {matchedProducts.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="industry-product-mini">
                  <img src={p.img} alt={p.title} loading="lazy" />
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <span className="mini-link">View Specifications →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="industry-section-block">
            <h2>Frequently Asked Questions</h2>
            <div className="industry-faq-list">
              {cs.faqs.map((faq, idx) => (
                <div key={idx} className="industry-faq-card">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="industry-section-block">
            <h2>More ADBPack Case Studies</h2>
            <div className="industry-card-grid">
              {otherStudies.map((other) => (
                <Link key={other.slug} to={`/case-studies/${other.slug}`} className="industry-hub-card">
                  <div className="industry-hub-card-tag">{other.badge}</div>
                  <h3>{other.shortTitle}</h3>
                  <p>{other.heroSubtitle}</p>
                  <div className="industry-hub-card-footer">
                    <span>Read Case Study</span>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="industry-bottom-cta">
            <div>
              <h2>Ready to Engineer Your Custom Packaging?</h2>
              <p>
                Send us your dieline, bottle/product dimensions, and target quantity for a free 24-hour engineering check and factory quote.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to={`/quote?industry=${encodeURIComponent(cs.industryName)}`}
                className="btn btn-primary"
                style={{ background: '#fff', color: 'var(--primary-color)' }}
              >
                Request Custom Quote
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

export default CaseStudyDetails;
