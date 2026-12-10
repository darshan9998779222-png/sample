import type { CommercialDetail, SpecRow } from '../data/kayaData';

export function SpecTable({ caption, rows }: { caption: string; rows: SpecRow[] }) {
  return (
    <div className="table-wrap">
      <table className="spec-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Parameter</th>
            <th scope="col">Unit</th>
            <th scope="col">Test Method</th>
            <th scope="col">Specification Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.parameter}>
              <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{row.parameter}</td>
              <td className="mono" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {row.unit}
              </td>
              <td style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{row.method}</td>
              <td>
                {row.isPlaceholder ? (
                  <span className="placeholder-tag">{row.value}</span>
                ) : (
                  <span className="mono">{row.value}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LogisticsGrid({ items }: { items: CommercialDetail[] }) {
  return (
    <div className="grid-2" style={{ gap: '1rem' }}>
      {items.map((item) => (
        <div
          key={item.label}
          className="panel"
          style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}
        >
          <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            {item.label}
          </span>
          {item.isPlaceholder ? (
            <p style={{ fontSize: '0.9rem', color: 'var(--placeholder-text)' }}>{item.value}</p>
          ) : (
            <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</p>
          )}
        </div>
      ))}
    </div>
  );
}

