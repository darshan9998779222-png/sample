import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type MaterialFocus = 'feedstock' | 'oil' | 'rcb';

/**
 * Restrained material-state transition showing how end-of-life tyre rubber
 * is converted into tyre pyrolysis oil and recovered carbon black,
 * without depicting animated machinery or simulated production lines.
 */
export function MaterialTransformation() {
  const [focus, setFocus] = useState<MaterialFocus>('feedstock');

  return (
    <div className="panel" aria-label="Material recovery overview">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <span className="eyebrow">Material Conversion</span>
          <h3 style={{ marginTop: '0.35rem' }}>From end-of-life tyre rubber to two industrial fractions</h3>
        </div>
        <div role="tablist" aria-label="Select material stage" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {(
            [
              { id: 'feedstock', label: '1. Tyre Feedstock' },
              { id: 'oil', label: '2. Pyrolysis Oil' },
              { id: 'rcb', label: '3. Recovered Carbon Black' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={focus === tab.id}
              onClick={() => setFocus(tab.id)}
              className={`btn btn-sm ${focus === tab.id ? 'btn-primary' : 'btn-ghost'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="transform-grid">
        <div
          className={`transform-node ${focus === 'feedstock' ? 'is-active' : ''}`}
          onMouseEnter={() => setFocus('feedstock')}
        >
          <div className="material-swatch" style={{ height: '180px', backgroundColor: '#ffffff' }}>
            <img
              src="/input-fraction.jpg"
              alt="Prepared end-of-life tyre rubber granules"
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />
          </div>
          <div style={{ marginTop: '1rem' }}>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              INPUT FRACTION
            </span>
            <h4 style={{ marginTop: '0.25rem', fontSize: '1.05rem' }}>Prepared End-of-Life Tyres</h4>
            <p style={{ marginTop: '0.4rem', fontSize: '0.9rem' }}>
              Elastomer-rich tyre rubber prepared for oxygen-limited thermal decomposition.
            </p>
          </div>
        </div>

        <div className="transform-connector" aria-hidden="true">
          <div className="connector-line" />
          <span
            className="mono"
            style={{
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              textAlign: 'center',
            }}
          >
            Thermal
            <br />
            Separation
          </span>
          <div className="connector-line" />
        </div>

        <div className="grid-2" style={{ gap: '1rem' }}>
          <div
            className={`transform-node ${focus === 'oil' ? 'is-active' : ''}`}
            onMouseEnter={() => setFocus('oil')}
          >
            <div className="material-swatch" style={{ height: '180px', backgroundColor: '#ffffff' }}>
              <img
                src="/pyrolysis-oil.jpg"
                alt="Tyre Pyrolysis Oil (TPO) sample beaker"
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              />
            </div>
            <div style={{ marginTop: '0.85rem' }}>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                LIQUID FRACTION
              </span>
              <h4 style={{ marginTop: '0.2rem', fontSize: '1rem' }}>Tyre Pyrolysis Oil (TPO)</h4>
              <p style={{ marginTop: '0.35rem', fontSize: '0.875rem' }}>
                Condensed hydrocarbon liquid evaluated for industrial fuel or refinery feedstock applications.
              </p>
              <Link
                to="/products/pyrolysis-oil"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  marginTop: '0.65rem',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'var(--accent)',
                }}
              >
                Product specs <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div
            className={`transform-node ${focus === 'rcb' ? 'is-active' : ''}`}
            onMouseEnter={() => setFocus('rcb')}
          >
            <div className="material-swatch" style={{ height: '180px', backgroundColor: '#ffffff' }}>
              <img
                src="/recovered-carbon-black.jpg"
                alt="Recovered Carbon Black (rCB) conditioned granules"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
            </div>
            <div style={{ marginTop: '0.85rem' }}>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                SOLID FRACTION
              </span>
              <h4 style={{ marginTop: '0.2rem', fontSize: '1rem' }}>Recovered Carbon Black (rCB)</h4>
              <p style={{ marginTop: '0.35rem', fontSize: '0.875rem' }}>
                Conditioned carbonaceous powder or pellets for buyer-tested rubber, plastics, or pigment formulations.
              </p>
              <Link
                to="/products/recovered-carbon-black"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  marginTop: '0.65rem',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'var(--accent)',
                }}
              >
                Product specs <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

