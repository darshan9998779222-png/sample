import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/products/pyrolysis-oil', label: 'Pyrolysis Oil' },
  { to: '/products/recovered-carbon-black', label: 'Recovered Carbon Black' },
  { to: '/process', label: 'Process' },
  { to: '/quality', label: 'Quality & Operations' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="Kaya home">
            <img
              src="/kaya-logo.png"
              alt="Kaya logo"
              className="brand-logo"
              width={676}
              height={496}
            />
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                aria-current={pathname === item.to ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="btn btn-primary btn-sm">
              Request a quote
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div id="mobile-navigation" className="mobile-drawer">
            <nav className="mobile-nav-list" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="mobile-nav-link"
                  aria-current={pathname === item.to ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '0.85rem' }}>
                Request a quote
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" style={{ flex: 1 }}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <img
                src="/kaya-logo.png"
                alt="Kaya logo"
                className="brand-logo"
                style={{ height: '54px' }}
                width={676}
                height={496}
                loading="lazy"
              />
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', maxWidth: '34ch' }}>
                Industrial recovery of tyre pyrolysis oil and recovered carbon black from end-of-life tyres.
              </p>
            </div>

            <div>
              <h2 className="footer-heading">Products</h2>
              <ul className="footer-links">
                <li>
                  <Link to="/products/pyrolysis-oil" className="footer-link">
                    Tyre Pyrolysis Oil (TPO)
                  </Link>
                </li>
                <li>
                  <Link to="/products/recovered-carbon-black" className="footer-link">
                    Recovered Carbon Black (rCB)
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="footer-link">
                    Request a quote
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Operations</h2>
              <ul className="footer-links">
                <li>
                  <Link to="/process" className="footer-link">
                    Pyrolysis Process
                  </Link>
                </li>
                <li>
                  <Link to="/quality" className="footer-link">
                    Quality &amp; Operations
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="footer-link">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="footer-link">
                    About Kaya
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Legal &amp; Contact</h2>
              <ul className="footer-links">
                <li>
                  <Link to="/contact" className="footer-link">
                    Commercial Inquiries
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="footer-link">
                    Privacy Notice
                  </Link>
                </li>
                <li>
                  <a href="mailto:kayamanufacturers@gmail.com" className="footer-link">
                    kayamanufacturers@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Kaya Manufacturers. All rights reserved.</span>
            <span className="mono" style={{ fontSize: '0.8rem' }}>
              Kaya Manufacturers &bull; kayamanufacturers@gmail.com
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

