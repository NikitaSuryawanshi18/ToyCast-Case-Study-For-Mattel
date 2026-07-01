import React, { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell, ReferenceLine } from 'recharts';
import { ALL_PROPERTIES, OWNED_PRE, LICENSED_PRE, POST_RELEASE, IP_TYPES, CONFIDENCE, SIGNAL_DEFINITIONS, computeOverallScore } from './data';

// ─── Shared UI ────────────────────────────────────────────────────────────────

function ConfidenceBadge({ level }) {
  const c = CONFIDENCE[level];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 99, fontSize: 10, fontWeight: 700, letterSpacing: '0.04em', color: c.color, background: c.bg, fontFamily: 'var(--font-display)', whiteSpace: 'nowrap' }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.color, display: 'inline-block' }} />
      {c.label}
    </span>
  );
}

function IPTypeBadge({ type }) {
  const isOwned = type === IP_TYPES.OWNED;
  return (
    <span style={{ padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 700, letterSpacing: '0.04em', color: isOwned ? 'var(--owned)' : 'var(--licensed)', background: isOwned ? 'var(--owned-bg)' : 'var(--licensed-bg)', fontFamily: 'var(--font-display)', whiteSpace: 'nowrap' }}>
      {type.toUpperCase()}
    </span>
  );
}

