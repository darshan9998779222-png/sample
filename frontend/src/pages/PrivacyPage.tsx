import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function PrivacyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Notice | Kaya"
        description="Privacy notice placeholder for Kaya commercial inquiry submissions."
      />
      <section className="section">
        <div className="container-narrow">
          <span className="eyebrow">Legal</span>
          <h1 style={{ marginTop: '0.75rem' }}>Privacy Notice</h1>
          <div className="panel" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p>
              Information submitted through Kaya’s inquiry form (such as name, company, work email,
              phone number, and product requirements) is collected solely to evaluate and respond to
              commercial or technical requests.
            </p>
            <p style={{ color: 'var(--placeholder-text)' }}>
              [Placeholder: Full Kaya legal entity name, data controller contact email, retention
              period, and applicable regional data protection terms — To be inserted by Kaya.]
            </p>
            <div>
              <Link to="/contact" className="btn btn-secondary btn-sm">
                Return to Contact form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

