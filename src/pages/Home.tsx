import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, ArrowRight, Quote, Plus, Minus, CheckCircle, Factory, ShieldCheck, Trophy, MousePointerClick, MessageSquare, PackageCheck, Truck, TrendingUp, Headset } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { products } from '../data/products';
import { SITE_CONFIG } from '../config/site';
import { organizationSchema, websiteSchema, localBusinessSchema, faqSchema } from '../config/schema';
import SEOHead from '../components/SEOHead';
import './Home.css';

import delbrukLogo from '../assets/client-logo/Delbruk.png';
import farmacosLogo from '../assets/client-logo/farmacos.png';
import healthcareLogo from '../assets/client-logo/healthcare.png';
import pharamaceuticalLogo from '../assets/client-logo/pharamaceutical.png';
import primusLogo from '../assets/client-logo/primus.png';
import shreeLogo from '../assets/client-logo/shree.png';
import since1Logo from '../assets/client-logo/since1.png';
import hairsmartLogo from '../assets/client-logo/hairsmart.png';

const clientLogos = [
  { name: 'Delbruk', src: delbrukLogo },
  { name: 'Farmacos', src: farmacosLogo },
  { name: 'Healthcare', src: healthcareLogo },
  { name: 'Pharmaceutical', src: pharamaceuticalLogo },
  { name: 'Primus', src: primusLogo },
  { name: 'Shree', src: shreeLogo },
  { name: 'Since1', src: since1Logo },
  { name: 'HairSmart', src: hairsmartLogo }
];

// Counter component for animated stats (renders real final number in SSR/HTML for SEO & AI crawlers)
const StatCounter = ({ value, label, formatCommas = true, suffix = '', children }: { value: string; label: string; formatCommas?: boolean; suffix?: string; children: React.ReactNode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const targetVal = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const [count, setCount] = useState(targetVal);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current || targetVal <= 0) return;
    hasAnimated.current = true;

    let start = Math.floor(targetVal * 0.65);
    const end = targetVal;
    const duration = 900;
    const step = Math.max(Math.ceil((end - start) / 45), 1);
    const stepTime = Math.max(Math.floor(duration / 45), 16);

    setCount(start);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetVal]);

  const formatted = formatCommas ? count.toLocaleString('en-US') : String(count);

  return (
    <div className="cap-stat-item" ref={ref}>
      <div className="cap-stat-icon-wrap">
        {children}
      </div>
      <h3 className="cap-stat-number">
        {formatted}{value.includes('+') ? '+' : ''}{suffix}
      </h3>
      <p className="cap-stat-label">{label}</p>
    </div>
  );
};

