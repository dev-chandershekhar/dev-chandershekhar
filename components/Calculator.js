'use client';
import { useState } from 'react';

const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

export default function Calculator() {
  const [months, setMonths] = useState(12);
  const rent = 4000, price = 90000, upkeep = 500; // example figures only
  const renting = rent * months;
  const buying = price + upkeep * months;
  const max = Math.max(renting, buying);
  const verdict = renting < buying ? 'Renting costs less.' : renting > buying ? 'Buying costs less.' : 'They cost the same.';

  return (
    <aside className="calc" aria-labelledby="calc-title">
      <h2 id="calc-title">Rent or buy a test instrument?</h2>
      <p>A tiny version of the calculators I build. Drag to try it.</p>
      <label htmlFor="months">I need it for <strong>{months} {months === 1 ? 'month' : 'months'}</strong></label>
      <input id="months" type="range" min="1" max="48" value={months} onChange={(e) => setMonths(Number(e.target.value))} />
      {[['Rent', renting], ['Buy', buying]].map(([label, value]) => (
        <div className="bar" key={label}>
          <span>{label}</span><span>{money(value)}</span>
          <i style={{ width: `${(value / max) * 100}%` }} />
        </div>
      ))}
      <p className="verdict" aria-live="polite">{verdict}</p>
      <small>Example: rent ₹4,000 a month, or buy for ₹90,000 with ₹500 monthly upkeep.</small>
    </aside>
  );
}
