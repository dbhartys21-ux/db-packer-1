import { Link } from 'react-router-dom';
import { ArrowRight, Home as HomeIcon, Package, Globe, BookOpen } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const NotFound = () => {
  return (
    <div className="page-container" style={{ paddingTop: '130px', paddingBottom: '100px' }}>
      <SEOHead
        title="Page Not Found (404) | ADBPack"
        description="The packaging page you requested could not be found. Browse ADBPack's custom packaging catalog, industry solutions, global export desk, or request a quote."
        canonicalPath="/404"
        noindex={true}
      />
      <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-color)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Error 404
        </span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginTop: '8px', marginBottom: '16px' }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--text-light)', fontSize: '1.05rem', marginBottom: '36px' }}>
          The page you are looking for may have moved or no longer exists. Explore our ISO 9001:2015 custom packaging products, export corridors, or technical resources below.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">
            <HomeIcon size={17} style={{ marginRight: '6px' }} /> Back to Home
          </Link>
          <Link to="/products" className="btn btn-secondary">
            <Package size={17} style={{ marginRight: '6px' }} /> Products Catalog
          </Link>
          <Link to="/export" className="btn btn-secondary">
            <Globe size={17} style={{ marginRight: '6px' }} /> Global Export Desk
          </Link>
          <Link to="/resources" className="btn btn-secondary">
            <BookOpen size={17} style={{ marginRight: '6px' }} /> Guides &amp; CBM Calculator
          </Link>
          <Link to="/quote" className="btn btn-primary">
            Request a Quote <ArrowRight size={17} style={{ marginLeft: '6px' }} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
