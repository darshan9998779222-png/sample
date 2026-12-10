import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';

const ABOUT_BLOCKS = [
  {
    label: 'Company Story',
    title: 'Background & Founding',
    placeholder:
      '[Placeholder: Kaya founding story, mission in end-of-life tyre recovery, and key milestones — To be provided by Kaya]',
  },
  {
    label: 'Location & Facility',
    title: 'Site & Infrastructure',
    placeholder:
      '[Placeholder: Plant address, site footprint, feedstock intake capacity, and dispatch access — To be provided by Kaya]',
  },
  {
    label: 'Leadership & Operations Team',
    title: 'Key Personnel',
    placeholder:
      '[Placeholder: Leadership bios, plant management, and technical/quality leads — To be provided by Kaya]',
  },
  {
    label: 'Verified Credentials',
    title: 'Permits, Registrations & Standards',
    placeholder:
      '[Placeholder: Environmental permits, operating licenses, and third-party registrations — List only verified credentials]',
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About | Kaya"
        description="Learn about Kaya's approach to recovering tyre pyrolysis oil and recovered carbon black from end-of-life tyres."
      />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '760px' }}>
            <span className="eyebrow">About Kaya</span>
            <h1 style={{ marginTop: '0.75rem' }}>Focused on practical material recovery from end-of-life tyres</h1>
            <p style={{ marginTop: '1.1rem', fontSize: '1.0625rem' }}>
              Kaya is a tyre-pyrolysis company focused on converting end-of-life tyres into
              industrial tyre pyrolysis oil and recovered carbon black. Our commercial approach centers
              on transparent technical communication, lot-level documentation, and close coordination
              with industrial buyers during material evaluation.
            </p>
          </div>
        </div>
      </section>

      <section className="section-sm section-bordered bg-surface">
        <div className="container">
          <Reveal>
            <div className="grid-2">
              {ABOUT_BLOCKS.map((block) => (
                <article key={block.label} className="panel">
                  <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                    {block.label}
                  </span>
                  <h2 style={{ marginTop: '0.5rem', fontSize: '1.35rem' }}>{block.title}</h2>
                  <p style={{ marginTop: '0.85rem', color: 'var(--placeholder-text)' }}>{block.placeholder}</p>
                </article>
              ))}
            </div>
          </Reveal>

          <div style={{ marginTop: '2.5rem' }}>
            <Link to="/contact" className="btn btn-primary">
              Contact Kaya <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

