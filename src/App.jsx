import { DEMO_SERVING as s } from './servingData'

function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 4.5c-2.8 2.2-4.2 5.4-3.8 8.6 2.4-1.1 4.6-1.1 7 0 .5-3.2-.8-6.4-3.2-8.6z"
        fill="#1aa89c"
      />
      <path
        d="M9.2 9.2c-2.6 2.6-3.4 6.2-2.2 9.2 2.6-1.6 4.8-1.4 7.2-.2-1.6-3.2-2.2-6.4-5-9z"
        fill="#0e8f86"
      />
      <path
        d="M22.8 9.2c2.6 2.6 3.4 6.2 2.2 9.2-2.6-1.6-4.8-1.4-7.2-.2 1.6-3.2 2.2-6.4 5-9z"
        fill="#6bc4bb"
      />
      <circle cx="16" cy="18.5" r="5.2" fill="#0e8f86" />
      <path d="M16 15.6v5.8M13.1 18.5h5.8" stroke="#fffcf7" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M7.5 26c3.2-2.2 7-3.2 8.5-3.2S21.3 23.8 24.5 26"
        stroke="#c4a35a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <BrandMark />
          </div>
          <div>
            <div className="brand-name">
              Nutri<span>x</span>
            </div>
            <div className="brand-tagline">Fuel to heal</div>
            <div className="brand-sub">Demo · current tray</div>
          </div>
        </div>
      </header>

      <main className="main">
        <article className="panel card">
          <p className="eyebrow">Serving now · {s.mealSlot}</p>
          <h1>{s.patientName}</h1>

          <dl className="meta">
            <div>
              <dt>Bed no</dt>
              <dd className="meta-big">{s.bed}</dd>
            </div>
            <div>
              <dt>Ward no</dt>
              <dd className="meta-big">{s.ward}</dd>
            </div>
            <div className="dabba">
              <dt>Dabba no</dt>
              <dd className="meta-dabba">{s.dabbaNumber}</dd>
            </div>
            <div className="dx">
              <dt>Diagnosis</dt>
              <dd>{s.diagnosis}</dd>
            </div>
          </dl>

          <p className="sheet-meta">
            {s.dietCategory} · {s.servedAt}
          </p>

          <table className="portion-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Portion</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {s.food.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>
                    <strong>{item.grams} g</strong>
                  </td>
                  <td className="muted">{item.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </main>
    </div>
  )
}
