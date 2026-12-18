import { Link } from 'react-router-dom';
import { ArrowRight, Award, Globe, ShieldCheck } from 'lucide-react';
import { caseStudiesData } from '../data/caseStudies';
import { SITE_CONFIG, SITE_URL } from '../config/site';
import { organizationSchema, breadcrumbSchema } from '../config/schema';
import SEOHead from '../components/SEOHead';
import './Industries.css';

const CaseStudies = () => {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    "Hi ADBPack, I reviewed your B2B packaging case studies and would like a custom quotation for my brand."
  )}`;

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "ADBPack Verified B2B & Export Packaging Case Studies",
    "itemListElement": caseStudiesData.map((cs, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": cs.title,
      "url": `${SITE_URL}/case-studies/${cs.slug}`,
      "description": cs.aeoSummary
    }))
  };

  return (
    <div className="industry-page-container">
      <SEOHead
        title="B2B & Export Packaging Case Studies | ADBPack India"
        description="Explore verified custom packaging case studies by ADBPack: Shree Distillery Nepal liquor cartons, Baddi & Haridwar pharma packaging, and flat-collapsible export rigid boxes."
        canonicalPath="/case-studies"
        keywords="custom packaging case studies India, Shree Distillery Nepal packaging, pharma packaging Baddi Haridwar case study, collapsible rigid box export India, ADBPack client proof"
        schema={[
          organizationSchema(),
          itemListSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" }
          ])
        ]}
      />

      <section className="industry-hero">
        <div className="container">
          <div className="industry-hero-badge">
            <Award size={16} /> Proven ISO 9001:2015 Manufacturing &amp; Cross-Border Export Track Record
          </div>
          <h1>B2B &amp; Global Export Packaging Case Studies</h1>
          <p className="industry-hero-sub">
            Real structural engineering, print decoration, and export-ready packaging solutions manufactured at our 50,000 sq.ft automated Chandigarh plant and delivered across India up to Indian ports/airports.
          </p>
          <div className="industry-hero-actions">
            <Link to="/quote" className="btn btn-primary">
              Request a Free 24h Quote <ArrowRight size={18} style={{ marginLeft: '6px' }} />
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
            <span className="aeo-answer-label">Verified Client Portfolio &amp; Manufacturing Proof</span>
            <p>
              <strong>ADBPack</strong> (founded 2018 by Latika Upadhyay) operates an ISO 9001:2015, GeM, and MSME certified 50,000 sq.ft manufacturing plant in <strong>Chandigarh, India</strong> (with sales office in New Delhi) producing <strong>10 million+ units monthly</strong>. Our packaging is trusted by <strong>Shree Distillery Limited (Nepal), HairSmart Inc., Delbruk, Farmacos, Primus</strong>, and leading Indian and international brands—with direct delivery across India up to Indian ports (EXW / FCA / FOB India) and export guidance inside India.
            </p>
          </div>

          <div className="industry-card-grid">
            {caseStudiesData.map((cs) => (
              <Link
                key={cs.slug}
                to={`/case-studies/${cs.slug}`}
                className="industry-hub-card"
              >
                <div className="industry-hub-card-tag">{cs.badge}</div>
                <h2>{cs.shortTitle}</h2>
                <p>{cs.aeoSummary}</p>
                <div className="industry-hub-card-footer">
                  <span>Read Full Engineering Study</span>
                  <ArrowRight size={18} />
                </div>
              </Link>
            ))}
          </div>

          <div className="industry-bottom-cta" style={{ marginTop: '48px' }}>
            <div>
              <h2>Have a Complex Packaging or Export Requirement?</h2>
              <p>
                Share your product dimensions, target quantity, and destination country. Our engineers provide a free dieline check, CBM freight estimate, and custom factory quote within 24 hours.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/resources" className="btn btn-primary" style={{ background: '#fff', color: 'var(--primary-color)' }}>
                <Globe size={16} style={{ marginRight: '6px' }} /> Box CBM Calculator
              </Link>
              <Link to="/quote" className="btn btn-whatsapp-cta">
                <ShieldCheck size={16} style={{ marginRight: '6px' }} /> Start Custom RFQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
