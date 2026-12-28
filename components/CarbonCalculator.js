'use client';
import { useState } from 'react';

// Rough estimate using the Sustainable Web Design model, version 3:
// 0.81 kWh per GB transferred and 442 g CO2 per kWh (global average).
const yearlyKg = (mb, views) => (mb / 1000) * views * 12 * 0.81 * 442 / 1000;
const show = (kg) => `${Math.round(kg).toLocaleString('en-IN')} kg CO₂`;

export default function CarbonCalculator() {
  const [mb, setMb] = useState(2);
  const [views, setViews] = useState(10000);
  const now = yearlyKg(mb, views);
  const lighter = yearlyKg(mb / 2, views);

  return (
    <aside className="calc" aria-labelledby="calc-title">
      <h2 id="calc-title">How much carbon does your website use?</h2>
      <p>Lighter pages load faster and use less energy. Drag to try it.</p>
      <label htmlFor="mb">Page size: <strong>{mb} MB</strong></label>
      <input id="mb" type="range" min="0.5" max="8" step="0.5" value={mb} onChange={(e) => setMb(Number(e.target.value))} />
      <label htmlFor="views">Page views a month: <strong>{views.toLocaleString('en-IN')}</strong></label>
      <input id="views" type="range" min="1000" max="100000" step="1000" value={views} onChange={(e) => setViews(Number(e.target.value))} />
      {[['Your page, per year', now], ['At half the size', lighter]].map(([label, value]) => (
        <div className="bar" key={label}>
          <span>{label}</span><span>{show(value)}</span>
          <i style={{ width: `${(value / now) * 100}%` }} />
        </div>
      ))}
      <p className="verdict" aria-live="polite">You could save about {show(now - lighter)} a year.</p>
      <small>A rough estimate from the Sustainable Web Design model (version 3). Real figures vary with hosting and caching.</small>
    </aside>
  );
}
