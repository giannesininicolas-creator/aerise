/**
 * AestheticsPlusContent — the full body of the Aesthetics+ program page.
 *
 * V3 — Apple keynote direction.
 *
 * Positioning: a hidden, invite-only program for returning artists.
 * Core thesis: "Two algorithms. One release." — combining the Spotify
 * algorithm (via Meta Ads, our standard) with the Instagram algorithm
 * (via Orec's curated reels network, 1M+ verified views per campaign).
 *
 * Design direction:
 *   - Zero gold, zero "limited edition" vocabulary. Pure violet + off-white
 *     + absolute black. Apple-style restraint.
 *   - Motion does the work: scroll-driven reveals, sticky storytelling,
 *     animated dashboards, cursor-reactive glass cards.
 *   - Typography as spectacle: massive, kinetic, masked reveals.
 *
 * Sections (top → bottom):
 *   1) HERO           — "Product reveal": AE+ sigil scales down as you scroll,
 *                        beams pulse, title reveals beneath
 *   2) THE SHIFT      — parallax text manifesto
 *   3) THE STACK      — cursor-reactive glass cards with 3D tilt
 *   4) THE NUMBER     — 1,000,000 counter with backlight & climax flash
 *   5) THE ORCHESTRATION — sticky 3-act reveal (Launch → Amplify → Compound)
 *   6) THE REPORT     — live-animated Spotify + Instagram dashboards
 *   7) THE INVITATION — minimal $527 reveal with inner-light CTA
 */

/* ────────────────────────────────────────────────────────────────
 * Palette — locally scoped. Restrained. No gold anywhere.
 * ──────────────────────────────────────────────────────────────── */
const PLUS_COLORS = {
  bg:         '#000000',
  bgSoft:     '#0B0806',
  bgMid:      '#050403',
  ink:        '#F8F5F0',
  inkSoft:    '#F8F5F0',
  inkMute:    '#746A5F',
  inkDim:     '#746A5F',
  violet:     '#FF8A00',
  violetDeep: '#FF8A00',
  violetPop:  '#FFB000',
  violetSoft: '#FFD166',
};

/* Stripe URL — Aesthetics+ program */
const AESTHETICS_PLUS_STRIPE = 'https://buy.stripe.com/REPLACE_ME_AESTHETICS_PLUS';

/* ────────────────────────────────────────────────────────────────
 * useElementProgress — returns a 0..1 value representing how far
 * the element is through its scroll window (enter → exit viewport).
 * Used for scroll-driven animations in Hero, Shift, Orchestration.
 * ──────────────────────────────────────────────────────────────── */
function useElementProgress(ref) {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const total = rect.height + viewportH;
      const scrolled = viewportH - rect.top;
      const p = Math.max(0, Math.min(1, scrolled / total));
      setProgress(p);
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { update(); raf = 0; });
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return progress;
}

/* ────────────────────────────────────────────────────────────────
 * PlusEyebrow — "AESTHETICS +" lockup. Restrained, no gold.
 * ──────────────────────────────────────────────────────────────── */
function PlusEyebrow({ size = 'regular' }) {
  const isLarge = size === 'large';
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: isLarge ? '14px' : '10px',
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: isLarge ? '12px' : '11px',
      fontWeight: 700,
      letterSpacing: isLarge ? '0.32em' : '0.26em',
      textTransform: 'uppercase',
      color: PLUS_COLORS.inkSoft,
    }}>
      <span style={{
        width: isLarge ? '24px' : '18px', height: '1px',
        background: `linear-gradient(90deg, transparent, ${PLUS_COLORS.violet})`,
      }} />
      Aesthetics
      <span style={{
        fontSize: isLarge ? '14px' : '12px',
        color: PLUS_COLORS.violetPop,
        fontWeight: 300,
        letterSpacing: 'normal',
        marginLeft: '-2px', marginRight: '-2px',
        lineHeight: 1,
      }}>+</span>
      <span style={{
        width: isLarge ? '24px' : '18px', height: '1px',
        background: `linear-gradient(90deg, ${PLUS_COLORS.violet}, transparent)`,
      }} />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 1. HERO — Product Identity
 *
 * The wordmark "Aesthetics+" IS the program. It is treated like an
 * Apple product logotype on a landing page: massive, static, confident.
 * No pulsing. No breathing. No gradient dilution. Just pure presence.
 *
 * Mount-in: the wordmark fades + scales in ONCE, then stays anchored.
 * Scroll behavior: slight scale-down (to 0.88) and title reveal below.
 * ════════════════════════════════════════════════════════════════ */
