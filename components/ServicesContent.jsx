/**
 * ServicesContent — full body of the Services page.
 * Sections (top → bottom):
 *   1) Page hero
 *   2) 5-step process (Spotify link → visual → Meta launch → redirect → algorithm reacts)
 *   3) Algorithm Wave explainer
 *   4) Visual examples carousel (ad visuals / videos / campaigns)
 *   5) Social proof — artists who worked with us
 *   6) CTA search bar (same as homepage)
 */

/* ─── PremiumEyebrow ───────────────────────────────────────────
 * Apple-style eyebrow — letter-by-letter fade+rise on mount.
 * Each character fades in with a tiny stagger (~22ms) so the
 * whole word lands in ~400-600ms total. Very subtle, never flashy.
 * Honors prefers-reduced-motion (falls back to instant show).
 * ──────────────────────────────────────────────────────────── */
function PremiumEyebrow({ children, delay = 80, color = '#FFB000' }) {
  const text = String(children);
  const [mounted, setMounted] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    if (mq && mq.matches) setReduced(true);
    const t = setTimeout(() => setMounted(true), 40);
    return () => clearTimeout(t);
  }, []);

  // When reduced motion is on: show instantly, no stagger
  if (reduced) {
    return (
      <div style={{
        color, fontSize: '11px', fontWeight: 700,
        letterSpacing: '0.22em', textTransform: 'uppercase',
        marginBottom: '20px', fontFamily: "'JetBrains Mono', monospace",
        display: 'inline-block',
      }}>
        {text}
      </div>
    );
  }

  return (
    <div style={{
      color, fontSize: '11px', fontWeight: 700,
      letterSpacing: '0.22em', textTransform: 'uppercase',
      marginBottom: '20px', fontFamily: "'JetBrains Mono', monospace",
      display: 'inline-block',
      whiteSpace: 'nowrap',
    }}>
      {text.split('').map((ch, i) => (
        <span key={i} style={{
          display: 'inline-block',
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(6px)',
          transition: `opacity 520ms cubic-bezier(0.16,1,0.3,1) ${delay + i * 22}ms, transform 520ms cubic-bezier(0.16,1,0.3,1) ${delay + i * 22}ms`,
          whiteSpace: ch === ' ' ? 'pre' : 'normal',
        }}>{ch}</span>
      ))}
    </div>
  );
}