const Home = () => {
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);
  const heroImages = [
    "/assets/hero-mono-cartons.png",
    "/assets/hero-corrugated-boxes.png",
    "/assets/hero-rigid-boxes.png",
    "/assets/hero-pouches.png"
  ];

  const carouselRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (processRef.current) {
        const rect = processRef.current.getBoundingClientRect();
        const triggerPoint = window.innerHeight * 0.65;
        let progress = (triggerPoint - rect.top) / (rect.height * 0.85);
        progress = Math.max(0, Math.min(1, progress));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const processSteps = [
    { num: 1, title: "Tell Us", desc: "Your Need", details: "We listen to your specific needs and B2B requirements.", icon: MessageSquare },
    { num: 2, title: "Get Solution", desc: "& Quote", details: "We propose custom designs and a transparent bulk quote.", icon: PackageCheck },
    { num: 3, title: "Manufacturing Partners", desc: "& Deliver", details: "Precision production at our ISO facility with fast delivery.", icon: Truck },
    { num: 4, title: "You Grow", desc: "We Support", details: "We provide dedicated post-delivery support for long-term growth.", icon: TrendingUp }
  ];

  const testimonials = [
    { quote: "Excellent quality of labels and carton boxes with outstanding printing and sturdy construction. Their attention to detail, consistency, and timely delivery have been highly commendable. We are very satisfied with the products and service.", name: "HairSmart Team", company: "HairSmart Inc.", initial: "HS" },
    { quote: "Shree Distillery Limited, Nepal has procured packaging materials from ADB Pack India for its one of the flagship brands of liquor. Company is fully satisfied with quality of the product and the service of the vendor.", name: "Hari k sampang", company: "Shree Distillery, Nepal", initial: "HK" },
    { quote: "ADBPack completely transformed our retail presence. Their premium rigid boxes provide the luxurious unboxing experience our customers expect.", name: "Ramesh Sharma", company: "Elegant Lifestyle India", initial: "RS" },
    { quote: "Outstanding service and 98% on-time delivery. Their custom mono cartons have significantly enhanced our brand visibility on store shelves.", name: "Priya Desai", company: "PureCare Cosmetics", initial: "PD" }
  ];

  const industries = [
    { name: "Cosmetics &\nPersonal Care", img: "/assets/ind-cosmetics.png", link: "/industries/cosmetic-packaging" },
    { name: "Fitness Supplements", img: "/assets/ind-fitness.png", link: "/industries/nutraceutical-supplement-packaging" },
    { name: "FMCG &\nLiquors", img: "/assets/ind-fmcg.png", link: "/industries/liquor-spirits-packaging" },
    { name: "Logistics & Pharmaceuticals", img: "/assets/ind-logistics.png", link: "/industries/pharmaceutical-packaging" }
  ];

  const faqs = [
    { q: "What is your minimum order quantity (MOQ)?", a: "Our MOQ depends on the specific product category (typically starting from 1,000 units for custom cartons). We cater to mid-sized and enterprise volumes. Contact us for a precise quote based on your requirements." },
    { q: "Do you offer custom branding and printing?", a: "Yes, we provide full customization services, including custom sizes, multi-color high-quality flexographic and offset printing, and branding for all boxes, tapes, and cartons." },
    { q: "How fast is your typical delivery time?", a: "Standard inventory products are dispatched within 24-48 hours. Custom printed or die-cut packaging orders typically take 7-10 business days depending on design approval." },
    { q: "Are your packaging materials eco-friendly?", a: "We prioritize sustainability. Many of our corrugated boxes are made from recycled kraft paper and are 100% recyclable and biodegradable." },
    { q: "Do you supply samples before production?", a: "Yes, we can provide digital mockups and physical pre-production samples upon request to ensure dimensions and printing align perfectly with your standards." },
    { q: "Does ADBPack export packaging outside India?", a: "Yes. ADBPack manufactures custom printed packaging at our 50,000 sq.ft plant in Chandigarh, India for both Indian and international brands (including Shree Distillery Limited in Nepal). We deliver export-packed, palletised consignments up to your chosen Indian seaport, airport, or ICD (EXW Chandigarh / FCA / FOB Indian Port) and assist you with export guidance inside India; from the Indian port onward, the buyer or their nominated freight forwarder continues international transit and destination clearance." },
    { q: "How do I get a price for custom packaging?", a: "Pricing is quotation-based because it depends on size, material, print colours, finishes and quantity. Share your requirements through the quote form, email info@adbpack.com or WhatsApp +91 97114 92120 and our team responds with a detailed quotation, usually within one business day." },
    { q: "Why source packaging from India?", a: "Indian packaging manufacturers like ADBPack combine competitive pricing, ISO 9001:2015 quality systems, offset and rotogravure printing, and a strong paperboard supply base, which makes India a cost-effective alternative to China for cartons, rigid boxes, labels and flexible packaging." }
  ];

  return (
    <div className="home-page">
      <SEOHead
        title="ADBPack | Custom Packaging Manufacturer in India (Chandigarh & Delhi NCR)"
        description="ISO 9001:2015, GeM & MSME custom packaging manufacturer in India (50,000 sq.ft Chandigarh plant, New Delhi office). Pan-India GST dispatch for mono cartons, rigid boxes, corrugated mailers, pouches, blisters & aluminum canisters. Call +91 97114 92120."
        canonicalPath="/"
        keywords="custom packaging manufacturer India, mono carton manufacturer India, rigid box manufacturer India, packaging manufacturer Chandigarh, packaging company Delhi NCR, pharma packaging Baddi Haridwar, corrugated box manufacturer India, aluminum canister box India, wholesale packaging supplier India, GeM packaging manufacturer"
        schema={[organizationSchema(), websiteSchema(), localBusinessSchema(), faqSchema(faqs)]}
      />
      {/* 1. Unified Hero Section */}
      <section className="hero-section" aria-label="Welcome Banner">
        <div className="hero-slides-container">
          {heroImages.map((img, idx) => (
            <div
              key={idx}
              className={`hero-bg-slide ${currentHeroIdx === idx ? 'active' : ''}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>
        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-iso-badge" role="status">
              <ShieldCheck size={16} className="badge-icon" />
              <span>ISO 9001:2015 Certified Company</span>
            </div>
            <h1>
              <span className="sr-only">ADBPack: ISO 9001:2015 Custom Packaging Manufacturer in India (Chandigarh Plant &amp; New Delhi Office). </span>
              SMART PACKAGING.<br />STRONGER FUTURE.
            </h1>
            <p>ISO 9001:2015, GeM &amp; MSME certified custom packaging manufacturer in India (50,000 sq.ft Chandigarh plant, New Delhi sales office). Factory-direct mono cartons, luxury rigid boxes, corrugated mailers, barrier pouches, blisters, roll labels &amp; aluminum canisters delivered pan-India and up to Indian ports.</p>
            <div className="hero-actions">
              <Link to="/quote" className="btn btn-primary hero-btn">
                REQUEST A QUOTE <ChevronRight size={18} style={{ marginLeft: '4px' }} />
              </Link>
              <Link to="/products" className="btn btn-secondary hero-btn-secondary">
                EXPLORE CATALOG
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <div className="top-strip" role="note">
        <div className="top-strip-content">
          <div className="top-strip-left">
            <span className="bullet-glow">•</span> An ISO 9001:2015 Quality Assured Manufacturer
          </div>
          <div className="top-strip-right">
            <span>Call Our Experts:</span>
            <a href={`tel:${SITE_CONFIG.contact.phones[0].e164}`} className="top-strip-btn">
              CALL NOW
            </a>
          </div>
        </div>
      </div>

      {/* 3. Featured Products */}
      <section className="products-section section" style={{ position: 'relative' }}>
        <div className="products-bg-watermark" aria-hidden="true">
          CATALOG
        </div>

        <div className="products-section-header">
          <div>
            <h4 className="section-subtitle">OUR PRODUCTS</h4>
            <div className="header-divider"></div>
          </div>
          <Link to="/products" className="btn btn-primary products-view-btn">
            VIEW ALL<ChevronRight size={16} style={{ marginLeft: '4px' }} />
          </Link>
        </div>

        <div className="carousel-container">
          <button className="carousel-btn left" onClick={scrollLeft} aria-label="Scroll left">
            <ArrowLeft size={20} />
          </button>

          <div className="products-grid" ref={carouselRef}>
            {products.map((p) => (
              <div key={p.id} className="product-card-wrapper">
                <Link to={`/product/${p.id}`} className="product-card">
                  <div className="product-img-mock">
                    <img src={p.img} alt={p.title} loading="lazy" />
                  </div>
                  <div className="product-info">
                    <span className="product-card-cat">{p.category}</span>
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                    <span className="view-details">View specifications →</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <button className="carousel-btn right" onClick={scrollRight} aria-label="Scroll right">
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* 4. Trusted By Logo Marquee */}
      <section className="trusted-ticker-section" aria-label="Trusted partners">
        <p className="ticker-label">Trusted by brands in India &amp; abroad</p>
        <div className="ticker-container">
          <div className="ticker-track">
            {[...Array(2)].map((_, i) => (
              <span className="ticker-group" key={i} aria-hidden={i > 0}>
                {clientLogos.map((logo, idx) => (
                  <img
                    key={idx}
                    src={logo.src}
                    alt={`${logo.name} logo`}
                    className="ticker-logo-img"
                  />
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About & Industries Combined */}
      <section className="about-industries-combined section bg-surface-1">
        <div className="aic-container">
          {/* Left Column: About Us */}
          <div className="aic-about-col">
            <h4 className="section-subtitle">WHO WE ARE</h4>
            <h2 className="aic-title">
              We <span className="text-highlight">Pack.</span><br />You Relax.
            </h2>
            <p className="aic-desc">
              ADBPack delivers high-durability, cost-effective, and fully recyclable packaging solutions to support your supply chain and elevate brand presentation.
            </p>
            <Link to="/about" className="btn btn-secondary aic-btn">
              OUR JOURNEY <ArrowRight size={18} style={{ marginLeft: '6px' }} />
            </Link>
          </div>

          {/* Middle Column: Slanted Facility Image */}
          <div className="aic-image-col">
            <div className="aic-slanted-wrapper">
              <div className="aic-image-inner">
                <img src="/facility.png" alt="ADBPack manufacturing facility" className="aic-image" loading="lazy" />
              </div>
            </div>
          </div>

          {/* Right Column: Industries We Serve */}
          <div className="aic-industries-col">
            <h4 className="section-subtitle">INDUSTRIES WE SERVE</h4>
            <div className="aic-icons-row">
              {industries.map((ind, i) => (
                <Link key={i} to={ind.link} className="aic-icon-item" style={{ textDecoration: 'none' }}>
                  <div className="aic-icon-box">
                    <img src={ind.img} alt={ind.name.replace('\n', ' ')} className="ind-img" loading="lazy" />
                  </div>
                  <span className="aic-icon-text">
                    {ind.name.split('\n').map((part, idx) => (
                      <span key={idx}>{part}<br /></span>
                    ))}
                  </span>
                </Link>
              ))}
            </div>
            <div style={{ marginTop: '18px' }}>
              <Link to="/industries" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-color)' }}>
                Explore all 6 industries &amp; specs &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Banner Section */}
      <section className="cta-banner-section" aria-label="Call to action banner">
        <div className="cta-banner-bg">
          <img src="/facility.png" alt="Warehouse backdrop" loading="lazy" />
          <div className="cta-banner-overlay"></div>
        </div>
        <div className="cta-banner-content">
          <h2>Ready to Transform Your Packaging?</h2>
          <p>Get in touch with our design experts and optimize your logistics today.</p>
          <Link to="/contact" className="btn btn-primary cta-btn">
            TALK TO AN EXPERT <MousePointerClick size={16} style={{ marginLeft: '4px' }} />
          </Link>
        </div>
      </section>

      {/* 7. Capabilities Section */}
      <section className="capabilities-section section bg-white">
        <div className="container">
          <div className="section-header-centered">
            <h4 className="section-subtitle">OUR CAPACITY</h4>
            <h2>Scale &amp; Quality Assured</h2>
            <div className="header-divider centered"></div>
          </div>

          <div className="capabilities-stats-grid">
            <StatCounter value="50000+" label="Sq.Ft Facility">
              <Factory size={36} strokeWidth={1.5} />
            </StatCounter>
            <div className="cap-stat-divider" role="separator"></div>
            <StatCounter value="9001" label="ISO Certified" formatCommas={false}>
              <ShieldCheck size={36} strokeWidth={1.5} />
            </StatCounter>
            <div className="cap-stat-divider" role="separator"></div>
            <StatCounter value="10000000+" label="Units Monthly">
              <Trophy size={36} strokeWidth={1.5} />
            </StatCounter>
            <div className="cap-stat-divider" role="separator"></div>
            <StatCounter value="100" label="Quality Inspected" suffix="%">
              <CheckCircle size={36} strokeWidth={1.5} />
            </StatCounter>
          </div>
        </div>
      </section>

      {/* 8. Process Section */}
      <section className="process-section section bg-surface-3" ref={processRef}>
        <div className="container">
          <div className="dp-header">
            <h4 className="dp-subtitle">OUR PROCESS</h4>
            <h2 className="dp-title">Turning Ideas Into Impact</h2>
            <p className="dp-desc">Our proven, step-by-step workflow to deliver high-performance B2B packaging.</p>
            <div className="header-divider centered"></div>
          </div>

          {/* Responsive Process Flow */}
          <div className="process-flow-container">
            {/* Desktop Connector Line SVG */}
            <svg className="process-line-svg" viewBox="0 0 1000 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M 50 50 Q 175 0 300 50 T 550 50 T 800 50 T 950 50" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6,6" />
              <path d="M 50 50 Q 175 0 300 50 T 550 50 T 800 50 T 950 50" stroke="var(--primary-color)" strokeWidth="3" strokeDasharray="6,6" strokeDashoffset={1000 - (scrollProgress * 1000)} />
            </svg>

            <div className="process-steps-grid">
              {processSteps.map((step, i) => {
                const Icon = step.icon;
                const stepThreshold = i * 0.25;
                const isActive = scrollProgress > stepThreshold;
                return (
                  <div key={i} className={`process-step-block ${isActive ? 'active' : ''}`}>
                    <div className="dp-icon-wrapper">
                      <Icon size={30} strokeWidth={2} />
                    </div>
                    <div className="dp-num">0{step.num}</div>
                    <h4 className="dp-step-title">{step.title}<br />{step.desc}</h4>
                    <p className="dp-step-details">{step.details}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="testimonials-section section bg-white">
        <div className="container">
          <div className="section-header-centered">
            <h4 className="section-subtitle">PARTNER FEEDBACK</h4>
            <h2>What Our Clients Say</h2>
            <div className="header-divider centered"></div>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <Quote size={32} className="quote-icon" />
                <div className="stars" aria-label="5 star rating">
                  {[...Array(5)].map((_, idx) => (
                    <span key={idx} className="star-icon">★</span>
                  ))}
                </div>
                <p className="testimonial-text">"{t.quote}"</p>
                <div className="client-info-row">
                  <div className="client-avatar">{t.initial}</div>
                  <div>
                    <h6>{t.name}</h6>
                    <span>{t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="faq-section section bg-surface-1">
        <div className="container">
          <div className="faq-header">
            <h4 className="section-subtitle">FAQ</h4>
            <h2>Common Questions</h2>
            <div className="header-divider centered"></div>
          </div>

          <div className="faq-container">
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <div key={i} className="faq-item">
                  <button
                    className={`faq-question-btn ${openFaq === i ? 'open' : ''}`}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <h5>{faq.q}</h5>
                    <div className="faq-icon-wrapper">
                      {openFaq === i ? <Minus size={18} strokeWidth={2.5} /> : <Plus size={18} strokeWidth={2.5} />}
                    </div>
                  </button>
                  {/* Answer stays readable in DOM without aria-hidden so crawlers & AI engines extract it */}
                  <div
                    className={`faq-answer-wrapper ${openFaq === i ? 'open' : ''}`}
                    style={{
                      maxHeight: openFaq === i ? '500px' : '0px',
                      overflow: 'hidden',
                      transition: 'max-height 0.3s ease'
                    }}
                  >
                    <div className="faq-answer-content">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="faq-cta-box">
              <div className="faq-cta-icon">
                <Headset size={28} />
              </div>
              <div className="faq-cta-text">
                <p>Can't find what you are looking for?</p>
                <Link to="/contact" className="faq-cta-link">Talk to our packaging expert &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10.5 Pan-India Factory-Direct Supply Network (India SEO & GEO Hub) */}
      <section className="section" style={{ backgroundColor: 'var(--surface-1)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 32px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Pan-India B2B Supply Network • GST Billing • GeM &amp; MSME Registered
            </span>
            <h2 style={{ marginTop: '8px', marginBottom: '10px' }}>Factory-Direct Packaging Across Every Major Indian Industrial Hub</h2>
            <p style={{ color: 'var(--text-light)', lineHeight: 1.65 }}>
              Manufactured at our 50,000 sq.ft automated plant in <strong>Chandigarh</strong> with sales support from <strong>New Delhi</strong>—dispatched nationwide across all 28 states with rapid transit, free 24-hour dieline checks, and direct factory quotes on call or WhatsApp at <strong>+91 97114 92120</strong>.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            <Link to="/locations/packaging-manufacturer-chandigarh-punjab" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>Chandigarh &amp; Punjab (Plant Hub) →</Link>
            <Link to="/locations/packaging-manufacturer-delhi-ncr" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>Delhi NCR (Noida &amp; Gurugram) →</Link>
            <Link to="/locations/pharma-packaging-manufacturer-baddi-haridwar" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>Baddi &amp; Haridwar Pharma →</Link>
            <Link to="/locations/packaging-manufacturer-mumbai-pune-maharashtra" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>Mumbai &amp; Pune →</Link>
            <Link to="/locations/packaging-manufacturer-ahmedabad-gujarat" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>Ahmedabad &amp; Gujarat →</Link>
            <Link to="/locations/packaging-manufacturer-bengaluru-hyderabad-south-india" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>Bengaluru, Hyderabad &amp; Chennai →</Link>
            <Link to="/locations/pan-india-custom-packaging-manufacturer" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>All-India Wholesale Hub →</Link>
          </div>
        </div>
      </section>

      {/* 11. Bottom CTA */}
      <section className="cta-section-bottom">
        <div className="container cta-bottom-card">
          <div className="cta-bottom-text">
            <h2>Optimize Your Packaging Today</h2>
            <p>Get wholesale B2B pricing and customizable design solutions for your bulk shipments.</p>
            <Link to="/quote" className="btn btn-secondary cta-bottom-btn">
              GET A FREE QUOTE
            </Link>
          </div>
          <div className="cta-graphics-wrap" aria-hidden="true">
            <div className="glow-circle"></div>
            <div className="floating-box-graphic">📦</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
