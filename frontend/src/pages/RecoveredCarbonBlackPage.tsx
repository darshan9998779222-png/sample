import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { LogisticsGrid, SpecTable } from '../components/SpecTable';
import { RCB_LOGISTICS, RCB_SPECS } from '../data/kayaData';

export function RecoveredCarbonBlackPage() {
  return (
    <>
      <PageMeta
        title="Recovered Carbon Black (rCB) | Kaya"
        description="Overview, editable specification placeholders, packaging, and commercial inquiry for Kaya recovered carbon black."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="eyebrow">Product 02</span>
              <h1 style={{ marginTop: '0.75rem' }}>Recovered Carbon Black (rCB)</h1>
              <p style={{ marginTop: '1.1rem', fontSize: '1.0625rem' }}>
                Recovered carbon black is the solid carbonaceous material obtained from the thermal
                decomposition of end-of-life tyres after separation and post-processing. Because rCB
                reflects the blend of carbon black grades and inorganic fillers present in tyre rubber,
                it is not a direct one-to-one substitute for virgin furnace carbon black; instead, buyers
                evaluate it within specific formulations and performance targets.
              </p>
              <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/contact?product=recovered-carbon-black" className="btn btn-primary">
                  Request a quote for Recovered Carbon Black <ArrowRight size={16} />
                </Link>
                <Link to="/quality" className="btn btn-secondary">
                  Quality &amp; SDS documentation
                </Link>
              </div>
            </div>

            <div className="panel" style={{ padding: '1.5rem' }}>
              <div className="material-swatch" style={{ height: 'auto', aspectRatio: '1024 / 683', backgroundColor: '#ffffff' }}>
                <img
                  src="/recovered-carbon-black.jpg"
                  alt="Recovered Carbon Black (rCB) conditioned granules"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                />
              </div>
              <p className="mono" style={{ marginTop: '0.85rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                RECOVERED CARBON BLACK (rCB) — CONDITIONED CARBONACEOUS SOLID
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm section-bordered bg-surface">
        <div className="container">
          <Reveal>
            <div style={{ maxWidth: '680px', marginBottom: '2rem' }}>
              <span className="eyebrow">Potential Applications</span>
              <h2 style={{ marginTop: '0.5rem' }}>Formulation-tested industrial uses</h2>
              <p style={{ marginTop: '0.65rem' }}>
                Performance depends on particle size, ash content, dispersion, and compound requirements.
                Buyers conduct laboratory and plant trials to determine suitable loading levels.
              </p>
            </div>
          </Reveal>

          <div className="grid-3">
            <div className="panel">
              <h3>Industrial Rubber Goods</h3>
              <p style={{ marginTop: '0.6rem', fontSize: '0.9375rem' }}>
                Evaluated as a partial reinforcing or semi-reinforcing filler in hoses, belts, mats,
                extruded profiles, and moulded rubber components.
              </p>
            </div>
            <div className="panel">
              <h3>Plastics &amp; Masterbatch</h3>
              <p style={{ marginTop: '0.6rem', fontSize: '0.9375rem' }}>
                Tested by compounders as a black pigment or filler in polyolefin and engineering polymer
                applications where target mechanical properties allow.
              </p>
            </div>
            <div className="panel">
              <h3>Coatings &amp; Construction</h3>
              <p style={{ marginTop: '0.6rem', fontSize: '0.9375rem' }}>
                Assessed for tinting strength, UV shielding, or filler utility in industrial coatings,
                bitumen, and ink formulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div style={{ marginBottom: '1.75rem' }}>
              <span className="eyebrow">Technical Parameters</span>
              <h2 style={{ marginTop: '0.5rem' }}>Specification fields (editable placeholders)</h2>
              <p style={{ marginTop: '0.6rem', maxWidth: '68ch' }}>
                Confirmed values, tolerances, and test standards will be published by Kaya once finalized.
              </p>
            </div>
            <SpecTable caption="Recovered Carbon Black specification placeholders" rows={RCB_SPECS} />
          </Reveal>
        </div>
      </section>

      <section className="section-sm section-bordered bg-surface">
        <div className="container">
          <Reveal>
            <div style={{ marginBottom: '1.75rem' }}>
              <span className="eyebrow">Commercial &amp; Logistics</span>
              <h2 style={{ marginTop: '0.5rem' }}>Packaging, MOQ, samples &amp; documentation</h2>
            </div>
            <LogisticsGrid items={RCB_LOGISTICS} />
            <div style={{ marginTop: '2rem' }}>
              <Link to="/contact?product=recovered-carbon-black" className="btn btn-primary">
                Inquire about Recovered Carbon Black <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