/* ─── Step row ───────────────────────────────────────────────── */
function ServiceStep({ n, title, body, points, mobile, side = 'left', accent, children }) {
  return (
    <FadeIn delay={side === 'right' ? 60 : 0}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : '96px 1fr minmax(200px, 320px)',
        gap: mobile ? '20px' : '40px',
        alignItems: 'start',
        padding: mobile ? '40px 0' : '64px 0',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        {/* Step number */}
        <div style={{
          fontSize: mobile ? '56px' : 'clamp(56px, 6.5vw, 84px)',
          fontWeight: 800,
          letterSpacing: '-0.05em', lineHeight: 1,
          background: 'linear-gradient(135deg, rgba(255,138,0,0.3), rgba(255,176,0,0.12))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          {String(n).padStart(2, '0')}
        </div>

        {/* Title + body */}
        <div>
          <h3 style={{
            fontSize: mobile ? '26px' : 'clamp(26px, 3.2vw, 38px)',
            fontWeight: 800, letterSpacing: '-0.035em',
            color: '#F8F5F0', margin: '0 0 14px', lineHeight: 1.1,
          }}>
            {title}
          </h3>
          <p style={{
            color: '#B8AFA3', fontSize: mobile ? '15px' : '16px',
            lineHeight: 1.65, letterSpacing: '-0.01em',
            margin: 0, maxWidth: '540px',
          }}>{body}</p>

          {points && (
            <ul style={{
              listStyle: 'none', padding: 0, margin: '20px 0 0',
              display: 'flex', flexDirection: 'column', gap: '8px',
            }}>
              {points.map(p => (
                <li key={p} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FFD166', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '-0.01em' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#FFB000', flexShrink: 0 }} />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right-side visual (optional, per step) */}
        <div>{children}</div>
      </div>
    </FadeIn>
  );
}

/* Little visual gadgets for each step (cheap but on-brand) ─────── */
function VisualLinkChip() {
  return (
    <div style={{
      background: 'rgba(5,4,3,0.7)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '12px', padding: '14px 16px',
      display: 'flex', alignItems: 'center', gap: '12px',
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '12px',
    }}>
      <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#1DB954', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 7.2c-2.4-1.4-6.3-1.6-8.6-0.9M11 9.4c-2-1.2-5.1-1.5-7.5-0.8M10.2 11.5c-1.6-1-4.1-1.2-6.2-0.7" stroke="white" strokeWidth="1.2" strokeLinecap="round"/><circle cx="8" cy="8" r="7" stroke="white" strokeWidth="0.8" fill="none"/></svg>
      </div>
      <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#B8AFA3' }}>
        open.spotify.com/track/…
      </div>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3.5l3.5 3.5L5 10.5" stroke="#FFB000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );
}

function VisualAdMockup({ label, video }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%', aspectRatio: '9/14',
      borderRadius: '16px', overflow: 'hidden',
      background: '#050403',
      border: '1px solid rgba(255,138,0,0.2)',
      boxShadow: '0 16px 48px rgba(0,0,0,0.45), 0 0 40px rgba(255,176,0,0.1)',
    }}>
      <video src={video || 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/MONA%20LISA%202.MP4'} autoPlay muted loop playsInline preload="metadata" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
      <div style={{ position:'absolute', top:10, left:10, display:'inline-flex', alignItems:'center', gap:6, background:'rgba(5,5,8,0.6)', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:100, padding:'4px 10px' }}>
        <div style={{ width:14, height:14, borderRadius:'50%', background:'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)' }} />
        <span style={{ color:'#F8F5F0', fontSize:9, fontWeight:700, letterSpacing:'0.06em' }}>aesthetics.records</span>
      </div>
      <div style={{ position:'absolute', bottom:10, left:10, right:10, display:'flex', alignItems:'center', justifyContent:'space-between', background:'rgba(5,5,8,0.55)', backdropFilter:'blur(8px)', borderRadius:8, padding:'6px 10px' }}>
        <span style={{ color:'#F8F5F0', fontSize:10, letterSpacing:'-0.01em' }}>{label || 'Listen on Spotify'}</span>
        <span style={{ background:'#F8F5F0', color:'#050403', fontSize:9, fontWeight:700, padding:'3px 7px', borderRadius:5 }}>Play</span>
      </div>
    </div>
  );
}

function VisualWaveForm() {
  // Decorative "wave" bars that animate subtly
  return (
    <div style={{
      background: 'rgba(5,4,3,0.7)',
      border: '1px solid rgba(255,138,0,0.2)',
      borderRadius: '14px', padding: '20px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ color: '#B8AFA3', fontSize: '10px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", marginBottom: '12px' }}>
        Algorithmic signal
      </div>
      <svg viewBox="0 0 200 70" style={{ width: '100%', height: 'auto', display: 'block' }}>
        <defs>
          <linearGradient id="wv" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#FF8A00"/>
            <stop offset="100%" stopColor="#FFB000"/>
          </linearGradient>
        </defs>
        {Array.from({ length: 40 }, (_, i) => {
          const h = 6 + Math.abs(Math.sin(i * 0.45)) * 40 + (i > 20 ? (i - 20) * 1.2 : 0);
          const y = (70 - h) / 2;
          return (
            <rect key={i} x={i * 5} y={y} width="3" height={h} rx="1.5" fill="url(#wv)"
              opacity={0.4 + (i / 60)}
            />
          );
        })}
      </svg>
      <div style={{ color: '#B8AFA3', fontSize: '11px', letterSpacing: '-0.01em', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
        28-day trend — post launch
      </div>
    </div>
  );
}

/* ─── Visual examples carousel ───────────────────────────────── */
const VISUAL_EXAMPLES = [
  { label: 'Reel ad', kind: 'Video', genre: 'Hip-Hop', video: 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/MONA%20LISA%202.MP4' },
  { label: 'Story ad', kind: 'Story', genre: 'Hip-Hop', video: 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/MONA%20LISA%203.MP4' },
  { label: 'Reel ad', kind: 'Video', genre: 'Alternative', video: 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/Video_Year3006_XOXOFeng_soundtrackforwhenclosuredoesnt_2026-04-22.mp4' },
  { label: 'Vertical', kind: 'Video', genre: 'Indie', video: 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/Video_Year3006_XOXOFeng_thisiswhatdeletingyour_2026-04-22.mp4' },
  { label: 'Reel ad', kind: 'Video', genre: 'Pop', video: 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/Video_Year3006_XOXOFeng_thisiswhatweneed_2026-04-22.mp4' },
  { label: 'Story ad', kind: 'Story', genre: 'R&B', video: 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/Video_Year3006_XOXOFeng_whoelsecantquitsomeone_2026-04-22.mp4' },
  { label: 'Vertical', kind: 'Video', genre: 'Electronic', video: 'https://aesthetics-media.b-cdn.net/ADS%20VISUALS/Video_Year3006_XOXOFeng_wrotethisafterlosingan_2026-04-22.mp4' },
];

function ExampleCard({ ex, mobile }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: mobile ? '220px' : '260px', flexShrink: 0,
        aspectRatio: '9/16',
        borderRadius: '18px',
        background: '#050403',
        border: '1px solid rgba(255,255,255,0.08)',
        position: 'relative', overflow: 'hidden',
        boxShadow: hover
          ? '0 32px 64px rgba(0,0,0,0.55), 0 0 60px rgba(255,176,0,0.18)'
          : '0 16px 40px rgba(0,0,0,0.4)',
        transform: hover ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'all 400ms cubic-bezier(0.16,1,0.3,1)',
        cursor: 'pointer',
      }}
    >
      <video src={ex.video} autoPlay muted loop playsInline preload="metadata" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />

      {/* Kind badge */}
      <div style={{
        position: 'absolute', top: '14px', left: '14px',
        color: '#F8F5F0', fontSize: '10px', fontWeight: 700,
        letterSpacing: '0.12em', textTransform: 'uppercase',
        fontFamily: "'JetBrains Mono', monospace",
        background: 'rgba(5,5,8,0.55)', backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.15)',
        padding: '4px 10px', borderRadius: '100px',
      }}>{ex.kind}</div>

      {/* Genre label */}
      <div style={{
        position: 'absolute', bottom: '14px', left: '14px', right: '14px',
        color: '#F8F5F0', fontSize: '14px', fontWeight: 700,
        letterSpacing: '-0.02em',
      }}>
        <div style={{ display:'inline-block', background:'rgba(5,5,8,0.55)', backdropFilter:'blur(8px)', padding:'6px 10px', borderRadius:8 }}>
          <div>{ex.label}</div>
          <div style={{ color: '#B8AFA3', fontSize: '11px', fontWeight: 500, marginTop: '2px', fontFamily: "'JetBrains Mono', monospace" }}>{ex.genre}</div>
        </div>
      </div>
    </div>
  );
}

function VisualsCarousel({ mobile }) {
  const scrollerRef = React.useRef(null);

  function scroll(dir) {
    const el = scrollerRef.current; if (!el) return;
    el.scrollBy({ left: dir * (mobile ? 220 : 280), behavior: 'smooth' });
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Arrows */}
      {!mobile && (
        <>
          <button onClick={() => scroll(-1)} style={{
            position: 'absolute', left: '-20px', top: '50%', transform: 'translateY(-50%)',
            zIndex: 3, width: '44px', height: '44px', borderRadius: '50%',
            background: 'rgba(5,4,3,0.9)', border: '1px solid rgba(255,255,255,0.08)',
            color: '#F8F5F0', cursor: 'pointer', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 200ms',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,176,0,0.4)'; e.currentTarget.style.background = 'rgba(11,8,6,0.9)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(5,4,3,0.9)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3.5L6 8l4 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button onClick={() => scroll(1)} style={{
            position: 'absolute', right: '-20px', top: '50%', transform: 'translateY(-50%)',
            zIndex: 3, width: '44px', height: '44px', borderRadius: '50%',
            background: 'rgba(5,4,3,0.9)', border: '1px solid rgba(255,255,255,0.08)',
            color: '#F8F5F0', cursor: 'pointer', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 200ms',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,176,0,0.4)'; e.currentTarget.style.background = 'rgba(11,8,6,0.9)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(5,4,3,0.9)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10 8l-4 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </>
      )}

      {/* Edge masks */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '60px', background: 'linear-gradient(to right, #050403, transparent)', zIndex: 2, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '60px', background: 'linear-gradient(to left, #050403, transparent)', zIndex: 2, pointerEvents: 'none' }} />

      <div ref={scrollerRef} style={{
        display: 'flex', gap: '18px',
        overflowX: 'auto', overflowY: 'hidden',
        padding: '24px 8px 36px',
        scrollSnapType: 'x mandatory',
        scrollbarWidth: 'none',
      }}>
        {VISUAL_EXAMPLES.map((ex, i) => (
          <div key={i} style={{ scrollSnapAlign: 'start' }}>
            <ExampleCard ex={ex} mobile={mobile} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Animated number for aggregate stats ─────────────────────── */
function AnimatedNumber({ value, suffix = '', duration = 1400, mobile }) {
  const [v, setV] = React.useState(0);
  const ref = React.useRef(null);
  const started = React.useRef(false);

  React.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setV(value * eased);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value, duration]);

  let display;
  if (value >= 1000 && value < 1000000) display = (v / 1000).toFixed(1).replace('.0', '') + 'K';
  else if (value >= 1000000) display = (v / 1000000).toFixed(0) + 'M';
  else display = v.toFixed(2).replace(/\.?0+$/, (m) => m.includes('.') ? m : '');

  if (suffix === '__thousands') display = Math.round(v).toLocaleString();
  if (suffix === '__cpc') display = '$' + v.toFixed(2);
  if (suffix === '__stars') display = v.toFixed(2);

  return (
    <span ref={ref} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      {display}{suffix.startsWith('__') ? '' : suffix}
    </span>
  );
}

/* ─── Main ServicesContent ───────────────────────────────────── */
function ServicesContent({ onSelect } = {}) {
  const w = useWindowWidth();
  const mobile = w < 768;
  const sectionPad = mobile ? '80px 20px' : '120px 48px';

  return (
    <>
      {/* HERO */}
      <section style={{
        position: 'relative', padding: mobile ? '130px 20px 60px' : '180px 48px 80px',
        maxWidth: '1100px', margin: '0 auto', textAlign: 'center',
      }}>
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px', pointerEvents: 'none',
          background: 'radial-gradient(ellipse 50% 50% at 50% 30%, rgba(255,176,0,0.08) 0%, transparent 70%)',
        }} />
        <FadeIn>
          {/* Premium eyebrow — letter-by-letter reveal on mount for Apple-style feel */}
          <PremiumEyebrow>The Winning Strategy</PremiumEyebrow>
          <h1 style={{
            fontSize: mobile ? 'clamp(40px,11vw,60px)' : 'clamp(56px,7vw,96px)',
            fontWeight: 800, letterSpacing: '-0.045em',
            lineHeight: 1.02, color: '#F8F5F0', margin: '0 0 24px',
          }}>
            From your Spotify link<br/>
            <span style={{ background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>to the algorithm.</span>
          </h1>
          <p style={{ color: '#B8AFA3', fontSize: mobile ? '15px' : '18px', letterSpacing: '-0.01em', lineHeight: 1.6, maxWidth: '620px', margin: '0 auto' }}>
            Five clear steps. One clean handoff. Here's exactly what happens once you book a campaign with us.
          </p>
        </FadeIn>
      </section>

      {/* PROCESS — 5 STEPS */}
      <section style={{ padding: sectionPad, maxWidth: '1100px', margin: '0 auto' }}>
        <ServiceStep
          n={1}
          mobile={mobile}
          title="Send us your Spotify link"
          body="That's all we need to get started. A single, an album, an artist profile — whatever you want to push. No creative brief, no long form."
          points={['Track · Album · Artist profile', 'No signup, no password', 'Reply within a few hours']}
        >
          <VisualLinkChip />
        </ServiceStep>

        <ServiceStep
          n={2}
          mobile={mobile}
          title="We design the visual"
          body="Our team builds the visual around your track — still images, vertical video, story formats — whatever converts best for your genre and target market. Shipped in 24–48 hours for your review."
          points={['Image · Video · Story formats', 'Genre-matched aesthetic', 'Revisions included']}
        >
          <VisualAdMockup label="Listen on Spotify" video="https://aesthetics-media.b-cdn.net/ADS%20VISUALS/MONA%20LISA%202.MP4" />
        </ServiceStep>

        <ServiceStep
          n={3}
          mobile={mobile}
          title="Launch through Meta Business Manager"
          body="The visual goes live as a paid ad across Instagram and Facebook. Precision targeting on genuine music fans in premium markets. Real budget, real placements, daily optimization."
          points={['Managed in Meta Business Manager', 'Lookalike + interest targeting', 'Daily bid & creative tuning']}
        >
          <div style={{
            background: 'rgba(5,4,3,0.7)', border: '1px solid rgba(255,138,0,0.2)',
            borderRadius: '14px', padding: '18px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '5px', background: 'linear-gradient(135deg, #1877F2, #833AB4, #FD1D1D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: 'white', fontSize: '12px' }}>M</div>
              <span style={{ color: '#F8F5F0', fontSize: '12px', fontWeight: 700, letterSpacing: '-0.01em' }}>Meta Ads Manager</span>
              <span style={{ marginLeft: 'auto', fontSize: '10px', color: '#4ADE80', fontFamily: "'JetBrains Mono', monospace" }}>● LIVE</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
              {[
                { k: 'Impr.',  v: '128.4k' },
                { k: 'CPC',    v: '$0.07' },
                { k: 'CTR',    v: '2.8%'  },
                { k: 'Spend',  v: '$197'  },
              ].map(x => (
                <div key={x.k} style={{ padding: '6px 10px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                  <div style={{ color: '#B8AFA3', fontSize: '9px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{x.k}</div>
                  <div style={{ color: '#F8F5F0', fontSize: '13px', fontWeight: 700 }}>{x.v}</div>
                </div>
              ))}
            </div>
          </div>
        </ServiceStep>

        <ServiceStep
          n={4}
          mobile={mobile}
          title="Listeners are redirected to your Spotify link"
          body="Every click goes straight to your track on Spotify. No landing page, no email capture, no friction. They click, they listen — and Spotify sees every one of those sessions."
          points={['One-click to Spotify', 'No detours, no capture forms', 'Tracked per-country per-day']}
        >
          <div style={{
            background: 'rgba(5,4,3,0.7)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '14px', padding: '18px',
            display: 'flex', flexDirection: 'column', gap: '12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: 'rgba(255,138,0,0.08)', borderRadius: '8px', border: '1px solid rgba(255,138,0,0.15)' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#FFB000" strokeWidth="1.2"/><path d="M7 4v3l2 1.5" stroke="#FFB000" strokeWidth="1.2" strokeLinecap="round"/></svg>
              <span style={{ color: '#FFD166', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace" }}>Ad clicked</span>
              <span style={{ marginLeft: 'auto', color: '#B8AFA3', fontSize: '10px', fontFamily: "'JetBrains Mono', monospace" }}>0.0s</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: 'rgba(29,185,84,0.08)', borderRadius: '8px', border: '1px solid rgba(29,185,84,0.2)' }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#1DB954" strokeWidth="1.2"/><path d="M12 7.2c-2.4-1.4-6.3-1.6-8.6-0.9" stroke="#1DB954" strokeWidth="1.1" strokeLinecap="round"/></svg>
              <span style={{ color: '#86efac', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace" }}>Spotify opened</span>
              <span style={{ marginLeft: 'auto', color: '#B8AFA3', fontSize: '10px', fontFamily: "'JetBrains Mono', monospace" }}>0.3s</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 3l8 5-8 5V3z" fill="#F8F5F0"/></svg>
              <span style={{ color: '#F8F5F0', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace" }}>Track plays</span>
              <span style={{ marginLeft: 'auto', color: '#B8AFA3', fontSize: '10px', fontFamily: "'JetBrains Mono', monospace" }}>0.8s</span>
            </div>
          </div>
        </ServiceStep>

        <ServiceStep
          n={5}
          mobile={mobile}
          title="Spotify's algorithm reacts"
          body="Saves, replays, full listens, follows. Each one is a signal Spotify counts. As those signals stack up, your track starts showing up in Discover Weekly, Release Radar, Radio — places you can't pay to be."
          points={['Saves, replays, follows counted', 'Feeds Discover Weekly & Radio', 'The wave keeps building after launch']}
        >
          <VisualWaveForm />
        </ServiceStep>
      </section>

      {/* ALGORITHM WAVE CONCEPT */}
      <section style={{
        padding: sectionPad,
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(11,8,6,0.8) 0%, #050403 70%)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Ambient wave rings */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          pointerEvents: 'none', opacity: 0.5,
        }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: `translate(-50%, -50%) scale(${i * 0.8})`,
              width: '400px', height: '400px', borderRadius: '50%',
              border: '1px solid rgba(255,176,0,0.12)',
            }} />
          ))}
        </div>

        <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <FadeIn>
            <div style={{ color: '#FFB000', fontSize: '11px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '24px', fontFamily: "'JetBrains Mono', monospace" }}>
              Understand this
            </div>
            <h2 style={{
              fontSize: mobile ? 'clamp(32px,9vw,48px)' : 'clamp(48px,6vw,80px)',
              fontWeight: 800, letterSpacing: '-0.04em',
              lineHeight: 1.02, color: '#F8F5F0', margin: '0 0 32px',
            }}>
              Ads don't just<br/>create streams.<br/>
              <span style={{ background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>They start a wave.</span>
            </h2>
            <p style={{ color: '#B8AFA3', fontSize: mobile ? '15px' : '17px', lineHeight: 1.7, letterSpacing: '-0.01em', margin: '0 auto 40px', maxWidth: '620px' }}>
              The streams we generate directly are only part of it. The real prize is the algorithmic wave that follows — Spotify reading real engagement signals and pushing your track into editorial, Discover Weekly, and Radio on its own. We won't promise timelines. But once the wave starts, it tends to keep building.
            </p>
          </FadeIn>

          <FadeIn delay={120}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)',
              gap: '14px', marginTop: '40px',
            }}>
              {[
                { t: 'Direct streams',       sub: 'from the ad itself' },
                { t: 'Wave begins',          sub: 'saves, replays, follows compound' },
                { t: 'Editorial pickup',     sub: 'Discover Weekly, Radio, Release Radar' },
              ].map((x, i) => (
                <div key={x.t} style={{
                  padding: '20px',
                  background: i === 1 ? 'rgba(255,138,0,0.08)' : 'rgba(5,4,3,0.6)',
                  border: `1px solid ${i === 1 ? 'rgba(255,176,0,0.25)' : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: '14px', textAlign: 'left',
                }}>
                  <div style={{ color: i === 1 ? '#FFB000' : '#B8AFA3', fontSize: '10px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace", marginBottom: '6px' }}>
                    Phase {i + 1}
                  </div>
                  <div style={{ color: '#F8F5F0', fontSize: '16px', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '4px' }}>{x.t}</div>
                  <div style={{ color: '#B8AFA3', fontSize: '12px', letterSpacing: '-0.01em' }}>{x.sub}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* VISUAL EXAMPLES CAROUSEL */}
      <section style={{ padding: sectionPad, maxWidth: '1200px', margin: '0 auto' }}>
        <FadeIn>
          <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ color: '#B8AFA3', fontSize: '11px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace" }}>
                Visual examples
              </div>
              <h2 style={{
                fontSize: mobile ? 'clamp(28px,8vw,40px)' : 'clamp(36px,4.5vw,56px)',
                fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
                color: '#F8F5F0', margin: 0, maxWidth: '640px',
              }}>
                What your ad looks like.
              </h2>
            </div>
            <p style={{ color: '#B8AFA3', fontSize: '14px', letterSpacing: '-0.01em', maxWidth: '340px', lineHeight: 1.55, margin: 0 }}>
              Every visual is built for the specific format — feed, story, reel — and matched to your genre. Tap through to see how different campaigns have looked.
            </p>
          </div>
        </FadeIn>
        <VisualsCarousel mobile={mobile} />
      </section>

      {/* AGGREGATE PICTURE — same layout as Results.html */}
      <section style={{
        padding: sectionPad,
        background: 'linear-gradient(180deg, #050403, #0B0806 50%, #050403)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: mobile ? 40 : 56 }}>
              <div style={{ color: '#B8AFA3', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 16, fontFamily: "'JetBrains Mono', monospace" }}>
                Since 2020
              </div>
              <h2 style={{ fontSize: mobile ? 'clamp(30px,8.5vw,42px)' : 'clamp(40px,5vw,64px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05, color: '#F8F5F0', margin: 0 }}>
                The aggregate picture.
              </h2>
            </div>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: mobile ? 10 : 14 }}>
            {[
              { value: 10421, suffix: '__thousands', label: 'campaigns run' },
              { value: 184,   suffix: 'M+',          label: 'paid impressions' },
              { value: 0.07,  suffix: '__cpc',       label: 'avg CPC in US' },
              { value: 4.95,  suffix: '__stars',     label: 'avg artist rating', trailing: ' \u2605' },
            ].map((x, i) => (
              <FadeIn key={x.label} delay={i * 60}>
                <div style={{
                  position: 'relative', overflow: 'hidden',
                  padding: mobile ? '22px 18px' : '32px 26px',
                  borderRadius: 18,
                  background: 'linear-gradient(180deg, rgba(5,4,3,0.85) 0%, rgba(5,4,3,0.7) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <div style={{
                    position: 'absolute', top: -40, right: -40, width: 140, height: 140,
                    background: 'radial-gradient(circle, rgba(255,176,0,0.18) 0%, transparent 70%)',
                    filter: 'blur(20px)', pointerEvents: 'none',
                  }} />
                  <div style={{
                    position: 'relative',
                    color: '#F8F5F0',
                    fontSize: mobile ? 28 : 46,
                    fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8,
                  }}>
                    <AnimatedNumber value={x.value} suffix={x.suffix} mobile={mobile} />
                    {x.trailing && <span style={{ color: '#FFB000' }}>{x.trailing}</span>}
                  </div>
                  <div style={{ position: 'relative', color: '#B8AFA3', fontSize: mobile ? 11 : 13, letterSpacing: '-0.01em' }}>
                    {x.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — reuses FaqItem and FAQS from Sections.jsx (loaded before this file) */}
      <section style={{
        padding: sectionPad,
        background: 'linear-gradient(180deg, #050403, #0B0806 50%, #050403)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: mobile ? 40 : 56 }}>
              <div style={{ color: '#B8AFA3', fontSize: '11px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace" }}>
                Frequently asked
              </div>
              <h2 style={{
                fontSize: mobile ? 'clamp(30px,8vw,42px)' : 'clamp(40px,5vw,60px)',
                fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
                color: '#F8F5F0', margin: '0 0 16px',
              }}>
                Questions, answered.
              </h2>
              <p style={{
                color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
                lineHeight: 1.6, letterSpacing: '-0.01em',
                margin: '0 auto', maxWidth: '560px',
              }}>
                Everything you need to know before launching your campaign.
              </p>
            </div>
          </FadeIn>
          {(window.FAQS_SERVICES || [
            { q: 'How does Meta Ads help the Spotify algorithm?', a: 'When real listeners discover your track through a targeted Meta ad and actually stream it — saves, replays, full listens — that reads to Spotify as authentic engagement. Those signals are what feeds Discover Weekly, Release Radar, and Radio.' },
            { q: 'Are these real streams from real people?', a: 'Yes. Every listener comes from a Meta ad targeted to real music fans in premium markets. No bots, no click farms, no stream exchanges — just ads, seen by people who choose to click through to your track.' },
            { q: 'Which countries do you target?', a: 'By default: USA, Canada, UK, Australia, New Zealand, Ireland, Germany. These markets combine strong royalty rates with heavy algorithmic signal weight. VIP campaigns can add Mexico, South Africa, LATAM and more.' },
            { q: 'How fast do I see results?', a: 'Most artists notice stream movement within 5–7 days of launch. Algorithmic pickups — Discover Weekly, Radio — tend to land 2–4 weeks after a successful campaign. We don\'t promise exact timelines; the algorithm moves on its own clock.' },
            { q: 'Do you guarantee streams or playlist adds?', a: 'No. What we guarantee is a professionally managed Meta Ads campaign with real spend behind it. Algorithmic outcomes depend on Spotify — we optimize everything that\'s in our control.' },
            { q: 'What do you need from me to start?', a: 'Your Spotify link (single, album, or artist profile) and a start date. That\'s it. We handle the visual, the targeting, the launch, and the daily optimization.' },
          ]).map(faq => (
            window.FaqItem
              ? React.createElement(window.FaqItem, { key: faq.q, faq })
              : null
          ))}
        </div>
      </section>

      {/* FINAL CTA — SEARCH BAR (reused identical) */}
      <CtaSearchSection
        eyebrow="Start your campaign"
        title="Find the track you want to promote."
        subtitle="Same search as the homepage. Pick a song or your artist profile to kick things off."
        mobile={mobile}
        onSelect={onSelect}
      />
    </>
  );
}

/**
 * CtaSearchSection — reusable CTA section with the same SearchBar.
 * Used at the bottom of Services + Results pages.
 */
function CtaSearchSection({ eyebrow, title, subtitle, mobile, onSelect }) {
  const w = useWindowWidth();
  const isMobile = mobile ?? w < 768;
  return (
    <section style={{
      padding: isMobile ? '100px 20px 120px' : '160px 48px 180px',
      position: 'relative', overflow: 'hidden',
      borderTop: '1px solid rgba(255,255,255,0.04)',
    }}>
      {/* Ambient */}
      <div style={{
        position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)',
        width: '900px', height: '500px', pointerEvents: 'none', maxWidth: '120vw',
        background: 'radial-gradient(ellipse 50% 50% at 50% 0%, rgba(255,176,0,0.1) 0%, rgba(255,138,0,0.06) 40%, transparent 70%)',
      }} />
      <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <FadeIn>
          <div style={{ color: '#FFB000', fontSize: '11px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '20px', fontFamily: "'JetBrains Mono', monospace" }}>
            {eyebrow}
          </div>
          <h2 style={{
            fontSize: isMobile ? 'clamp(32px,9vw,48px)' : 'clamp(44px,5.5vw,72px)',
            fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.02,
            color: '#F8F5F0', margin: '0 0 20px',
          }}>
            {title}
          </h2>
          <p style={{ color: '#B8AFA3', fontSize: isMobile ? '15px' : '17px', lineHeight: 1.6, letterSpacing: '-0.01em', margin: '0 auto 48px', maxWidth: '540px' }}>
            {subtitle}
          </p>
        </FadeIn>
        <FadeIn delay={100}>
          <SearchBar
            onSelect={onSelect || ((item) => {
              // Default: navigate to homepage and let homepage pick up the flow
              const url = new URL('index.html', location.href);
              url.searchParams.set('q', item.name);
              location.href = url.toString();
            })}
            placeholder="Search the track you want to promote"
          />
          <p style={{ marginTop: '18px', color: '#B8AFA3', fontSize: '12px', letterSpacing: '-0.01em', fontFamily: "'JetBrains Mono', monospace" }}>
            Powered by Spotify · Takes 5 seconds
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

Object.assign(window, { ServicesContent, CtaSearchSection, PremiumEyebrow });