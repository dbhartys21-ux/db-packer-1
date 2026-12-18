import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import founderImg from '../assets/Products images/latika1.jpeg';
import SEOHead from '../components/SEOHead';
import { organizationSchema, breadcrumbSchema } from '../config/schema';
import { SITE_CONFIG, SITE_URL, ORG_ID } from '../config/site';
import './AboutUs.css';

const AboutUs = () => {
  const timelineMilestones = [
    { year: "2018", title: "Company Founded", desc: "ADBPack was established with a small production unit, serving local manufacturing businesses with corrugated solutions." },
    { year: "2020", title: "ISO 9001 Certification & Expansion", desc: "Obtained ISO 9001:2015 registration and expanded production facility to 20,000 sq.ft to support large retail clients." },
    { year: "2023", title: "State-of-the-Art Chandigarh Facility", desc: "Inaugurated a fully-equipped 50,000 sq.ft manufacturing plant in Chandigarh, India with modern offset printing and automated carton lines." },
    { year: "2026", title: "B2B E-Procurement", desc: "Registered on GeM (Government e Marketplace) and rolled out customized flexible pouches and adhesive label production lines." }
  ];

  return (
    <div className="page-container about-page-container">
      <SEOHead
        title="About ADBPack — ISO 9001:2015 Packaging Manufacturer (Chandigarh & New Delhi, India)"
        description="Founded in 2018 by Latika Upadhyay, ADBPack operates a 50,000 sq.ft ISO 9001:2015 manufacturing plant in Chandigarh (with sales office in New Delhi) producing 10M+ units/month."
        canonicalPath="/about"
        keywords="packaging manufacturer Chandigarh, packaging company Delhi, ISO certified packaging manufacturer India, packaging exporter India, about ADBPack, Latika Upadhyay ADBPack"
        schema={[
          organizationSchema(),
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Latika Upadhyay",
            "jobTitle": "Founder & CEO",
            "worksFor": { "@id": ORG_ID },
            "image": `${SITE_URL}/founder.png`,
            "sameAs": [SITE_CONFIG.founderSocial.linkedin]
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" }
          ])
        ]}
      />
      <div className="page-breadcrumb">
        <Link to="/">Home</Link> &bull; About Us
      </div>

      <div className="minimal-page-header">
        <h1>About ADBPack</h1>
      </div>

      {/* Story section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2 about-intro-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="section-subtitle">OUR STORY</h4>
              <h2>Committed to Protecting What Matters Most</h2>
              <p>
                Founded on the principles of quality and reliability, ADBPack has grown to become a leading provider of innovative packaging solutions. We understand that packaging is more than just a box or a wrap; it is the first impression of your product, the safeguard during transit, and a reflection of your brand's commitment to quality.
              </p>
              <p>
                Our team of experienced professionals works closely with clients across diverse industries—manufacturing at our 50,000 sq.ft automated plant in Chandigarh, India with sales &amp; dispatch coordination from New Delhi. For international buyers, we deliver export-ready packaging across India up to your chosen Indian port or airport (EXW / FCA / FOB India) and guide you through Indian export preparation while your freight forwarder handles onward international transit.
              </p>
            </motion.div>
            <motion.div
              className="about-img-wrap"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img src="/facility.png" alt="State-of-the-art ADBPack Facility" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Profile */}
      <section className="section">
        <div className="container">
          <motion.div
            className="grid grid-2 leadership-profile-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="founder-img-wrap">
              <img src={founderImg} alt="Latika Upadhyay, Founder &amp; CEO" />
            </div>
            <div>
              <h4 className="section-subtitle">LEADERSHIP</h4>
              <h2 className="founder-name">Latika Upadhyay</h2>
              <h5 className="founder-title">Founder &amp; CEO</h5>
              <p className="founder-quote">
                "True leadership isn't measured by the products you sell, but by the trust you earn. Every partnership we build and every box we deliver reflects our promise of quality, integrity, and excellence."
              </p>
              <p>
                Driven by a passion for excellence and innovation, Latika Upadhyay has helped establish ADBPack as a trusted packaging partner for businesses across industries. With a strong focus on quality, reliability, and sustainable solutions, she continues to lead the company with a customer-first approach, building lasting relationships and delivering packaging that brands can depend on.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="about-timeline-section section bg-surface-3">
        <div className="container">
          <div className="timeline-title">
            <h4 className="section-subtitle">MILESTONES</h4>
            <h2>Our Growth &amp; Journey</h2>
            <div className="header-divider centered"></div>
          </div>
          <div className="timeline-wrap">
            {timelineMilestones.map((item, idx) => (
              <motion.div
                className="timeline-item"
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Industry Standard Certifications</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-light)' }}>
            We adhere to the strictest quality and environmental standards to guarantee the safety and reliability of our packaging solutions.
          </p>
          <div className="grid grid-4" style={{ gap: '30px' }}>
            <motion.div
              className="cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <img src="/Certification/ISO_9001.png" alt="ISO 9001:2015 certificate" className="cert-img" />
              <h3>ISO 9001:2015</h3>
              <p>Certified Quality Management System ensuring consistent high-quality manufacturing.</p>
            </motion.div>

            <motion.div
              className="cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img src="/Certification/gem-logo.png" alt="GeM Registered seller logo" className="cert-img" />
              <h3>GeM Registered</h3>
              <p>Registered seller on Government e Marketplace, committed to transparent and efficient public procurement.</p>
            </motion.div>

            <motion.div
              className="cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <CheckCircle size={48} color="var(--success-color)" style={{ marginBottom: '20px' }} />
              <h3>100% Recyclable</h3>
              <p>Our core corrugated lines are fully recyclable, minimizing environmental footprint.</p>
            </motion.div>

            <motion.div
              className="cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <img src="/Certification/msme.png" alt="MSME Registered" className="cert-img" />
              <h3>MSME Registered</h3>
              <p>Recognized as an MSME, promoting local manufacturing and economic development.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;