import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';

const QUALITY_TOPICS = [
  {
    title: 'Product Consistency & Lot Sampling',
    body: 'Consistent industrial supply depends on controlled feedstock preparation and systematic sampling of each production lot prior to release.',
    placeholder: '[Placeholder: Kaya lot size definition, sampling frequency & retention sample policy]',
  },
  {
    title: 'Laboratory Testing & Methods',
    body: 'Key physical and chemical parameters for tyre pyrolysis oil and recovered carbon black are verified against agreed analytical standards.',
    placeholder: '[Placeholder: In-house lab capabilities & accredited third-party testing partners]',
  },
  {
    title: 'Traceability & Documentation',
    body: 'Batch identification links dispatched containers or tankers back to production records and analytical results.',
    placeholder: '[Placeholder: Batch numbering format, Certificate of Analysis (CoA) & chain-of-custody records]',
  },
  {
    title: 'Safe Handling & Operating Practices',
    body: 'Hydrocarbon liquids and fine carbonaceous powders require appropriate containment, ventilation, grounding, and personal protective equipment during storage and transfer.',
    placeholder: '[Placeholder: Kaya Safety Data Sheets (SDS), storage guidelines & site EHS procedures]',
  },
];

const DOCUMENT_PLACEHOLDERS = [
  { name: 'Tyre Pyrolysis Oil — Safety Data Sheet (SDS)', status: '[Pending upload by Kaya]' },
  { name: 'Recovered Carbon Black — Safety Data Sheet (SDS)', status: '[Pending upload by Kaya]' },
  { name: 'Sample Certificate of Analysis (CoA) Template', status: '[Pending upload by Kaya]' },
  { name: 'Quality / Environmental Management Certificates', status: '[Pending verification & upload]' },
];

export function QualityPage() {
  return (
    <>
      <PageMeta
        title="Quality & Operations | Kaya"
        description="Product consistency, testing, traceability, safe handling, and documentation placeholders for Kaya."
      />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '760px' }}>
            <span className="eyebrow">Quality &amp; Operations</span>
            <h1 style={{ marginTop: '0.75rem' }}>Testing, traceability, and safe handling</h1>
            <p style={{ marginTop: '1.1rem', fontSize: '1.0625rem' }}>
              Industrial buyers require predictable material properties and clear safety documentation.
              Only practices, test methods, and certificates confirmed by Kaya are listed below;
              unconfirmed items remain marked as placeholders.
            </p>
          </div>
        </div>
      </section>

      <section className="section-sm section-bordered bg-surface">
        <div className="container">
          <Reveal>
            <div className="grid-2">
              {QUALITY_TOPICS.map((item) => (
                <article key={item.title} className="panel">
                  <h2 style={{ fontSize: '1.3rem' }}>{item.title}</h2>
                  <p style={{ marginTop: '0.7rem', fontSize: '0.95rem' }}>{item.body}</p>
                  <div style={{ marginTop: '1rem' }}>
                    <span className="placeholder-tag">{item.placeholder}</span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div style={{ marginBottom: '1.75rem' }}>
              <span className="eyebrow">Documentation Library</span>
              <h2 style={{ marginTop: '0.5rem' }}>Certificates, SDS &amp; analytical records</h2>
            </div>

            <div className="table-wrap">
              <table className="spec-table">
                <caption className="sr-only">Documentation placeholders</caption>
                <thead>
                  <tr>
                    <th scope="col">Document</th>
                    <th scope="col">Availability</th>
                  </tr>
                </thead>
                <tbody>
                  {DOCUMENT_PLACEHOLDERS.map((doc) => (
                    <tr key={doc.name}>
                      <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{doc.name}</td>
                      <td>
                        <span className="placeholder-tag">{doc.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <Link to="/contact" className="btn btn-primary">
                Request SDS or sample documentation <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

