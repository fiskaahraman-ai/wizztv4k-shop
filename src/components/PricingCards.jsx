'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import { activePlans, screenOptions, fmt, perMonth, planName, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconCheck } from './Icons';

// The 1/2/3-screens switch re-keys the cards inside a React <ViewTransition>, so the prices cross-fade
// where the browser supports view transitions and simply swap everywhere else.
const Swap = ViewTransition || Fragment;

const base3 = (screens) => activePlans.find((p) => p.months === 3).prices[screens];

export default function PricingCards({ idPrefix = 'plans', defaultScreens = 1 }) {
  const [screens, setScreens] = useState(defaultScreens);
  const choose = (n) => startTransition(() => setScreens(n));

  return (
    <div className="wz-plans">
      <div className="wz-switch-row">
        <p className="wz-switch-label" id={`${idPrefix}-label`}>Screens playing at the same time</p>
        <div className="wz-switch" role="radiogroup" aria-labelledby={`${idPrefix}-label`}>
          {screenOptions.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={screens === n}
              className={`wz-switch-opt${screens === n ? ' wz-on' : ''}`}
              onClick={() => choose(n)}
            >
              {n} {n === 1 ? 'screen' : 'screens'}
            </button>
          ))}
        </div>
      </div>

      <Swap key={screens} {...(ViewTransition ? { default: 'auto' } : {})}>
        <div className="wz-plan-grid">
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = base3(screens) * (p.months / 3);
            const saving = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const discountSave = screens === 2 ? (p.prices[1] * 2 - price) : 0;
            const msg = `Hello WizzTV, I would like the ${p.months}-month plan for ${screens} ${screens === 1 ? 'screen' : 'screens'} (${fmt(price)}).`;
            return (
              <article key={p.id} className={`wz-plan${p.recommended ? ' wz-pick' : ''}`}>
                <div className="wz-plan-head">
                  <h3>{planName(p.months)}</h3>
                  {p.recommended && <span className="wz-badge">Best value</span>}
                </div>
                <p className="wz-plan-price"><span>{fmt(price)}</span> for the term</p>
                <p className="wz-plan-month">{perMonth(price, p.months)} a month, 4K included</p>
                <p className="wz-plan-note">
                  {saving > 0 ? `Save ${saving}% on the 3-month price` : 'Shortest term, 4K included'}
                  {discountSave > 0 ? `. Second screen at 10% off: you save ${fmt(discountSave)}` : ''}
                </p>
                <ul className="wz-plan-list">
                  <li><IconCheck width={18} height={18} />{screens} {screens === 1 ? 'screen' : 'screens'} at once</li>
                  {included.map((t) => (
                    <li key={t}><IconCheck width={18} height={18} />{t}</li>
                  ))}
                </ul>
                <a className={p.recommended ? 'wz-btn wz-btn--wa' : 'wz-btn wz-btn--ghost'} href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Get started with the ${p.months}-month plan`}>Get started</a>
              </article>
            );
          })}
        </div>
      </Swap>
    </div>
  );
}