function ScoreRing({ score, size = 56 }) {
  const c = score >= 75 ? 'var(--high)' : score >= 55 ? 'var(--medium)' : score >= 38 ? 'var(--watch)' : 'var(--risk)';
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: `conic-gradient(${c} ${score * 3.6}deg, var(--border) 0deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <div style={{ width: size - 10, height: size - 10, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: size > 50 ? 14 : 11, fontWeight: 800, color: c, fontFamily: 'var(--font-display)' }}>{score}</span>
      </div>
    </div>
  );
}

function SignalBar({ label, value, color }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 11, color: 'var(--text-2)' }}>{label}</span>
        <span style={{ fontSize: 11, fontWeight: 700, color, fontFamily: 'var(--font-display)' }}>{value}</span>
      </div>
      <div style={{ height: 6, borderRadius: 99, background: 'var(--border)', overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 99, transition: 'width 0.6s ease' }} />
      </div>
    </div>
  );
}

function Card({ children, style = {} }) {
  return <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '20px 22px', ...style }}>{children}</div>;
}

function SectionLabel({ children }) {
  return <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'var(--font-display)', marginBottom: 12 }}>{children}</div>;
}

// ─── Signal Legend Button ─────────────────────────────────────────────────────

function SignalLegend() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(o => !o)} style={{ position: 'fixed', bottom: 28, right: 28, width: 44, height: 44, borderRadius: '50%', background: 'var(--amber)', border: 'none', cursor: 'pointer', boxShadow: '0 4px 20px rgba(245,158,11,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, transition: 'transform 0.15s' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
        <span style={{ color: '#000', fontSize: 18, fontWeight: 800, fontFamily: 'var(--font-display)' }}>?</span>
      </button>
      {open && (
        <div style={{ position: 'fixed', bottom: 84, right: 28, width: 380, maxWidth: 'calc(100vw - 40px)', maxHeight: 'calc(100vh - 120px)', background: 'var(--surface)', borderRadius: 14, boxShadow: '0 8px 40px rgba(0,0,0,0.4)', border: '1px solid var(--border)', zIndex: 200, overflow: 'hidden', display: 'flex', flexDirection: 'column', animation: 'fadeUp 0.2s ease' }}>
          <div style={{ background: 'var(--amber)', padding: '14px 18px', flexShrink: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#000', fontFamily: 'var(--font-display)' }}>How ToyCast Scores Properties</div>
            <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.6)', marginTop: 2 }}>Four signals, one forecast</div>
          </div>
          <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto', flex: 1 }}>
            {SIGNAL_DEFINITIONS.map((s, i) => (
              <div key={s.key}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--amber-soft)', border: '1px solid var(--amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 10, fontWeight: 800, color: 'var(--amber)', fontFamily: 'var(--font-display)' }}>{i + 1}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>{s.label}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-3)', marginLeft: 'auto' }}>
                    {s.key === 'culturalMomentum' ? '30% weight' : s.key === 'demographicReach' ? '25% weight' : s.key === 'franchiseDepth' ? '25% weight' : '20% weight'}
                  </span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-2)', lineHeight: 1.7, paddingLeft: 28 }}>{s.description}</p>
              </div>
            ))}
            <div style={{ padding: '10px 12px', borderRadius: 8, background: 'var(--amber-soft)', border: '1px solid var(--amber-mid)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--amber)', fontFamily: 'var(--font-display)', marginBottom: 4 }}>Confidence Levels</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {[['75 to 100', 'High Confidence', 'var(--high)'], ['55 to 74', 'Medium Confidence', 'var(--medium)'], ['38 to 54', 'Watch', 'var(--watch)'], ['0 to 37', 'Risk', 'var(--risk)']].map(([range, label, color]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 11, color: 'var(--text-2)' }}>{range}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ padding: '10px 18px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
            <button onClick={() => setOpen(false)} style={{ fontSize: 12, fontWeight: 600, color: 'var(--amber)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-display)' }}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Property Detail Panel ────────────────────────────────────────────────────

function PropertyPanel({ property, onClose }) {
  if (!property) return null;
  const isReleased = property.stage === 'Released';
  const quarters = ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6"];
  const buzzData = property.buzzTrajectory.map((v, i) => ({ q: quarters[i], v }));
  const radarData = [
    { signal: 'Cultural', value: property.culturalMomentum },
    { signal: 'Demographic', value: property.demographicReach },
    { signal: 'Franchise', value: property.franchiseDepth },
    { signal: 'Toy Conv.', value: property.toyConversion },
  ];
  const c = CONFIDENCE[property.confidence];
  const signalColor = (val) => val >= 75 ? 'var(--high)' : val >= 55 ? 'var(--medium)' : val >= 38 ? 'var(--watch)' : 'var(--risk)';

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex' }} onClick={onClose}>
      <div style={{ flex: 1, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
      <div onClick={e => e.stopPropagation()} style={{ width: 540, background: 'var(--surface)', overflowY: 'auto', boxShadow: '-8px 0 40px rgba(0,0,0,0.4)', animation: 'fadeUp 0.25s ease', borderLeft: '1px solid var(--border)' }}>
        <div style={{ padding: '24px 26px 18px', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'var(--surface)', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1, paddingRight: 16 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                <IPTypeBadge type={property.ipType} />
                <ConfidenceBadge level={property.confidence} />
                <span style={{ padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 600, color: 'var(--text-3)', background: 'var(--surface2)', fontFamily: 'var(--font-display)' }}>{property.genre}</span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', lineHeight: 1.3 }}>{property.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>Target: {property.targetAge} · Release: {property.releaseQuarter}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <ScoreRing score={property.overallScore} size={64} />
              <button onClick={onClose} style={{ background: 'var(--surface2)', border: 'none', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, color: 'var(--text-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>x</button>
            </div>
          </div>
        </div>

        <div style={{ padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 22 }}>

          {/* Signal scores */}
          <div>
            <SectionLabel>Signal Breakdown</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <SignalBar label="Cultural Momentum" value={property.culturalMomentum} color={signalColor(property.culturalMomentum)} />
              <SignalBar label="Demographic Reach" value={property.demographicReach} color={signalColor(property.demographicReach)} />
              <SignalBar label="Franchise Depth" value={property.franchiseDepth} color={signalColor(property.franchiseDepth)} />
              <SignalBar label="Toy Conversion Rate" value={property.toyConversion} color={signalColor(property.toyConversion)} />
            </div>
          </div>

          {/* Radar */}
          <div>
            <SectionLabel>Signal Radar</SectionLabel>
            <ResponsiveContainer width="100%" height={180}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="signal" tick={{ fontSize: 10, fill: 'var(--text-2)', fontFamily: 'var(--font-body)' }} />
                <Radar dataKey="value" stroke="var(--amber)" fill="var(--amber)" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Buzz trajectory */}
          <div>
            <SectionLabel>Pre-Release Buzz Trajectory (Simulated)</SectionLabel>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={buzzData} margin={{ top: 4, right: 4, bottom: 4, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="q" tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} width={28} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="v" stroke="var(--amber)" strokeWidth={2.5} dot={{ r: 3, fill: 'var(--amber)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Demand scenarios OR actual vs forecast */}
          {!isReleased ? (
            <div>
              <SectionLabel>Demand Scenarios (Units, Millions)</SectionLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
                {[
                  { label: 'Conservative', value: property.demandScenarios.low, color: 'var(--risk)' },
                  { label: 'Base Case', value: property.demandScenarios.mid, color: 'var(--medium)', recommended: true },
                  { label: 'Optimistic', value: property.demandScenarios.high, color: 'var(--high)' },
                ].map(s => (
                  <div key={s.label} style={{ padding: '14px 12px', borderRadius: 10, background: 'var(--surface2)', border: `1.5px solid ${s.recommended ? 'var(--amber)' : 'var(--border)'}`, textAlign: 'center' }}>
                    {s.recommended && <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--amber)', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Recommended</div>}
                    <div style={{ fontSize: 22, fontWeight: 800, color: s.color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{s.value}M</div>
                    <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '12px 14px', borderRadius: 8, background: 'var(--amber-soft)', border: '1px solid var(--amber-mid)' }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--amber)', fontFamily: 'var(--font-display)', marginBottom: 4 }}>Recommended SKU Mix</div>
                <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.7 }}>{property.recommendedSkuMix}</p>
              </div>
              {property.riskFlags && property.riskFlags.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--risk)', fontFamily: 'var(--font-display)', marginBottom: 6 }}>RISK FLAGS</div>
                  {property.riskFlags.map((flag, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 5 }}>
                      <span style={{ color: 'var(--risk)', fontSize: 11, flexShrink: 0 }}>!</span>
                      <span style={{ fontSize: 11, color: 'var(--text-2)', lineHeight: 1.6 }}>{flag}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <SectionLabel>Forecast vs Actual</SectionLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
                {[
                  { label: 'Forecasted (Mid)', value: `${property.forecastedDemand.mid}M`, color: 'var(--medium)' },
                  { label: 'Actual Demand', value: `${property.actualDemand}M`, color: property.actualDemand >= property.forecastedDemand.mid ? 'var(--high)' : 'var(--risk)' },
                  { label: 'Forecast Accuracy', value: `${property.forecastAccuracy}%`, color: property.forecastAccuracy >= 85 ? 'var(--high)' : property.forecastAccuracy >= 70 ? 'var(--watch)' : 'var(--risk)' },
                ].map(s => (
                  <div key={s.label} style={{ padding: '14px 12px', borderRadius: 10, background: 'var(--surface2)', border: '1px solid var(--border)', textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: s.color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '12px 14px', borderRadius: 8, background: 'var(--surface2)', border: '1px solid var(--border)', marginBottom: 12 }}>
                <SectionLabel>Post-Release Sales Trajectory (Units M, Simulated)</SectionLabel>
                <ResponsiveContainer width="100%" height={100}>
                  <LineChart data={property.postReleaseSales.map((v, i) => ({ m: `M${i + 1}`, v }))} margin={{ top: 4, right: 4, bottom: 4, left: 0 }}>
                    <XAxis dataKey="m" tick={{ fontSize: 9, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} width={24} />
                    <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 11 }} />
                    <Line type="monotone" dataKey="v" stroke="var(--amber)" strokeWidth={2} dot={{ r: 2, fill: 'var(--amber)' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* AI insight */}
          <div style={{ background: 'var(--amber-soft)', borderRadius: 10, padding: '16px 18px', borderLeft: '3px solid var(--amber)' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--amber)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'var(--font-display)', marginBottom: 8 }}>
              {isReleased ? 'What We Learned' : 'Strategic Analysis'}
            </div>
            <p style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.8 }}>{isReleased ? property.lessonsLearned : property.insight}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Property Card ────────────────────────────────────────────────────────────

function PropertyCard({ property, onClick }) {
  const c = CONFIDENCE[property.confidence];
  return (
    <div onClick={() => onClick(property)} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '18px 20px', cursor: 'pointer', transition: 'all 0.15s', position: 'relative', overflow: 'hidden' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--amber)'; e.currentTarget.style.background = 'var(--surface2)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--surface)'; }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '3px', height: '100%', background: c.color }} />
      <div style={{ paddingLeft: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ flex: 1, paddingRight: 12 }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
              <IPTypeBadge type={property.ipType} />
              <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{property.genre}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', lineHeight: 1.3 }}>{property.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 3 }}>Release: {property.releaseQuarter} · Ages {property.targetAge}</div>
          </div>
          <ScoreRing score={property.overallScore} size={52} />
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          <ConfidenceBadge level={property.confidence} />
          {property.stage === 'Pre-Release' && (
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>Base: {property.demandScenarios?.mid}M units</span>
          )}
          {property.stage === 'Released' && (
            <span style={{ fontSize: 11, color: property.forecastAccuracy >= 85 ? 'var(--high)' : 'var(--watch)' }}>Accuracy: {property.forecastAccuracy}%</span>
          )}
        </div>
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {[
            { label: 'Cultural Momentum', value: property.culturalMomentum },
            { label: 'Franchise Depth', value: property.franchiseDepth },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 10, color: 'var(--text-3)', width: 130, flexShrink: 0 }}>{s.label}</span>
              <div style={{ flex: 1, height: 4, borderRadius: 99, background: 'var(--border)', overflow: 'hidden' }}>
                <div style={{ width: `${s.value}%`, height: '100%', background: s.value >= 75 ? 'var(--high)' : s.value >= 55 ? 'var(--medium)' : s.value >= 38 ? 'var(--watch)' : 'var(--risk)', borderRadius: 99 }} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-2)', fontFamily: 'var(--font-display)', width: 24, textAlign: 'right' }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Tab 1: Overview ──────────────────────────────────────────────────────────

function Overview({ onSelect }) {
  const preRelease = ALL_PROPERTIES.filter(p => p.stage === 'Pre-Release');
  const highConf = preRelease.filter(p => p.confidence === 'HIGH').length;
  const risk = preRelease.filter(p => p.confidence === 'RISK').length;
  const watch = preRelease.filter(p => p.confidence === 'WATCH').length;

  const barData = ALL_PROPERTIES.filter(p => p.stage === 'Pre-Release')
    .sort((a, b) => b.overallScore - a.overallScore)
    .map(p => ({
      name: p.name.length > 22 ? p.name.slice(0, 22) + '...' : p.name,
      score: p.overallScore,
      fill: CONFIDENCE[p.confidence].color,
      property: p,
    }));

  const headline = (() => {
    if (highConf >= 3) return `${highConf} properties in the pipeline have high forecast confidence. ${risk > 0 ? `${risk} carry significant demand risk and should be approached conservatively.` : 'No high-risk properties in the current slate.'}`;
    return `The current pipeline is mixed. ${highConf} high-confidence properties anchor the slate. ${watch + risk} require careful production planning.`;
  })();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ background: 'linear-gradient(135deg, var(--surface) 0%, var(--bg2) 100%)', borderRadius: 'var(--radius)', padding: '24px 28px', border: '1px solid var(--border)', borderLeft: '3px solid var(--amber)' }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'var(--font-display)', color: 'var(--amber)', marginBottom: 10 }}>Pipeline Intelligence</div>
        <p style={{ fontSize: 17, fontWeight: 700, fontFamily: 'var(--font-display)', lineHeight: 1.5, color: 'var(--text)', maxWidth: 700 }}>{headline}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {[
          { label: 'Properties in Pipeline', value: preRelease.length, color: 'var(--text)', sub: 'Pre-release' },
          { label: 'High Confidence', value: highConf, color: 'var(--high)', sub: 'Invest aggressively' },
          { label: 'Watch List', value: watch, color: 'var(--watch)', sub: 'Plan conservatively' },
          { label: 'High Risk', value: risk, color: 'var(--risk)', sub: 'Minimum viable production' },
        ].map((k, i) => (
          <div key={k.label} className={`fade-up fade-up-${i + 1}`} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '18px 20px', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'var(--font-display)', marginBottom: 10 }}>{k.label}</div>
            <div style={{ fontSize: 40, fontWeight: 800, color: k.color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 6 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <Card>
        <SectionLabel>All Properties Ranked by Forecast Score</SectionLabel>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={barData} layout="vertical" margin={{ left: 10, right: 30, top: 4, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-2)', fontFamily: 'var(--font-body)' }} axisLine={false} tickLine={false} width={155} />
            <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12, color: 'var(--text)' }} labelStyle={{ color: 'var(--text-2)' }} itemStyle={{ color: 'var(--text)' }} formatter={(v) => [`Score: ${v}`, 'Forecast Score']} />
            <ReferenceLine x={75} stroke="var(--high)" strokeDasharray="4 4" strokeWidth={1} />
            <ReferenceLine x={55} stroke="var(--medium)" strokeDasharray="4 4" strokeWidth={1} />
            <ReferenceLine x={38} stroke="var(--watch)" strokeDasharray="4 4" strokeWidth={1} />
            <Bar dataKey="score" radius={[0, 4, 4, 0]}>
              {barData.map((entry, i) => <Cell key={i} fill={entry.fill} fillOpacity={0.85} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <p style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 8, fontStyle: 'italic' }}>Dashed lines indicate confidence thresholds: green (75) = High, blue (55) = Medium, amber (38) = Watch. Click any property card below for the full breakdown.</p>
      </Card>

      <div>
        <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 14 }}>Top Priority Properties</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
          {ALL_PROPERTIES.filter(p => p.stage === 'Pre-Release').sort((a, b) => b.overallScore - a.overallScore).slice(0, 4).map(p => (
            <PropertyCard key={p.id} property={p} onClick={onSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Tab 2: Owned IP ──────────────────────────────────────────────────────────

function OwnedIPTab({ onSelect }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ background: 'var(--owned-bg)', borderRadius: 10, padding: '14px 18px', borderLeft: '3px solid var(--owned)' }}>
        <p style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.8 }}>
          Owned IP properties are franchises Mattel controls outright: Barbie, Hot Wheels, Masters of the Universe, UNO, Matchbox, Polly Pocket. <strong>Mattel controls the creative timeline</strong> which reduces schedule risk, but Mattel also bears the full cost of entertainment development. Click any card for the full forecast breakdown.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
        {OWNED_PRE.sort((a, b) => b.overallScore - a.overallScore).map(p => (
          <PropertyCard key={p.id} property={p} onClick={onSelect} />
        ))}
      </div>
    </div>
  );
}

// ─── Tab 3: Licensed IP ───────────────────────────────────────────────────────

function LicensedIPTab({ onSelect }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ background: 'var(--licensed-bg)', borderRadius: 10, padding: '14px 18px', borderLeft: '3px solid var(--licensed)' }}>
        <p style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.8 }}>
          Licensed IP properties are franchises owned by third-party studios where Mattel holds the toy manufacturing and merchandising rights: TMNT, Minecraft, Jurassic World, WWE, KPop Demon Hunters, Peanuts. <strong>Mattel absorbs the full inventory risk</strong> if the entertainment release underperforms, making accurate demand forecasting especially critical here. Click any card for the full forecast breakdown.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
        {LICENSED_PRE.sort((a, b) => b.overallScore - a.overallScore).map(p => (
          <PropertyCard key={p.id} property={p} onClick={onSelect} />
        ))}
      </div>
    </div>
  );
}

// ─── Tab 4: Post-Release Tracker ──────────────────────────────────────────────

function PostReleaseTab({ onSelect }) {
  const avgAccuracy = Math.round(POST_RELEASE.reduce((a, b) => a + b.forecastAccuracy, 0) / POST_RELEASE.length);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ background: 'var(--surface)', borderRadius: 10, padding: '14px 18px', borderLeft: '3px solid var(--amber)', border: '1px solid var(--border)' }}>
        <p style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.8 }}>
          This tab closes the feedback loop. For properties that have already released, ToyCast compares what the model forecasted against what actually sold. <strong>Average forecast accuracy across completed releases: {avgAccuracy}%.</strong> Each case teaches the model something. Click any property to see what we learned and how it improves future forecasts.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
        {POST_RELEASE.map(p => {
          const c = CONFIDENCE[p.confidence];
          const accurate = p.forecastAccuracy >= 85;
          const overforecast = p.actualDemand < p.forecastedDemand.low;
          return (
            <div key={p.id} onClick={() => onSelect(p)} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '18px 20px', cursor: 'pointer', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--amber)'; e.currentTarget.style.background = 'var(--surface2)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--surface)'; }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                    <IPTypeBadge type={p.ipType} />
                    <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{p.releaseQuarter}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', lineHeight: 1.3 }}>{p.name}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-display)', color: accurate ? 'var(--high)' : p.forecastAccuracy >= 70 ? 'var(--watch)' : 'var(--risk)' }}>{p.forecastAccuracy}%</div>
                  <div style={{ fontSize: 10, color: 'var(--text-3)' }}>accuracy</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                <div style={{ padding: '8px 10px', borderRadius: 7, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 9, color: 'var(--text-3)', fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 2 }}>Forecasted</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--medium)', fontFamily: 'var(--font-display)' }}>{p.forecastedDemand.mid}M</div>
                </div>
                <div style={{ padding: '8px 10px', borderRadius: 7, background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 9, color: 'var(--text-3)', fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 2 }}>Actual</div>
                  <div style={{ fontSize: 16, fontWeight: 800, fontFamily: 'var(--font-display)', color: p.actualDemand >= p.forecastedDemand.mid ? 'var(--high)' : 'var(--risk)' }}>{p.actualDemand}M</div>
                </div>
              </div>
              <div style={{ padding: '8px 10px', borderRadius: 7, background: accurate ? 'var(--high-bg)' : overforecast ? 'var(--risk-bg)' : 'var(--watch-bg)', border: `1px solid ${accurate ? 'rgba(34,197,94,0.2)' : overforecast ? 'rgba(239,68,68,0.2)' : 'rgba(245,158,11,0.2)'}` }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: accurate ? 'var(--high)' : overforecast ? 'var(--risk)' : 'var(--watch)', lineHeight: 1.5 }}>
                  {accurate ? 'Strong forecast accuracy. Model performed well.' : overforecast ? 'Overforecast. Model was too optimistic — key lessons captured.' : 'Minor variance. Learnings applied to future forecasts.'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

const TABS = ['Overview', 'Owned IP', 'Licensed IP', 'Post-Release Tracker'];

export default function App() {
  const [tab, setTab] = useState('Overview');
  const [selected, setSelected] = useState(null);

  const tabMeta = {
    'Overview': { title: 'Pipeline Overview', sub: 'How confident is ToyCast in each property currently in the entertainment pipeline?' },
    'Owned IP': { title: 'Owned IP Properties', sub: 'Mattel-owned franchises: Barbie, Hot Wheels, Masters of the Universe, UNO, Matchbox, Polly Pocket.' },
    'Licensed IP': { title: 'Licensed IP Properties', sub: 'Third-party franchises where Mattel holds toy and merchandise rights.' },
    'Post-Release Tracker': { title: 'Post-Release Tracker', sub: 'How accurate were the forecasts? What did the model learn from completed releases?' },
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <header style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 62 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 34, height: 34, background: 'var(--amber)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#000', fontSize: 15, fontWeight: 800, fontFamily: 'var(--font-display)' }}>T</span>
            </div>
            <div>
              <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>ToyCast</span>
              <span style={{ fontSize: 11, color: 'var(--text-3)', marginLeft: 10, fontFamily: 'var(--font-display)' }}>Mattel Entertainment Demand Forecasting</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--amber)', display: 'inline-block', animation: 'pulse-dot 2s infinite' }} />
            <span style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-display)' }}>{ALL_PROPERTIES.filter(p => p.stage === 'Pre-Release').length} properties in pipeline</span>
          </div>
        </div>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px', width: '100%', display: 'flex', gap: 0 }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: '11px 20px', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-display)', background: tab === t ? 'var(--amber-soft)' : 'transparent', transition: 'all 0.15s', color: tab === t ? 'var(--amber)' : 'var(--text-3)', borderBottom: `2px solid ${tab === t ? 'var(--amber)' : 'transparent'}`, marginBottom: -1, whiteSpace: 'nowrap' }}>{t}</button>
          ))}
        </div>
      </header>

      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '28px 32px', width: '100%' }}>
        <div className="fade-up">
          <div style={{ marginBottom: 22 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text)' }}>{tabMeta[tab].title}</h2>
            <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 4 }}>{tabMeta[tab].sub}</p>
          </div>
          {tab === 'Overview' && <Overview onSelect={setSelected} />}
          {tab === 'Owned IP' && <OwnedIPTab onSelect={setSelected} />}
          {tab === 'Licensed IP' && <LicensedIPTab onSelect={setSelected} />}
          {tab === 'Post-Release Tracker' && <PostReleaseTab onSelect={setSelected} />}
        </div>
      </main>

      <PropertyPanel property={selected} onClose={() => setSelected(null)} />
      <SignalLegend />
    </div>
  );
}
