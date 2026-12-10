import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { MaterialTransformation } from '../components/MaterialTransformation';
import { COMPANY_FACTS } from '../data/kayaData';

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Kaya — Tyre Pyrolysis Oil & Recovered Carbon Black"
        description="Kaya recovers tyre pyrolysis oil and recovered carbon black from end-of-life tyres for industrial evaluation and supply."
      />

      {/* Hero */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '780px' }}>
            <span className="eyebrow">End-of-Life Tyre Recovery</span>
            <h1 style={{ marginTop: '0.85rem' }}>
              Recovering industrial oil and carbon black from end-of-life tyres.
            </h1>
            <p style={{ marginTop: '1.25rem', fontSize: '1.125rem', maxWidth: '62ch' }}>
              Kaya processes end-of-life tyres through thermal pyrolysis to supply two core industrial
              outputs: tyre pyrolysis oil (TPO) and recovered carbon black (rCB), subject to buyer
              evaluation and agreed technical specifications.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '2rem' }}>
              <Link to="/products/pyrolysis-oil" className="btn btn-primary">
                Explore pyrolysis oil <ArrowRight size={16} />
              </Link>
              <Link to="/products/recovered-carbon-black" className="btn btn-secondary">
                Explore recovered carbon black
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Material Transformation Visual */}
      <section className="section-sm">
        <div className="container">
          <Reveal>
            <MaterialTransformation />
          </Reveal>
        </div>
      </section>

      {/* Core Products */}
      <section className="section section-bordered bg-surface">
        <div className="container">
          <Reveal>
            <div style={{ maxWidth: '640px', marginBottom: '2.5rem' }}>
              <span className="eyebrow">Core Products</span>
              <h2 style={{ marginTop: '0.6rem' }}>Two recovered material streams</h2>
              <p style={{ marginTop: '0.75rem' }}>
                Both outputs are supplied for industrial buyer testing, qualification, and commercial
                offtake against agreed lot specifications.
              </p>
            </div>
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <article className="panel panel-interactive" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="material-swatch" style={{ height: 'auto', aspectRatio: '4 / 3', backgroundColor: '#ffffff' }}>
                  <img
                    src="/pyrolysis-oil.jpg"
                    alt="Tyre Pyrolysis Oil (TPO) sample beaker"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                  />
                </div>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: '1.5rem' }}>
                  PRODUCT 01 / LIQUID HYDROCARBON
                </span>
                <h3 style={{ marginTop: '0.4rem', fontSize: '1.4rem' }}>Tyre Pyrolysis Oil (TPO)</h3>
                <p style={{ marginTop: '0.75rem', flex: 1 }}>
                  A dark, hydrocarbon-rich liquid condensed from tyre pyrolysis vapours. Evaluated by
                  industrial buyers as a heating fuel, blending component, or refinery feedstock depending
                  on regional regulations and agreed specifications.
                </p>
                <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <Link to="/products/pyrolysis-oil" className="btn btn-primary btn-sm">
                    Explore pyrolysis oil <ArrowRight size={15} />
                  </Link>
                  <Link to="/contact?product=tyre-pyrolysis-oil" className="btn btn-ghost btn-sm">
                    Inquire about TPO
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delayMs={90}>
              <article className="panel panel-interactive" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="material-swatch" style={{ height: 'auto', aspectRatio: '4 / 3', backgroundColor: '#ffffff' }}>
                  <img
                    src="/recovered-carbon-black.jpg"
                    alt="Recovered Carbon Black (rCB) conditioned granules"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                  />
                </div>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: '1.5rem' }}>
                  PRODUCT 02 / SOLID CARBONACEOUS FRACTION
                </span>
                <h3 style={{ marginTop: '0.4rem', fontSize: '1.4rem' }}>Recovered Carbon Black (rCB)</h3>
                <p style={{ marginTop: '0.75rem', flex: 1 }}>
                  A fine carbonaceous material recovered from tyre char and conditioned for industrial use.
                  Evaluated by compounders and manufacturers for rubber goods, plastics, coatings, or
                  pigment applications based on formulation trials.
                </p>
                <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <Link to="/products/recovered-carbon-black" className="btn btn-primary btn-sm">
                    Explore recovered carbon black <ArrowRight size={15} />
                  </Link>
                  <Link to="/contact?product=recovered-carbon-black" className="btn btn-ghost btn-sm">
                    Inquire about rCB
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company Facts */}
      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <span className="eyebrow">Operations Snapshot</span>
                <h2 style={{ marginTop: '0.6rem' }}>Verified company facts &amp; pending details</h2>
              </div>
              <Link to="/about" className="btn btn-ghost btn-sm">
                About Kaya <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="grid-4">
            {COMPANY_FACTS.map((fact) => (
              <div key={fact.label} className="panel" style={{ padding: '1.5rem' }}>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {fact.label}
                </span>
                <p
                  style={{
                    marginTop: '0.65rem',
                    fontSize: '0.95rem',
                    fontWeight: fact.isPlaceholder ? 400 : 500,
                    color: fact.isPlaceholder ? 'var(--placeholder-text)' : 'var(--text-primary)',
                  }}
                >
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