function PlusHero({ mobile }) {
  const heroRef = React.useRef(null);
  const [mounted, setMounted] = React.useState(false);
  const progress = useElementProgress(heroRef);

  React.useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Scroll window: active from 0 to 0.55 of hero travel.
  const active = Math.min(1, progress / 0.55);

  // Wordmark stays dominant. Just a subtle scale-down — never goes below 0.88.
  const wordmarkScale = 1 - active * 0.12;
  const wordmarkY = active * -32;
  const wordmarkOpacity = 1 - active * 0.15;

  // Title reveal kicks in after wordmark has settled at ~0.20
  const titleReveal = Math.max(0, Math.min(1, (active - 0.20) / 0.42));

  const titleSize = mobile ? 'clamp(36px,9vw,52px)' : 'clamp(52px,5.5vw,88px)';
  // Wordmark sized to truly dominate the page — this is the name of the program.
  const wordmarkSize = mobile ? 'clamp(64px,16vw,96px)' : 'clamp(140px,14vw,220px)';

  return (
    <section
      ref={heroRef}
      style={{
        minHeight: mobile ? '100vh' : '105vh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Single ambient wash — static, subtle, gives depth without stealing focus */}
      <div style={{
        position: 'absolute',
        top: '40%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: mobile ? '700px' : '1200px',
        height: mobile ? '500px' : '800px',
        maxWidth: '150vw',
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,138,0,0.14) 0%, rgba(255,138,0,0.06) 45%, transparent 75%)',
        filter: 'blur(50px)',
      }} />

      {/* Bottom fade — seamless transition into The Shift */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '30%',
        background: 'linear-gradient(to bottom, transparent 0%, rgba(18,10,30,0.35) 60%, rgba(18,10,30,0.6) 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'sticky', top: 0,
        height: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: mobile ? '96px 20px 60px' : '120px 48px 80px',
        zIndex: 1,
      }}>
        {/* TOP EYEBROW */}
        <div style={{
          opacity: mounted ? 0.72 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(-8px)',
          transition: 'opacity 1000ms cubic-bezier(0.16,1,0.3,1) 200ms, transform 1000ms cubic-bezier(0.16,1,0.3,1) 200ms',
          marginBottom: mobile ? '48px' : '72px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: mobile ? '10px' : '11px',
          fontWeight: 600,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: PLUS_COLORS.inkDim,
        }}>
          Program · By invitation
        </div>

        {/* THE WORDMARK — the product logotype */}
        <div style={{
          position: 'relative',
          transform: `scale(${mounted ? wordmarkScale : 0.94}) translateY(${mounted ? wordmarkY : 12}px)`,
          opacity: mounted ? wordmarkOpacity : 0,
          transition: mounted
            ? 'opacity 120ms linear, transform 120ms linear'
            : 'opacity 1200ms cubic-bezier(0.16,1,0.3,1) 300ms, transform 1200ms cubic-bezier(0.16,1,0.3,1) 300ms',
          marginBottom: mobile ? '56px' : '88px',
          willChange: 'transform, opacity',
        }}>
          <h1 style={{
            fontSize: wordmarkSize,
            fontWeight: 800,
            letterSpacing: '-0.055em',
            lineHeight: 0.82,
            fontFamily: "'Inter', sans-serif",
            color: PLUS_COLORS.ink,
            textAlign: 'center',
            whiteSpace: 'nowrap',
            margin: 0,
            // Single soft drop-shadow — gives subtle depth, not a halo
            filter: 'drop-shadow(0 28px 70px rgba(255,138,0,0.24))',
            display: 'inline-flex',
            alignItems: 'baseline',
          }}>
            <span>Aesthetics</span>
            <span style={{
              color: PLUS_COLORS.violetPop,
              fontWeight: 400,
              marginLeft: '0.05em',
              lineHeight: 0.82,
              // Slight optical nudge — "+" hangs a touch
              transform: 'translateY(-0.03em)',
              display: 'inline-block',
            }}>+</span>
          </h1>
        </div>

        {/* TITLE — reveals below the wordmark on scroll */}
        <h2 style={{
          fontSize: titleSize,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          textAlign: 'center',
          margin: 0,
          marginBottom: mobile ? '20px' : '28px',
          maxWidth: '900px',
          color: PLUS_COLORS.ink,
          opacity: titleReveal,
          transform: `translateY(${(1 - titleReveal) * 20}px)`,
          willChange: 'opacity, transform',
        }}>
          <span style={{ display: 'block', color: PLUS_COLORS.inkSoft }}>Two algorithms.</span>
          <span style={{
            display: 'block',
            background: `linear-gradient(135deg, ${PLUS_COLORS.violet} 0%, ${PLUS_COLORS.violetPop} 50%, ${PLUS_COLORS.violetSoft} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>One release.</span>
        </h2>

        {/* SUBTITLE */}
        <p style={{
          fontSize: mobile ? '14px' : '16px',
          color: PLUS_COLORS.inkMute,
          lineHeight: 1.6,
          letterSpacing: '-0.01em',
          textAlign: 'center',
          maxWidth: '480px',
          margin: 0,
          opacity: titleReveal * 0.85,
          transform: `translateY(${(1 - titleReveal) * 14}px)`,
          willChange: 'opacity, transform',
        }}>
          A program for artists who've outgrown the standard track.<br/>
          One song — moving through two algorithms at once.
        </p>

        {/* SCROLL INDICATOR */}
        <div style={{
          position: 'absolute',
          bottom: mobile ? '28px' : '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
          opacity: mounted ? Math.max(0, 1 - active * 2) : 0,
          transition: 'opacity 400ms',
        }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px', fontWeight: 600,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: PLUS_COLORS.inkDim,
          }}>
            Scroll
          </span>
          <div style={{
            width: '1px', height: '28px',
            background: `linear-gradient(to bottom, ${PLUS_COLORS.violetPop}, transparent)`,
            animation: 'plusScrollLine 2s ease-in-out infinite',
            transformOrigin: 'top',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes plusScrollLine {
          0%   { transform: scaleY(0); opacity: 0; transform-origin: top; }
          30%  { transform: scaleY(1); opacity: 1; transform-origin: top; }
          100% { transform: scaleY(0); opacity: 0; transform-origin: bottom; }
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 2. THE SHIFT — parallax manifesto
 * ════════════════════════════════════════════════════════════════ */
function PlusShift({ mobile }) {
  const ref = React.useRef(null);
  const progress = useElementProgress(ref);
  const active = Math.max(0, Math.min(1, (progress - 0.15) / 0.6));

  return (
    <section ref={ref} style={{
      padding: mobile ? '80px 20px 100px' : '120px 48px 140px',
      position: 'relative',
      maxWidth: '1100px',
      margin: '0 auto',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: mobile ? '40px' : '60px',
        left: mobile ? '20px' : '48px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
        color: PLUS_COLORS.inkDim,
        display: 'flex', alignItems: 'center', gap: '12px',
      }}>
        <span style={{
          width: '24px', height: '1px',
          background: PLUS_COLORS.violet,
          transform: `scaleX(${active})`,
          transformOrigin: 'left',
          transition: 'transform 400ms',
        }} />
        The shift
      </div>

      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: mobile ? '60px 0 0' : '40px 0 0',
      }}>
        <p style={{
          fontSize: mobile ? 'clamp(24px,7vw,30px)' : 'clamp(32px,4vw,52px)',
          fontWeight: 500,
          letterSpacing: '-0.03em',
          lineHeight: 1.25,
          color: PLUS_COLORS.ink,
          margin: 0,
          textWrap: 'balance',
        }}>
          <span style={{
            display: 'block',
            opacity: Math.min(1, active * 2),
            transform: `translateX(${(1 - Math.min(1, active * 2)) * -40}px)`,
            willChange: 'opacity, transform',
          }}>
            <span style={{ color: PLUS_COLORS.inkMute }}>You've already proven</span> the song deserves plays.
          </span>
          <span style={{
            display: 'block',
            marginTop: mobile ? '14px' : '20px',
            opacity: Math.max(0, Math.min(1, (active - 0.2) * 2)),
            transform: `translateX(${Math.max(0, (1 - (active - 0.2) * 2)) * 40}px)`,
            willChange: 'opacity, transform',
          }}>
            <span style={{ color: PLUS_COLORS.inkMute }}>Now it needs to be</span>{' '}
            <em style={{
              fontStyle: 'italic',
              background: `linear-gradient(135deg, ${PLUS_COLORS.violet} 0%, ${PLUS_COLORS.violetPop} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 700,
            }}>seen</em>
            <span style={{ color: PLUS_COLORS.inkMute }}> everywhere.</span>
          </span>
        </p>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 3. THE STACK — cursor-reactive glass cards with subtle 3D tilt
 * ════════════════════════════════════════════════════════════════ */
function GlassCard({ channel, title, subtitle, body, points, accent, mobile }) {
  const cardRef = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const [pointer, setPointer] = React.useState({ x: 0.5, y: 0.5 });

  function handleMove(e) {
    const el = cardRef.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top)  / rect.height;
    setPointer({
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, y)),
    });
  }

  function handleLeave() {
    setHover(false);
    setPointer({ x: 0.5, y: 0.5 });
  }

  const rotX = (pointer.y - 0.5) * -3.5;
  const rotY = (pointer.x - 0.5) *  3.5;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHover(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        position: 'relative',
        padding: mobile ? '32px 24px' : '44px 40px',
        borderRadius: '24px',
        background: 'linear-gradient(180deg, rgba(11,8,6,0.55) 0%, rgba(5,4,3,0.3) 100%)',
        border: `1px solid rgba(${accent.rgb}, ${hover ? 0.35 : 0.14})`,
        backdropFilter: 'blur(16px) saturate(140%)',
        WebkitBackdropFilter: 'blur(16px) saturate(140%)',
        overflow: 'hidden',
        height: '100%',
        transformStyle: 'preserve-3d',
        transform: `perspective(1200px) rotateX(${hover && !mobile ? rotX : 0}deg) rotateY(${hover && !mobile ? rotY : 0}deg) translateY(${hover && !mobile ? -4 : 0}px)`,
        transition: 'border-color 400ms, transform 500ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms',
        boxShadow: hover
          ? `0 24px 60px rgba(${accent.rgb},0.22), 0 0 40px rgba(${accent.rgb},0.08)`
          : `0 12px 32px rgba(0,0,0,0.3)`,
        willChange: hover ? 'transform' : 'auto',
      }}
    >
      {/* Cursor spotlight */}
      <div style={{
        position: 'absolute', inset: 0,
        pointerEvents: 'none',
        opacity: hover ? 1 : 0,
        transition: 'opacity 400ms',
        background: `radial-gradient(circle 320px at ${pointer.x * 100}% ${pointer.y * 100}%, rgba(${accent.rgb},0.15), transparent 60%)`,
      }} />

      <div style={{
        position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px',
        background: `linear-gradient(90deg, transparent, rgba(${accent.rgb},0.6), transparent)`,
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        display: 'inline-flex', alignItems: 'center', gap: '10px',
        marginBottom: '28px',
      }}>
        <span style={{
          width: '10px', height: '10px', borderRadius: '50%',
          background: accent.hex,
          boxShadow: `0 0 14px ${accent.hex}`,
          animation: 'plusDotPulse 2.4s ease-in-out infinite',
        }} />
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px', fontWeight: 700,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: PLUS_COLORS.inkSoft,
        }}>
          {channel}
        </span>
      </div>

      <h3 style={{
        position: 'relative', zIndex: 1,
        fontSize: mobile ? '26px' : 'clamp(28px,2.9vw,36px)',
        fontWeight: 800,
        letterSpacing: '-0.035em',
        lineHeight: 1.1,
        color: PLUS_COLORS.ink,
        margin: '0 0 8px',
      }}>
        {title}
      </h3>

      <p style={{
        position: 'relative', zIndex: 1,
        color: PLUS_COLORS.violetSoft,
        fontSize: '13px',
        lineHeight: 1.5,
        letterSpacing: '0.01em',
        fontFamily: "'JetBrains Mono', monospace",
        margin: '0 0 28px',
        opacity: 0.85,
      }}>
        {subtitle}
      </p>

      <p style={{
        position: 'relative', zIndex: 1,
        color: PLUS_COLORS.inkMute,
        fontSize: '14px',
        lineHeight: 1.65,
        letterSpacing: '-0.005em',
        margin: '0 0 28px',
      }}>
        {body}
      </p>

      <div style={{
        position: 'relative', zIndex: 1,
        height: '1px',
        background: `linear-gradient(90deg, rgba(${accent.rgb},0.25), transparent)`,
        margin: '0 0 22px',
      }} />

      <ul style={{
        position: 'relative', zIndex: 1,
        listStyle: 'none', padding: 0, margin: 0,
        display: 'flex', flexDirection: 'column', gap: '12px',
      }}>
        {points.map((p, i) => (
          <li key={p} style={{
            display: 'flex', alignItems: 'flex-start', gap: '12px',
            opacity: hover ? 1 : 0.88,
            transform: hover ? 'translateX(3px)' : 'translateX(0)',
            transition: `opacity 400ms ${i * 50}ms, transform 400ms cubic-bezier(0.16,1,0.3,1) ${i * 50}ms`,
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: '4px' }}>
              <circle cx="7" cy="7" r="6.5" stroke={accent.hex} strokeWidth="0.8" opacity="0.35"/>
              <circle cx="7" cy="7" r="2" fill={accent.hex}/>
            </svg>
            <span style={{
              color: PLUS_COLORS.ink,
              fontSize: '14px',
              lineHeight: 1.5,
              letterSpacing: '-0.005em',
            }}>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlusStack({ mobile }) {
  return (
    <section style={{
      padding: mobile ? '40px 20px 80px' : '60px 48px 120px',
      maxWidth: '1200px', margin: '0 auto',
      position: 'relative',
    }}>
      <FadeIn>
        <div style={{ textAlign: 'center', marginBottom: mobile ? '56px' : '88px' }}>
          <div style={{
            color: PLUS_COLORS.inkDim, fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.28em', textTransform: 'uppercase',
            marginBottom: '20px', fontFamily: "'JetBrains Mono', monospace",
          }}>
            The stack
          </div>
          <h2 style={{
            fontSize: mobile ? 'clamp(32px,8.5vw,42px)' : 'clamp(44px,5vw,64px)',
            fontWeight: 800, letterSpacing: '-0.04em',
            lineHeight: 1.05, color: PLUS_COLORS.ink,
            margin: '0 0 20px', textWrap: 'balance',
          }}>
            Two engines,<br/>running in parallel.
          </h2>
          <p style={{
            color: PLUS_COLORS.inkMute, fontSize: mobile ? '15px' : '17px',
            letterSpacing: '-0.01em', lineHeight: 1.65,
            margin: '0 auto', maxWidth: '560px',
          }}>
            One makes Spotify notice your song. The other makes everyone on Instagram hear about it.
          </p>
        </div>
      </FadeIn>

      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : '1fr 1fr',
        gap: mobile ? '20px' : '24px',
        alignItems: 'stretch',
      }}>
        <FadeIn direction="left">
          <GlassCard
            mobile={mobile}
            channel="Channel 01 · Spotify"
            title="The algorithm that streams."
            subtitle="Meta Ads · curated placements"
            body="Paid ads drive real fans to your Spotify link. Saves, replays, full listens — the signals the algorithm reads as intent."
            points={[
              'Fully managed Meta Ads campaign',
              'Premium markets (US, CA, UK, AU, DE…)',
              'Daily bid and creative optimization',
              'Multiple playlist placements',
            ]}
            accent={{ hex: PLUS_COLORS.violet, rgb: '139,92,255' }}
          />
        </FadeIn>

        <FadeIn direction="right" delay={mobile ? 0 : 140}>
          <GlassCard
            mobile={mobile}
            channel="Channel 02 · Instagram"
            title="The algorithm that sees."
            subtitle="Curated reels network · bulk distribution"
            body="A network of creators posts your song across Instagram Reels. Audience overlap, organic momentum, cross-feed exposure."
            points={[
              '1M+ verified views per campaign',
              'Curated creator network, no bots',
              'Cross-audience seeding strategy',
              'Auto-compiled per-reel report',
            ]}
            accent={{ hex: PLUS_COLORS.violetPop, rgb: '201,76,255' }}
          />
        </FadeIn>
      </div>

      <style>{`
        @keyframes plusDotPulse {
          0%, 100% { transform: scale(1);    opacity: 1; }
          50%      { transform: scale(1.4);  opacity: 0.7; }
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 4. THE NUMBER — 1,000,000 counter with climax flash
 * ════════════════════════════════════════════════════════════════ */
function PlusNumber({ mobile }) {
  const [count, setCount] = React.useState(0);
  const [triggered, setTriggered] = React.useState(false);
  const [climax, setClimax] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !triggered) {
        setTriggered(true); obs.disconnect();
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [triggered]);

  React.useEffect(() => {
    if (!triggered) return;
    const target = 1_000_000;
    const duration = 2800;
    const start = performance.now();
    let raf;
    const step = (t) => {
      const elapsed = t - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setClimax(true);
        setTimeout(() => setClimax(false), 900);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [triggered]);

  const countRatio = count / 1_000_000;
  const glowStrength = Math.pow(countRatio, 1.6);

  const formatted = count.toLocaleString('en-US');

  return (
    <section
      ref={ref}
      style={{
        padding: mobile ? '80px 20px' : '120px 48px',
        position: 'relative', overflow: 'hidden',
        textAlign: 'center',
        background: 'linear-gradient(180deg, transparent 0%, rgba(18,10,30,0.7) 30%, rgba(18,10,30,0.7) 70%, transparent 100%)',
        borderTop: '1px solid rgba(255,138,0,0.08)',
        borderBottom: '1px solid rgba(255,138,0,0.08)',
      }}
    >
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: mobile ? '700px' : '1400px',
        height: mobile ? '500px' : '900px',
        maxWidth: '150vw',
        pointerEvents: 'none',
        background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,176,0,${0.1 + glowStrength * 0.28}) 0%, rgba(255,138,0,${0.05 + glowStrength * 0.14}) 40%, transparent 75%)`,
        filter: 'blur(12px)',
        transition: 'background 100ms',
      }} />

      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(245,242,255,0.1) 0%, transparent 70%)',
        opacity: climax ? 1 : 0,
        transition: 'opacity 900ms cubic-bezier(0.16,1,0.3,1)',
        pointerEvents: 'none',
      }} />

      <FadeIn>
        <div style={{
          color: PLUS_COLORS.inkDim, fontSize: '11px', fontWeight: 700,
          letterSpacing: '0.28em', textTransform: 'uppercase',
          marginBottom: mobile ? '40px' : '56px', fontFamily: "'JetBrains Mono', monospace",
          position: 'relative', zIndex: 1,
        }}>
          The number that matters
        </div>
      </FadeIn>

      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        <div style={{
          fontSize: mobile ? 'clamp(64px,19vw,120px)' : 'clamp(120px,14vw,240px)',
          fontWeight: 800, letterSpacing: '-0.065em',
          lineHeight: 0.88,
          background: `linear-gradient(180deg, ${PLUS_COLORS.ink} 0%, ${PLUS_COLORS.violetSoft} 55%, ${PLUS_COLORS.violetPop} 110%)`,
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          fontFeatureSettings: '"tnum" 1',
          fontVariantNumeric: 'tabular-nums',
          marginBottom: mobile ? '20px' : '28px',
          filter: `drop-shadow(0 0 ${20 + glowStrength * 40}px rgba(255,176,0,${0.2 + glowStrength * 0.4}))`,
          transform: climax ? 'scale(1.02)' : 'scale(1)',
          transition: 'filter 100ms, transform 600ms cubic-bezier(0.16,1,0.3,1)',
        }}>
          {formatted}
        </div>

        <div style={{
          fontSize: mobile ? '14px' : '16px',
          color: PLUS_COLORS.inkMute,
          letterSpacing: '-0.01em',
          maxWidth: '520px',
          lineHeight: 1.55,
          fontStyle: 'italic',
        }}>
          verified Instagram views per campaign — across a curated reels network.
        </div>

        <div style={{
          marginTop: mobile ? '40px' : '56px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, auto)',
          gap: mobile ? '18px' : '48px',
          alignItems: 'center',
        }}>
          {[
            { v: 'Curated',  k: 'Creator network' },
            { v: 'Verified', k: 'View counts'     },
            { v: 'Auto',     k: 'Per-reel report' },
          ].map((x, i) => (
            <React.Fragment key={x.k}>
              {i > 0 && (
                <div style={{
                  width: '1px', height: '32px',
                  background: 'rgba(255,138,0,0.3)',
                }} />
              )}
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  color: PLUS_COLORS.ink,
                  fontSize: mobile ? '18px' : '22px',
                  fontWeight: 700, letterSpacing: '-0.025em',
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: '4px',
                }}>{x.v}</div>
                <div style={{
                  color: PLUS_COLORS.inkDim,
                  fontSize: '10px', fontWeight: 500,
                  letterSpacing: '0.18em', textTransform: 'uppercase',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>{x.k}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 5. THE SIGNAL — centerpiece (simple, always visible)
 *
 * A single-viewport section with an animated waveform (the "signal"
 * of a song propagating across two platforms) and three core metrics.
 *
 * No sticky, no multi-phase scroll hijacking, no absolute positioning
 * on the main content — everything in natural flow. Always visible.
 * ════════════════════════════════════════════════════════════════ */
function PlusOrchestration({ mobile }) {
  const sectionRef = React.useRef(null);
  const [active, setActive] = React.useState(false);

  React.useEffect(() => {
    const el = sectionRef.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !active) { setActive(true); obs.disconnect(); }
    }, { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [active]);

  // Count-up for the three metrics once the section is visible
  const [metrics, setMetrics] = React.useState({ streams: 0, views: 0, engage: 0 });

  React.useEffect(() => {
    if (!active) return;
    const target = { streams: 84320, views: 1240000, engage: 4.7 };
    const duration = 2200;
    const start = performance.now();
    let raf;
    const step = (t) => {
      const elapsed = t - start;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setMetrics({
        streams: Math.floor(target.streams * eased),
        views: Math.floor(target.views * eased),
        engage: parseFloat((target.engage * eased).toFixed(1)),
      });
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const formatStreams = (n) => n.toLocaleString('en-US');
  const formatViews = (n) => n >= 1_000_000 ? (n / 1_000_000).toFixed(2) + 'M' : n.toLocaleString('en-US');

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        padding: mobile ? '80px 20px 100px' : '140px 48px 180px',
        overflow: 'hidden',
      }}
    >
      {/* Ambient wash */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: mobile ? '700px' : '1300px',
        height: mobile ? '500px' : '800px',
        maxWidth: '150vw',
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,138,0,0.12) 0%, rgba(255,176,0,0.05) 40%, transparent 75%)',
        filter: 'blur(50px)',
      }} />

      <div style={{
        position: 'relative',
        maxWidth: '1100px',
        margin: '0 auto',
        textAlign: 'center',
        zIndex: 1,
      }}>
        {/* Section label */}
        <FadeIn>
          <div style={{
            color: PLUS_COLORS.inkDim, fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.28em', textTransform: 'uppercase',
            fontFamily: "'JetBrains Mono', monospace",
            marginBottom: mobile ? '24px' : '28px',
          }}>
            The signal
          </div>
        </FadeIn>

        {/* Headline */}
        <FadeIn delay={100}>
          <h2 style={{
            fontSize: mobile ? 'clamp(30px,8vw,40px)' : 'clamp(44px,4.6vw,64px)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            color: PLUS_COLORS.ink,
            margin: '0 0 20px',
            textWrap: 'balance',
            maxWidth: '800px',
            marginLeft: 'auto', marginRight: 'auto',
          }}>
            One song, <span style={{
              background: `linear-gradient(135deg, ${PLUS_COLORS.violet} 0%, ${PLUS_COLORS.violetPop} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>two signals</span>.
          </h2>
        </FadeIn>

        {/* Subhead */}
        <FadeIn delay={200}>
          <p style={{
            color: PLUS_COLORS.inkMute,
            fontSize: mobile ? '15px' : '17px',
            letterSpacing: '-0.01em',
            lineHeight: 1.6,
            margin: '0 auto',
            maxWidth: '560px',
          }}>
            Spotify reads the streams. Instagram reads the views.<br/>
            When both channels fire at once, the algorithms start listening.
          </p>
        </FadeIn>

        {/* THE WAVEFORM — the centerpiece */}
        <div style={{
          margin: mobile ? '60px auto 56px' : '96px auto 80px',
          maxWidth: '900px',
        }}>
          <Waveform active={active} mobile={mobile} />
        </div>

        {/* THREE METRICS — clean row */}
        <FadeIn delay={300}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)',
            gap: mobile ? '32px' : '24px',
            maxWidth: '900px',
            margin: '0 auto',
            padding: mobile ? '0 12px' : '0',
          }}>
            <MetricCard
              label="Spotify"
              sub="Streams"
              value={formatStreams(metrics.streams)}
              mobile={mobile}
              accent={PLUS_COLORS.violet}
              rgb="139,92,255"
            />
            <MetricCard
              label="Instagram"
              sub="Reels views"
              value={formatViews(metrics.views)}
              mobile={mobile}
              accent={PLUS_COLORS.violetPop}
              rgb="201,76,255"
              isBig
            />
            <MetricCard
              label="Engagement"
              sub="Avg rate"
              value={metrics.engage.toFixed(1) + '%'}
              mobile={mobile}
              accent={PLUS_COLORS.violetSoft}
              rgb="231,200,255"
            />
          </div>
        </FadeIn>

        {/* Bottom signature */}
        <FadeIn delay={400}>
          <div style={{
            marginTop: mobile ? '56px' : '80px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px', fontWeight: 500,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: PLUS_COLORS.inkDim,
            display: 'inline-flex', alignItems: 'center', gap: '16px',
          }}>
            <span style={{
              width: '40px', height: '1px',
              background: `linear-gradient(90deg, transparent, ${PLUS_COLORS.violet})`,
            }} />
            Live every week · Auto-reported at week five
            <span style={{
              width: '40px', height: '1px',
              background: `linear-gradient(90deg, ${PLUS_COLORS.violet}, transparent)`,
            }} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
 * Waveform — an animated SVG audio wave
 * Represents the "signal" of the song propagating.
 * Bars pulse continuously, with a gradient colorway.
 * ──────────────────────────────────────────────────────────────── */
function Waveform({ active, mobile }) {
  // Generate a set of bar heights that form a realistic-looking waveform
  const barCount = mobile ? 48 : 80;
  const bars = React.useMemo(() => {
    const result = [];
    for (let i = 0; i < barCount; i++) {
      // Mix a few sines to make it feel like a real audio waveform
      const x = i / barCount;
      const base = 0.3 + 0.35 * Math.sin(x * Math.PI * 3);
      const detail = 0.15 * Math.sin(x * Math.PI * 11 + 1.2);
      const micro = 0.08 * Math.sin(x * Math.PI * 21 + 2.4);
      // Stronger in the middle, quieter at edges
      const envelope = Math.sin(x * Math.PI);
      const h = Math.max(0.08, Math.min(0.98, (base + detail + micro) * envelope));
      result.push({
        h,
        delay: (i * 60) % 1800, // stagger animation per bar
      });
    }
    return result;
  }, [barCount]);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: mobile ? '140px' : '200px',
    }}>
      {/* Back glow */}
      <div style={{
        position: 'absolute', inset: '-10% -5%',
        background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,176,0,0.18) 0%, rgba(255,138,0,0.06) 50%, transparent 80%)',
        filter: 'blur(24px)',
        pointerEvents: 'none',
      }} />

      {/* Center horizontal baseline */}
      <div style={{
        position: 'absolute',
        top: '50%', left: 0, right: 0,
        height: '1px',
        background: `linear-gradient(90deg, transparent 0%, rgba(255,138,0,0.3) 20%, rgba(255,176,0,0.5) 50%, rgba(255,138,0,0.3) 80%, transparent 100%)`,
        transform: 'translateY(-0.5px)',
      }} />

      {/* Bars container */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 4px',
      }}>
        {bars.map((bar, i) => {
          // Color blend — violet at edges, violetPop in the middle
          const x = i / (barCount - 1);
          const mid = 1 - Math.abs(x - 0.5) * 2; // 0 at edges, 1 at middle
          const maxHeight = mobile ? 140 : 200;
          const barH = bar.h * maxHeight;

          return (
            <div
              key={i}
              style={{
                width: mobile ? '3px' : '4px',
                height: `${barH}px`,
                borderRadius: '3px',
                background: `linear-gradient(180deg, rgba(255,176,0,${0.8 + mid * 0.2}) 0%, rgba(255,138,0,${0.5 + mid * 0.3}) 50%, rgba(255,176,0,${0.8 + mid * 0.2}) 100%)`,
                boxShadow: `0 0 ${6 + mid * 8}px rgba(255,176,0,${0.3 + mid * 0.4})`,
                transformOrigin: 'center',
                transform: active ? 'scaleY(1)' : 'scaleY(0.1)',
                transition: `transform 900ms cubic-bezier(0.16,1,0.3,1) ${i * 15}ms`,
                animation: active ? `plusWaveBar 1.6s ease-in-out infinite ${bar.delay}ms` : 'none',
                willChange: 'transform',
              }}
            />
          );
        })}
      </div>

      <style>{`
        @keyframes plusWaveBar {
          0%, 100% { transform: scaleY(1); }
          50%      { transform: scaleY(0.55); }
        }
      `}</style>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
 * MetricCard — one of the three metrics displayed below the wave
 * ──────────────────────────────────────────────────────────────── */
function MetricCard({ label, sub, value, mobile, accent, rgb, isBig }) {
  return (
    <div style={{
      position: 'relative',
      padding: mobile ? '24px 20px' : '28px 24px',
      borderRadius: '18px',
      background: `linear-gradient(180deg, rgba(${rgb},0.06) 0%, rgba(5,4,3,0.3) 100%)`,
      border: `1px solid rgba(${rgb}, ${isBig ? 0.24 : 0.15})`,
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      {/* Top accent line */}
      <div style={{
        position: 'absolute',
        top: 0, left: '15%', right: '15%',
        height: '1px',
        background: `linear-gradient(90deg, transparent, rgba(${rgb},0.6), transparent)`,
      }} />

      {/* Channel label with pulsing dot */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        marginBottom: '14px',
      }}>
        <span style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: accent,
          boxShadow: `0 0 10px ${accent}`,
          animation: 'plusDotPulse 2.4s ease-in-out infinite',
        }} />
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px', fontWeight: 700,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: PLUS_COLORS.inkSoft,
        }}>
          {label}
        </span>
      </div>

      {/* The big number */}
      <div style={{
        color: PLUS_COLORS.ink,
        fontSize: isBig
          ? (mobile ? 'clamp(44px,12vw,56px)' : 'clamp(54px,5.5vw,72px)')
          : (mobile ? 'clamp(36px,10vw,46px)' : 'clamp(42px,4.4vw,56px)'),
        fontWeight: 800,
        letterSpacing: '-0.035em',
        fontFamily: "'JetBrains Mono', monospace",
        fontVariantNumeric: 'tabular-nums',
        background: `linear-gradient(180deg, ${PLUS_COLORS.ink} 0%, ${accent} 100%)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        lineHeight: 1,
        marginBottom: '10px',
      }}>
        {value}
      </div>

      {/* Sub-label */}
      <div style={{
        color: PLUS_COLORS.inkDim,
        fontSize: '11px', fontWeight: 500,
        letterSpacing: '0.18em', textTransform: 'uppercase',
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        {sub}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 6. THE REPORT — live-animated dashboards
 * ════════════════════════════════════════════════════════════════ */
function LiveDashboard({ kind, accent, title, finalRows, chartKind, mobile }) {
  const ref = React.useRef(null);
  const [active, setActive] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !active) { setActive(true); obs.disconnect(); }
    }, { threshold: 0.35 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [active]);

  const [displayRows, setDisplayRows] = React.useState(() =>
    finalRows.map(r => ({ ...r, current: r.numeric != null ? 0 : r.v }))
  );

  React.useEffect(() => {
    if (!active) return;
    const duration = 2400;
    const start = performance.now();
    let raf;
    const step = (t) => {
      const elapsed = t - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayRows(finalRows.map(r => {
        if (r.numeric == null) return { ...r, current: r.v };
        const val = Math.floor(r.numeric * eased);
        return { ...r, current: r.formatter ? r.formatter(val) : val.toLocaleString('en-US') };
      }));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <div
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, rgba(5,4,3,0.95) 0%, rgba(5,5,8,0.95) 100%)',
        border: `1px solid ${accent === PLUS_COLORS.violet ? 'rgba(255,138,0,0.22)' : 'rgba(255,176,0,0.22)'}`,
        borderRadius: '20px',
        padding: mobile ? '20px' : '24px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: accent === PLUS_COLORS.violet
          ? '0 24px 60px rgba(255,138,0,0.14)'
          : '0 24px 60px rgba(255,176,0,0.16)',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: '15%', right: '15%', height: '1px',
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
      }} />

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: accent,
            boxShadow: `0 0 10px ${accent}`,
            animation: 'plusDotPulse 2.4s ease-in-out infinite',
          }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px', fontWeight: 700,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            color: PLUS_COLORS.ink,
          }}>{title}</span>
        </div>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          color: PLUS_COLORS.inkDim,
          letterSpacing: '0.12em',
          display: 'inline-flex', alignItems: 'center', gap: '6px',
        }}>
          Week 5 · FINAL
          <span style={{
            display: 'inline-block',
            width: '6px', height: '10px',
            background: accent,
            opacity: 0.8,
            animation: 'plusCursorBlink 1.1s steps(2, start) infinite',
          }} />
        </span>
      </div>

      <div style={{
        height: '120px',
        marginBottom: '20px',
        background: 'rgba(5,5,8,0.5)',
        border: '1px solid rgba(255,255,255,0.04)',
        borderRadius: '10px',
        padding: '10px 8px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {chartKind === 'line' ? (
          <LineChart active={active} accent={accent} kind={kind} />
        ) : (
          <BarChart active={active} accent={accent} kind={kind} />
        )}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '10px',
      }}>
        {displayRows.map(row => (
          <div key={row.k} style={{
            padding: '12px 14px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.04)',
            borderRadius: '10px',
          }}>
            <div style={{
              color: PLUS_COLORS.inkDim,
              fontSize: '9px', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              marginBottom: '6px',
            }}>{row.k}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span style={{
                color: PLUS_COLORS.ink,
                fontSize: '16px', fontWeight: 700,
                letterSpacing: '-0.02em',
                fontFamily: "'JetBrains Mono', monospace",
                fontVariantNumeric: 'tabular-nums',
              }}>{row.current}</span>
              {row.delta && active && (
                <span style={{
                  color: accent,
                  fontSize: '10px', fontWeight: 700,
                  fontFamily: "'JetBrains Mono', monospace",
                  opacity: 0,
                  animation: 'plusDeltaFade 600ms cubic-bezier(0.16,1,0.3,1) 2400ms forwards',
                }}>{row.delta}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LineChart({ active, accent, kind }) {
  const points = [
    [0, 80], [30, 75], [60, 68], [90, 58], [120, 48],
    [150, 40], [180, 32], [210, 24], [240, 18], [270, 12], [300, 8]
  ];
  const line = points.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(' ');
  const area = line + ` L 300 100 L 0 100 Z`;
  const last = points[points.length - 1];

  return (
    <svg viewBox="0 0 300 100" style={{ width:'100%', height:'100%', display:'block' }}>
      <defs>
        <linearGradient id={`lineG-${kind}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5"/>
          <stop offset="100%" stopColor={accent} stopOpacity="1"/>
        </linearGradient>
        <linearGradient id={`areaG-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.4"/>
          <stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[25, 50, 75].map(y => (
        <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      ))}
      <path
        d={area}
        fill={`url(#areaG-${kind})`}
        style={{
          opacity: active ? 1 : 0,
          transition: 'opacity 1600ms cubic-bezier(0.16,1,0.3,1) 600ms',
        }}
      />
      <path
        d={line}
        stroke={`url(#lineG-${kind})`}
        strokeWidth="1.8" fill="none"
        strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="600"
        strokeDashoffset={active ? '0' : '600'}
        style={{ transition: 'stroke-dashoffset 2000ms cubic-bezier(0.65,0,0.35,1)' }}
      />
      <circle
        cx={last[0] - 2} cy={last[1]} r="6" fill={accent} opacity="0.25"
        style={{
          opacity: active ? 0.25 : 0,
          transition: 'opacity 800ms cubic-bezier(0.16,1,0.3,1) 2000ms',
        }}
      />
      <circle
        cx={last[0] - 2} cy={last[1]} r="3" fill={accent}
        style={{
          opacity: active ? 1 : 0,
          transition: 'opacity 600ms cubic-bezier(0.16,1,0.3,1) 2000ms',
        }}
      />
    </svg>
  );
}

function BarChart({ active, accent, kind }) {
  const heights = [20, 35, 28, 50, 38, 60, 46, 70, 56, 78, 64, 86];
  return (
    <svg viewBox="0 0 300 100" style={{ width:'100%', height:'100%', display:'block' }}>
      <defs>
        <linearGradient id={`barG-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={accent} stopOpacity="1"/>
          <stop offset="100%" stopColor={accent} stopOpacity="0.3"/>
        </linearGradient>
      </defs>
      {[25, 50, 75].map(y => (
        <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      ))}
      {heights.map((h, i) => (
        <rect
          key={i}
          x={4 + i * 24.3}
          y={active ? 100 - h : 100}
          width="16"
          height={active ? h : 0}
          rx="2"
          fill={`url(#barG-${kind})`}
          style={{
            transition: `y 700ms cubic-bezier(0.34,1.56,0.64,1) ${300 + i * 100}ms, height 700ms cubic-bezier(0.34,1.56,0.64,1) ${300 + i * 100}ms`,
          }}
        />
      ))}
    </svg>
  );
}

function PlusReport({ mobile }) {
  return (
    <section style={{
      padding: mobile ? '60px 20px 80px' : '100px 48px 140px',
      maxWidth: '1200px', margin: '0 auto',
      position: 'relative',
    }}>
      {/* Subtle ambient wash from top — avoids cold transition from The Orchestration */}
      <div style={{
        position: 'absolute',
        top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '90%', maxWidth: '900px', height: '200px',
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 50% at 50% 0%, rgba(255,138,0,0.06), transparent 70%)',
      }} />
      <FadeIn>
        <div style={{ textAlign: 'center', marginBottom: mobile ? '48px' : '72px' }}>
          <div style={{
            color: PLUS_COLORS.inkDim, fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.28em', textTransform: 'uppercase',
            marginBottom: '20px', fontFamily: "'JetBrains Mono', monospace",
          }}>
            The report
          </div>
          <h2 style={{
            fontSize: mobile ? 'clamp(30px,8.5vw,40px)' : 'clamp(40px,4.6vw,58px)',
            fontWeight: 800, letterSpacing: '-0.04em',
            lineHeight: 1.05, color: PLUS_COLORS.ink,
            margin: '0 0 20px', textWrap: 'balance',
          }}>
            Every channel,<br/>accounted for.
          </h2>
          <p style={{
            color: PLUS_COLORS.inkMute, fontSize: mobile ? '15px' : '17px',
            letterSpacing: '-0.01em', lineHeight: 1.65,
            margin: '0 auto', maxWidth: '560px',
          }}>
            Two reports delivered at week five — one per platform. Numbers you can read at a glance, or dig into.
          </p>
        </div>
      </FadeIn>

      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : '1fr 1fr',
        gap: mobile ? '20px' : '24px',
      }}>
        <FadeIn direction="left">
          <LiveDashboard
            mobile={mobile}
            kind="spotify"
            accent={PLUS_COLORS.violet}
            title="Spotify"
            chartKind="line"
            finalRows={[
              { k: 'Streams', numeric: 84320, v: '84,320', delta: '+12.4%' },
              { k: 'Saves',   numeric: 11207, v: '11,207', delta: '+9.1%'  },
              { k: 'Top market', v: 'US · 38%' },
              { k: 'Playlists',  v: '6 added'   },
            ]}
          />
        </FadeIn>

        <FadeIn direction="right" delay={mobile ? 0 : 140}>
          <LiveDashboard
            mobile={mobile}
            kind="instagram"
            accent={PLUS_COLORS.violetPop}
            title="Instagram"
            chartKind="bars"
            finalRows={[
              { k: 'Total views',  numeric: 1240000, v: '1.24M', formatter: (v) => v >= 1_000_000 ? (v/1_000_000).toFixed(2) + 'M' : v.toLocaleString('en-US'), delta: '+24%' },
              { k: 'Reels posted', v: '—'  },
              { k: 'Top creator',  v: '84k views' },
              { k: 'Avg. engage',  v: '4.7%', delta: '+1.2pt' },
            ]}
          />
        </FadeIn>
      </div>

      <FadeIn delay={240}>
        <div style={{
          marginTop: mobile ? '32px' : '44px',
          textAlign: 'center',
          color: PLUS_COLORS.inkDim,
          fontSize: '12px',
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '0.12em',
        }}>
          Auto-compiled · Delivered at end of Week 5 · Per-reel breakdown included
        </div>
      </FadeIn>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 7. THE INVITATION — product-detail close
 *
 * Composed and restrained, like an Apple product page close:
 *   [brand eyebrow]
 *   $527
 *   kicker line
 *
 *   [ CTA button ]
 *   footnote
 *
 * Everything sits in an invisible 600px column, centered, with
 * rigorous spacing. No dividers, no vertical bars, no decoration
 * competing with the content.
 * ════════════════════════════════════════════════════════════════ */
function PlusInvitation({ mobile }) {
  const [hoverBtn, setHoverBtn] = React.useState(false);
  const ref = React.useRef(null);
  const [triggered, setTriggered] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !triggered) { setTriggered(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [triggered]);

  function goToStripe() {
    window.location.href = AESTHETICS_PLUS_STRIPE;
  }

  // Staggered reveal helper
  const stagger = (ms) => ({
    opacity: triggered ? 1 : 0,
    transform: triggered ? 'translateY(0)' : 'translateY(14px)',
    transition: `opacity 900ms cubic-bezier(0.16,1,0.3,1) ${ms}ms, transform 900ms cubic-bezier(0.16,1,0.3,1) ${ms}ms`,
  });

  return (
    <section
      ref={ref}
      style={{
        padding: mobile ? '100px 20px 140px' : '160px 48px 200px',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,138,0,0.08)',
      }}
    >
      {/* Single ambient halo behind the entire composition */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: mobile ? '700px' : '1100px',
        height: mobile ? '500px' : '700px',
        maxWidth: '140vw',
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse 45% 45% at 50% 50%, rgba(255,138,0,0.13) 0%, rgba(255,176,0,0.05) 40%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'plusAmbientPulse 6s ease-in-out infinite',
      }} />

      {/* The product-detail column — 600px max, centered */}
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Brand eyebrow — clean Aesthetics + lockup */}
        <div style={stagger(0)}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px', fontWeight: 700,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: PLUS_COLORS.inkSoft,
          }}>
            <span style={{
              width: '20px', height: '1px',
              background: `linear-gradient(90deg, transparent, ${PLUS_COLORS.violet})`,
            }} />
            Aesthetics
            <span style={{
              fontSize: '13px',
              color: PLUS_COLORS.violetPop,
              fontWeight: 400,
              letterSpacing: 'normal',
              marginLeft: '-2px', marginRight: '-2px',
              lineHeight: 1,
            }}>+</span>
            <span style={{
              width: '20px', height: '1px',
              background: `linear-gradient(90deg, ${PLUS_COLORS.violet}, transparent)`,
            }} />
          </div>
        </div>

        {/* Price — modest size, clean execution */}
        <div style={{
          ...stagger(120),
          marginTop: mobile ? '40px' : '56px',
          lineHeight: 0.85,
        }}>
          <span style={{
            fontSize: mobile ? 'clamp(88px,24vw,112px)' : 'clamp(108px,11vw,148px)',
            fontWeight: 800,
            letterSpacing: '-0.05em',
            color: PLUS_COLORS.ink,
            fontFeatureSettings: '"tnum" 1',
            display: 'inline-flex',
            alignItems: 'baseline',
            filter: 'drop-shadow(0 16px 48px rgba(255,138,0,0.22))',
          }}>
            <span style={{
              fontSize: '0.38em',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              transform: 'translateY(-0.95em)',
              marginRight: '0.04em',
              color: PLUS_COLORS.inkMute,
              display: 'inline-block',
            }}>$</span>
            527
          </span>
        </div>

        {/* Kicker — tight group with price */}
        <div style={{
          ...stagger(240),
          marginTop: mobile ? '18px' : '22px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: mobile ? '11px' : '12px',
          color: PLUS_COLORS.inkMute,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          fontWeight: 500,
        }}>
          One campaign &nbsp;·&nbsp; Five weeks &nbsp;·&nbsp; Two algorithms
        </div>

        {/* Generous gap before CTA — creates visual breathing */}
        <div style={{
          ...stagger(380),
          marginTop: mobile ? '56px' : '72px',
        }}>
          <button
            onClick={goToStripe}
            onMouseEnter={() => setHoverBtn(true)}
            onMouseLeave={() => setHoverBtn(false)}
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: PLUS_COLORS.bg,
              color: PLUS_COLORS.ink,
              border: `1px solid ${hoverBtn ? PLUS_COLORS.violetPop : 'rgba(255,138,0,0.4)'}`,
              cursor: 'pointer',
              padding: mobile ? '20px 40px' : '22px 56px',
              borderRadius: '100px',
              fontSize: mobile ? '15px' : '16px',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              fontFamily: 'inherit',
              display: 'inline-flex', alignItems: 'center', gap: '14px',
              transform: hoverBtn ? 'translateY(-2px)' : 'translateY(0)',
              transition: 'border-color 500ms cubic-bezier(0.16,1,0.3,1), transform 500ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            {/* Inner light */}
            <span style={{
              position: 'absolute', inset: 0,
              background: hoverBtn
                ? `radial-gradient(ellipse 80% 100% at 50% 50%, rgba(255,176,0,0.35), transparent 70%)`
                : `radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255,138,0,0.12), transparent 70%)`,
              transition: 'background 500ms cubic-bezier(0.16,1,0.3,1)',
              pointerEvents: 'none',
            }} />
            {/* Outer halo */}
            <span style={{
              position: 'absolute', inset: '-2px',
              borderRadius: '100px',
              boxShadow: hoverBtn
                ? `0 0 48px rgba(255,176,0,0.5), 0 16px 40px rgba(255,138,0,0.35)`
                : `0 0 0 rgba(255,176,0,0), 0 8px 24px rgba(255,138,0,0.15)`,
              transition: 'box-shadow 500ms cubic-bezier(0.16,1,0.3,1)',
              pointerEvents: 'none',
            }} />
            <span style={{ position: 'relative', zIndex: 1 }}>Start Aesthetics</span>
            <span style={{
              position: 'relative', zIndex: 1,
              color: PLUS_COLORS.violetPop,
              fontSize: '20px',
              fontWeight: 400,
              lineHeight: 1,
              letterSpacing: '-0.05em',
              marginLeft: '-8px',
            }}>+</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ position: 'relative', zIndex: 1, flexShrink: 0, transform: hoverBtn ? 'translateX(3px)' : 'translateX(0)', transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1)' }}>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Footnote */}
        <p style={{
          ...stagger(560),
          marginTop: mobile ? '32px' : '40px',
          color: PLUS_COLORS.inkDim,
          fontSize: '12px',
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '0.12em',
          fontStyle: 'italic',
          margin: mobile ? '32px 0 0' : '40px 0 0',
        }}>
          Reserved for artists we've worked with before.
        </p>
      </div>

      <style>{`
        @keyframes plusAmbientPulse {
          0%, 100% { opacity: 0.9; transform: translate(-50%,-50%) scale(1);    }
          50%      { opacity: 1;   transform: translate(-50%,-50%) scale(1.04); }
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * Main AestheticsPlusContent
 * ════════════════════════════════════════════════════════════════ */
function AestheticsPlusContent() {
  const w = useWindowWidth();
  const mobile = w < 768;

  return (
    <>
      <PlusHero          mobile={mobile} />
      <PlusShift         mobile={mobile} />
      <PlusStack         mobile={mobile} />
      <PlusNumber        mobile={mobile} />
      <PlusOrchestration mobile={mobile} />
      <PlusReport        mobile={mobile} />
      <PlusInvitation    mobile={mobile} />
    </>
  );
}

Object.assign(window, { AestheticsPlusContent });