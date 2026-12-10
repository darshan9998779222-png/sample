import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { LogisticsGrid, SpecTable } from '../components/SpecTable';
import { TPO_LOGISTICS, TPO_SPECS } from '../data/kayaData';

export function PyrolysisOilPage() {
  return (
    <>
      <PageMeta
        title="Tyre Pyrolysis Oil (TPO) | Kaya"
        description="Overview, editable specification table, packaging, and commercial inquiry for Kaya tyre pyrolysis oil."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="eyebrow">Product 01</span>
              <h1 style={{ marginTop: '0.75rem' }}>Tyre Pyrolysis Oil (TPO)</h1>
              <p style={{ marginTop: '1.1rem', fontSize: '1.0625rem' }}>
                Tyre pyrolysis oil is the condensed liquid hydrocarbon fraction recovered during the
                oxygen-limited thermal decomposition of end-of-life tyres. Depending on buyer equipment,
                regulatory approvals, and agreed specifications, TPO is evaluated for industrial heating,
                energy recovery, or further refining and chemical feedstock processing.
              </p>
              <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/contact?product=tyre-pyrolysis-oil" className="btn btn-primary">
                  Request a quote for Tyre Pyrolysis Oil <ArrowRight size={16} />
                </Link>
                <Link to="/quality" className="btn btn-secondary">
                  Quality &amp; SDS documentation
                </Link>
              </div>
            </div>

            <div className="panel" style={{ padding: '1.5rem' }}>
              <div className="material-swatch" style={{ height: 'auto', aspectRatio: '1024 / 807', backgroundColor: '#ffffff' }}>
                <img
                  src="/pyrolysis-oil.jpg"
                  alt="Tyre Pyrolysis Oil (TPO) sample beaker"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>
              <p className="mono" style={{ marginTop: '0.85rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                TYRE PYROLYSIS OIL (TPO) — LIQUID HYDROCARBON FRACTION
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
              <h2 style={{ marginTop: '0.5rem' }}>Subject to buyer evaluation and local compliance</h2>
              <p style={{ marginTop: '0.65rem' }}>
                Suitability depends on each buyer’s burner, boiler, or upgrading process and applicable
                environmental or fuel standards.
              </p>
            </div>
          </Reveal>

          <div className="grid-3">
            <div className="panel">
              <h3>Industrial Thermal Fuel</h3>
              <p style={{ marginTop: '0.6rem', fontSize: '0.9375rem' }}>
                Evaluated for industrial furnaces, kilns, and boilers designed for heavy liquid fuels,
                subject to flash point, viscosity, and emissions limits.
              </p>
            </div>
            <div className="panel">
              <h3>Refining &amp; Upgrading Feedstock</h3>
              <p style={{ marginTop: '0.6rem', fontSize: '0.9375rem' }}>
                Assessed by downstream processors for distillation, hydrotreating, or chemical feedstock
                blending trials.
              </p>
            </div>
            <div className="panel">
              <h3>Energy &amp; Power Generation</h3>
              <p style={{ marginTop: '0.6rem', fontSize: '0.9375rem' }}>
                Considered for compatible stationary industrial combustion systems following technical
                qualification.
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
              <h2 style={{ marginTop: '0.5rem' }}>Specification table (editable placeholders)</h2>
              <p style={{ marginTop: '0.6rem', maxWidth: '68ch' }}>
                Confirmed laboratory ranges and test methods will be populated by Kaya prior to commercial
                release. Lot-specific Certificates of Analysis (CoA) apply to each dispatch.
              </p>
            </div>
            <SpecTable caption="Tyre Pyrolysis Oil specification placeholders" rows={TPO_SPECS} />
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
            <LogisticsGrid items={TPO_LOGISTICS} />
            <div style={{ marginTop: '2rem' }}>
              <Link to="/contact?product=tyre-pyrolysis-oil" className="btn btn-primary">
                Inquire about Tyre Pyrolysis Oil <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

