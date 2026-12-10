import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { PROCESS_STAGES } from '../data/kayaData';

export function ProcessPage() {
  return (
    <>
      <PageMeta
        title="Process | Kaya"
        description="Overview of Kaya's four-stage tyre pyrolysis workflow: preparation, oxygen-limited thermal processing, separation, and dispatch."
      />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '760px' }}>
            <span className="eyebrow">Material Recovery Workflow</span>
            <h1 style={{ marginTop: '0.75rem' }}>How end-of-life tyres are processed</h1>
            <p style={{ marginTop: '1.1rem', fontSize: '1.0625rem' }}>
              Tyre pyrolysis thermally decomposes rubber polymers in a controlled, oxygen-limited
              environment to recover condensable oil and solid carbonaceous char. Below is the
              four-stage operational overview; Kaya-specific equipment, operating parameters, and
              yields are marked as placeholders until confirmed.
            </p>
          </div>
        </div>
      </section>

      {/* Static accessible process diagram */}
      <section className="section-sm section-bordered bg-surface">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Process Flow Diagram</span>
            <div className="grid-4" style={{ marginTop: '1.25rem' }}>
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="panel"
                  style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
                >
                  <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 500 }}>
                    STAGE {stage.step}
                  </span>
                  <h2 style={{ fontSize: '1.15rem' }}>{stage.title}</h2>
                  <p style={{ fontSize: '0.9rem' }}>{stage.summary}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Stage Breakdown */}
      <section className="section section-bordered">
        <div className="container-narrow">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delayMs={idx * 50}>
                <article className="panel">
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.85rem' }}>
                    <span className="mono" style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 500 }}>
                      {stage.step}
                    </span>
                    <h2>{stage.title}</h2>
                  </div>
                  <p style={{ marginTop: '0.85rem' }}>{stage.details}</p>
                  <div style={{ marginTop: '1rem' }}>
                    <span className="placeholder-tag">{stage.placeholder}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/quality" className="btn btn-secondary">
              View Quality &amp; Operations
            </Link>
            <Link to="/contact" className="btn btn-primary">
              Request technical information <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

