/**
 * ScheduleContent — full body of the Schedule page.
 *
 * Premise: planning a campaign before a release means everything is ready
 * when the song drops. Ads queued, creative approved, targeting locked.
 * The first 24–48h after release are the highest-leverage window for the
 * algorithm — so scheduling captures that window fully.
 *
 * Sections (top → bottom):
 *   1) Page hero — "Prepare before the drop"
 *   2) The window — why 24–48h matters (visual stat block)
 *   3) Timeline — D-14 → D-0 → D+2 (the premium centerpiece)
 *   4) Three pillars — creative / targeting / launch (pre-ready)
 *   5) Quiet close — small reassurance block
 *   6) CTA — release type question (Single / EP / Album) +
 *      "Pick my package" button that routes to the pricing step.
 */

/* ─── Timeline — the visual centerpiece ───────────────────────── */
function ScheduleTimeline({ mobile }) {
  const [activated, setActivated] = React.useState(false);
  const ref = React.useRef(null);

  // Trigger the animated reveal when the timeline scrolls into view
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setActivated(true); obs.disconnect(); } },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const milestones = [
    {
      key: 'd14',
      day: 'D–14',
      title: 'Campaign scheduled',
      body: 'Start date locked. Creative brief aligned with your release.',
      accent: 'rgba(184,175,163,0.55)',
      position: 8,
    },
    {
      key: 'd7',
      day: 'D–7',
      title: 'Creative approved',
      body: 'Ads designed, reviewed, and queued inside Meta Business Manager.',
      accent: 'rgba(255,138,0,0.8)',
      position: 30,
    },
    {
      key: 'd2',
      day: 'D–2',
      title: 'Targeting locked',
      body: 'Audiences, placements, and budget ready. Everything on standby.',
      accent: 'rgba(255,176,0,0.9)',
      position: 52,
    },
    {
      key: 'd0',
      day: 'D–0',
      title: 'Release day',
      body: 'Your song drops — the campaign goes live the same minute.',
      accent: '#FFB000',
      position: 78,
      highlight: true,
    },
    {
      key: 'd2plus',
      day: 'D+2',
      title: 'Signal compounds',
      body: 'Streams, saves, replays. The algorithm begins to react.',
      accent: 'rgba(255,209,102,0.9)',
      position: 96,
    },
  ];

  return (
    <section
      ref={ref}
      style={{
        padding: mobile ? '80px 20px' : '140px 48px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
      }}
    >
      <FadeIn>
        <div style={{ textAlign: 'center', marginBottom: mobile ? '48px' : '72px' }}>
          <div style={{
            color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace",
          }}>
            The timeline
          </div>
          <h2 style={{
            fontSize: mobile ? 'clamp(30px,8.5vw,42px)' : 'clamp(40px,5vw,64px)',
            fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.04,
            color: '#F8F5F0', margin: '0 0 20px', textWrap: 'balance',
          }}>
            Everything in motion<br/>
            <span style={{
              background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>before the first stream.</span>
          </h2>
          <p style={{
            color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
            letterSpacing: '-0.01em', lineHeight: 1.6,
            maxWidth: '560px', margin: '0 auto',
          }}>
            Two weeks of quiet preparation. One moment of perfect timing. The campaign launches the instant your track does.
          </p>
        </div>
      </FadeIn>

      {/* DESKTOP: horizontal rail */}
      {!mobile && (
        <div style={{ position: 'relative', padding: '80px 40px 40px' }}>
          {/* Rail line */}
          <div style={{
            position: 'absolute',
            top: '112px', left: '40px', right: '40px',
            height: '1px',
            background: 'linear-gradient(90deg, rgba(184,175,163,0.2) 0%, rgba(255,138,0,0.5) 35%, rgba(255,176,0,0.9) 78%, rgba(255,209,102,0.5) 100%)',
            transformOrigin: 'left',
            transform: activated ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 1800ms cubic-bezier(0.16,1,0.3,1) 200ms',
          }} />

          {/* Release moment pulse */}
          <div style={{
            position: 'absolute',
            top: '112px', left: 'calc(40px + (100% - 80px) * 0.78)',
            transform: 'translate(-50%, -50%)',
            width: '88px', height: '88px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,176,0,0.25) 0%, transparent 65%)',
            opacity: activated ? 1 : 0,
            transition: 'opacity 800ms ease-out 1600ms',
            animation: activated ? 'scheduleReleasePulse 3.2s ease-in-out infinite 2s' : 'none',
            pointerEvents: 'none',
          }} />

          {/* Dots + labels */}
          {milestones.map((m, i) => (
            <div
              key={m.key}
              style={{
                position: 'absolute',
                top: 0,
                left: `calc(40px + (100% - 80px) * ${m.position / 100})`,
                transform: 'translateX(-50%)',
                width: m.highlight ? '240px' : '200px',
                opacity: activated ? 1 : 0,
                transitionProperty: 'opacity, transform',
                transitionDuration: '700ms',
                transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
                transitionDelay: `${600 + i * 180}ms`,
                willChange: 'opacity, transform',
              }}
            >
              {/* Day label (above rail) */}
              <div style={{
                textAlign: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px', fontWeight: 700,
                letterSpacing: '0.14em',
                color: m.highlight ? '#FFB000' : '#B8AFA3',
                marginBottom: '22px',
                textShadow: m.highlight ? '0 0 24px rgba(255,176,0,0.5)' : 'none',
              }}>
                {m.day}
              </div>

              {/* Dot */}
              <div style={{
                position: 'absolute',
                top: '104px', left: '50%',
                transform: 'translateX(-50%)',
                width: m.highlight ? '16px' : '10px',
                height: m.highlight ? '16px' : '10px',
                borderRadius: '50%',
                background: m.accent,
                boxShadow: m.highlight
                  ? '0 0 0 4px rgba(255,176,0,0.15), 0 0 24px rgba(255,176,0,0.8)'
                  : `0 0 0 3px rgba(5,5,8,1), 0 0 12px ${m.accent}`,
                zIndex: 2,
              }} />

              {/* Card below rail */}
              <div style={{
                marginTop: '56px',
                background: m.highlight
                  ? 'linear-gradient(180deg, rgba(18,13,9,0.9) 0%, rgba(5,4,3,0.7) 100%)'
                  : 'rgba(5,4,3,0.5)',
                border: m.highlight
                  ? '1px solid rgba(255,176,0,0.3)'
                  : '1px solid rgba(255,255,255,0.05)',
                borderRadius: '14px',
                padding: '18px 18px 20px',
                boxShadow: m.highlight
                  ? '0 20px 60px rgba(255,138,0,0.18), 0 0 40px rgba(255,176,0,0.08)'
                  : 'none',
                backdropFilter: 'blur(6px)',
              }}>
                <div style={{
                  color: '#F8F5F0',
                  fontSize: '15px', fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.25,
                  marginBottom: '8px',
                }}>
                  {m.title}
                </div>
                <div style={{
                  color: m.highlight ? '#FFD166' : '#B8AFA3',
                  fontSize: '12px',
                  lineHeight: 1.55,
                  letterSpacing: '-0.005em',
                }}>
                  {m.body}
                </div>
              </div>
            </div>
          ))}

          {/* Spacer to give the absolute-positioned cards height */}
          <div style={{ height: '340px' }} />
        </div>
      )}

      {/* MOBILE: vertical rail */}
      {mobile && (
        <div style={{ position: 'relative', paddingLeft: '28px' }}>
          {/* Vertical rail */}
          <div style={{
            position: 'absolute',
            top: '6px', bottom: '6px', left: '6px',
            width: '1px',
            background: 'linear-gradient(180deg, rgba(184,175,163,0.2) 0%, rgba(255,138,0,0.5) 35%, rgba(255,176,0,0.9) 75%, rgba(255,209,102,0.5) 100%)',
            transformOrigin: 'top',
            transform: activated ? 'scaleY(1)' : 'scaleY(0)',
            transition: 'transform 1600ms cubic-bezier(0.16,1,0.3,1) 200ms',
          }} />

          {milestones.map((m, i) => (
            <div
              key={m.key}
              style={{
                position: 'relative',
                paddingBottom: i === milestones.length - 1 ? 0 : '32px',
                opacity: activated ? 1 : 0,
                transform: activated ? 'translateX(0)' : 'translateX(-8px)',
                transition: `opacity 700ms cubic-bezier(0.16,1,0.3,1) ${500 + i * 140}ms, transform 700ms cubic-bezier(0.16,1,0.3,1) ${500 + i * 140}ms`,
              }}
            >
              {/* Dot */}
              <div style={{
                position: 'absolute',
                top: '4px', left: '-22px',
                width: m.highlight ? '14px' : '9px',
                height: m.highlight ? '14px' : '9px',
                borderRadius: '50%',
                background: m.accent,
                boxShadow: m.highlight
                  ? '0 0 0 3px rgba(255,176,0,0.15), 0 0 16px rgba(255,176,0,0.7)'
                  : `0 0 0 2px rgba(5,5,8,1)`,
                transform: m.highlight ? 'translateX(-3px)' : 'translateX(-1px)',
              }} />

              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px', fontWeight: 700,
                letterSpacing: '0.14em',
                color: m.highlight ? '#FFB000' : '#B8AFA3',
                marginBottom: '6px',
              }}>
                {m.day}
              </div>
              <div style={{
                color: '#F8F5F0',
                fontSize: '17px', fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                marginBottom: '6px',
              }}>
                {m.title}
              </div>
              <div style={{
                color: m.highlight ? '#FFD166' : '#B8AFA3',
                fontSize: '14px',
                lineHeight: 1.55,
                letterSpacing: '-0.005em',
                maxWidth: '440px',
              }}>
                {m.body}
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes scheduleReleasePulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1);   opacity: 0.9; }
          50%      { transform: translate(-50%, -50%) scale(1.3); opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}

/* ─── WindowStat — the 24–48h stat block ──────────────────────── */
function WindowStat({ mobile }) {
  return (
    <section style={{
      padding: mobile ? '80px 20px' : '140px 48px',
      position: 'relative', overflow: 'hidden',
      borderTop: '1px solid rgba(255,255,255,0.04)',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
      background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(11,8,6,0.5) 0%, #050403 70%)',
    }}>
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
        width: '900px', height: '500px', maxWidth: '120vw',
        pointerEvents: 'none', opacity: 0.5,
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,176,0,0.1) 0%, transparent 70%)',
        filter: 'blur(20px)',
      }} />

      <div style={{
        maxWidth: '1100px', margin: '0 auto', position: 'relative',
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : '1fr 1fr',
        gap: mobile ? '40px' : '80px',
        alignItems: 'center',
      }}>
        <FadeIn direction="left">
          <div>
            <div style={{
              color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              marginBottom: '20px', fontFamily: "'JetBrains Mono', monospace",
            }}>
              The window
            </div>
            <h2 style={{
              fontSize: mobile ? 'clamp(30px,8.5vw,42px)' : 'clamp(40px,4.5vw,58px)',
              fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
              color: '#F8F5F0', margin: '0 0 24px', textWrap: 'balance',
            }}>
              The first 24 to 48 hours decide the next six months.
            </h2>
            <p style={{
              color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
              letterSpacing: '-0.01em', lineHeight: 1.65,
              margin: '0 0 16px', maxWidth: '480px',
            }}>
              When a track drops, Spotify's algorithm starts reading signals immediately. Early streams, saves, full listens — they all weigh more when they happen fast.
            </p>
            <p style={{
              color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
              letterSpacing: '-0.01em', lineHeight: 1.65,
              margin: 0, maxWidth: '480px',
            }}>
              Campaigns scheduled in advance are live the same minute. No setup delay. No missed window.
            </p>
          </div>
        </FadeIn>

        <FadeIn direction="right" delay={120}>
          <div style={{
            background: 'linear-gradient(180deg, rgba(18,13,9,0.55) 0%, rgba(5,4,3,0.85) 100%)',
            border: '1px solid rgba(255,176,0,0.22)',
            borderRadius: '24px',
            padding: mobile ? '32px 28px' : '44px 40px',
            position: 'relative',
            boxShadow: '0 20px 60px rgba(255,138,0,0.12), 0 0 48px rgba(255,176,0,0.06)',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: '15%', right: '15%', height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(255,176,0,0.6), transparent)',
            }} />

            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px', fontWeight: 700,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: '#FFB000', marginBottom: '20px',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <div style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: '#FFB000', boxShadow: '0 0 8px #FFB000',
              }} />
              Release window
            </div>

            <div style={{
              fontSize: mobile ? '72px' : 'clamp(80px,9vw,128px)',
              fontWeight: 800, letterSpacing: '-0.055em',
              lineHeight: 0.95,
              background: 'linear-gradient(135deg, #F8F5F0 0%, #FFD166 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              marginBottom: '8px',
              fontFeatureSettings: '"tnum" 1',
            }}>
              48h
            </div>
            <div style={{
              color: '#B8AFA3', fontSize: '14px',
              letterSpacing: '-0.01em', lineHeight: 1.5,
              marginBottom: '28px',
            }}>
              The peak-signal window after release.
            </div>

            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px',
              paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)',
            }}>
              {[
                { k: 'Scheduled setup', v: 'Live at 00:00', highlight: true },
                { k: 'Reactive setup',  v: '24–72h delay', highlight: false },
              ].map(x => (
                <div key={x.k} style={{
                  padding: '12px 14px',
                  background: x.highlight ? 'rgba(255,176,0,0.08)' : 'rgba(255,255,255,0.02)',
                  border: x.highlight ? '1px solid rgba(255,176,0,0.22)' : '1px solid rgba(255,255,255,0.04)',
                  borderRadius: '10px',
                }}>
                  <div style={{
                    color: '#B8AFA3', fontSize: '10px', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: '6px',
                  }}>{x.k}</div>
                  <div style={{
                    color: x.highlight ? '#FFD166' : '#B8AFA3',
                    fontSize: '14px', fontWeight: 700,
                    letterSpacing: '-0.015em',
                  }}>{x.v}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── Pillars — three things that are ready before the drop ───── */
function SchedulePillars({ mobile }) {
  const pillars = [
    {
      k: '01',
      title: 'Creative, ready.',
      body: 'Visuals designed and approved before release week. Image, video, story format — whatever fits the track and the market.',
    },
    {
      k: '02',
      title: 'Targeting, locked.',
      body: 'Audiences, interest stacks, lookalikes and placements set up and reviewed inside Meta Business Manager. Nothing configured at the last minute.',
    },
    {
      k: '03',
      title: 'Launch, automated.',
      body: 'Start date set. When the clock hits release, the campaign activates on its own. You do nothing — the ads are already serving.',
    },
  ];

  return (
    <section style={{
      padding: mobile ? '80px 20px' : '140px 48px',
      maxWidth: '1200px', margin: '0 auto',
    }}>
      <FadeIn>
        <div style={{ marginBottom: mobile ? '48px' : '72px', maxWidth: '720px' }}>
          <div style={{
            color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace",
          }}>
            What's ready
          </div>
          <h2 style={{
            fontSize: mobile ? 'clamp(30px,8.5vw,42px)' : 'clamp(40px,5vw,60px)',
            fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
            color: '#F8F5F0', margin: '0 0 20px', textWrap: 'balance',
          }}>
            Three moving parts.<br/>Zero on release day.
          </h2>
          <p style={{
            color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
            letterSpacing: '-0.01em', lineHeight: 1.6, maxWidth: '520px',
          }}>
            Every element of the campaign is built and approved ahead of time — so the only thing that happens at release is the release itself.
          </p>
        </div>
      </FadeIn>

      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)',
        gap: mobile ? '16px' : '20px',
      }}>
        {pillars.map((p, i) => (
          <FadeIn key={p.k} delay={mobile ? 0 : i * 100}>
            <div style={{
              background: 'linear-gradient(180deg, rgba(5,4,3,0.65) 0%, rgba(5,4,3,0.35) 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '18px',
              padding: mobile ? '28px 24px' : '36px 32px',
              height: '100%',
              transition: 'border-color 300ms, transform 300ms, box-shadow 300ms',
              display: 'flex', flexDirection: 'column',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,176,0,0.25)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 48px rgba(255,138,0,0.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px', fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#FFB000',
                background: 'rgba(255,176,0,0.08)',
                border: '1px solid rgba(255,176,0,0.2)',
                padding: '4px 10px', borderRadius: '100px',
                display: 'inline-block', alignSelf: 'flex-start',
                marginBottom: '20px',
              }}>{p.k}</div>
              <h3 style={{
                fontSize: mobile ? '22px' : '26px', fontWeight: 800,
                color: '#F8F5F0', letterSpacing: '-0.03em',
                margin: '0 0 12px', lineHeight: 1.15,
              }}>{p.title}</h3>
              <p style={{
                color: '#B8AFA3', fontSize: '14px',
                lineHeight: 1.6, letterSpacing: '-0.01em', margin: 0,
              }}>{p.body}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ─── Quiet close — a short reassurance block ─────────────────── */
function ScheduleClose({ mobile }) {
  return (
    <section style={{
      padding: mobile ? '60px 20px 20px' : '120px 48px 40px',
      maxWidth: '900px', margin: '0 auto', textAlign: 'center',
    }}>
      <FadeIn>
        <p style={{
          color: '#B8AFA3',
          fontSize: mobile ? '17px' : '22px',
          lineHeight: 1.55,
          letterSpacing: '-0.02em',
          fontWeight: 400,
          margin: 0,
          maxWidth: '720px', marginInline: 'auto',
          textWrap: 'balance',
        }}>
          You focus on the music.<br/>
          <span style={{ color: '#F8F5F0', fontWeight: 500 }}>We'll make sure the promo is already running when it drops.</span>
        </p>
      </FadeIn>
    </section>
  );
}

/* ─── ScheduleCta — release type question + CTA to pricing ───────
 * Simple, Apple-style: one question, three choices, one action.
 * Redirect goes to index.html#pricing-schedule → Pricing displays the
 * scheduled variant (different Stripe URLs + "Scheduled release" badge).
 * The release type picked by the user is visual-only ("perceived
 * personalization") — it is intentionally NOT forwarded, because all
 * three types route to the same 3 packs via the same schedule links.
 * ────────────────────────────────────────────────────────────── */
function ScheduleCta({ mobile }) {
  const [selected, setSelected] = React.useState(null);

  const types = [
    {
      key: 'single',
      label: 'Single',
      sub: 'One track',
      // Single-note glyph
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="7" cy="15" r="3" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M10 15V5l7-2v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="14" cy="13" r="3" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
    },
    {
      key: 'ep',
      label: 'EP',
      sub: '3–6 tracks',
      // Stacked disks
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="8"  r="5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M3 14c0 2.8 3.6 5 8 5s8-2.2 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      key: 'album',
      label: 'Album',
      sub: 'Full project',
      // Vinyl
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8"   stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="11" cy="11" r="4.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6"/>
          <circle cx="11" cy="11" r="1.3" fill="currentColor"/>
        </svg>
      ),
    },
  ];

  function handleContinue() {
    if (!selected) return;
    // Go to the pricing step on the homepage, in "schedule" variant
    // (different Stripe links + "Scheduled release" badge).
    window.location.href = 'index.html#pricing-schedule';
  }

  return (
    <section style={{
      padding: mobile ? '80px 20px 120px' : '140px 48px 180px',
      position: 'relative', overflow: 'hidden',
      borderTop: '1px solid rgba(255,255,255,0.04)',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '900px', height: '500px', pointerEvents: 'none', maxWidth: '120vw',
        background: 'radial-gradient(ellipse 50% 50% at 50% 0%, rgba(255,176,0,0.1) 0%, rgba(255,138,0,0.06) 40%, transparent 70%)',
      }} />

      <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <FadeIn>
          <div style={{
            color: '#FFB000', fontSize: '11px', fontWeight: 700,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            marginBottom: '20px', fontFamily: "'JetBrains Mono', monospace",
          }}>
            Ready when you are
          </div>
          <h2 style={{
            fontSize: mobile ? 'clamp(32px,9vw,48px)' : 'clamp(44px,5.5vw,72px)',
            fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.02,
            color: '#F8F5F0', margin: '0 0 20px', textWrap: 'balance',
          }}>
            What are you releasing?
          </h2>
          <p style={{
            color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
            lineHeight: 1.6, letterSpacing: '-0.01em',
            margin: '0 auto 48px', maxWidth: '540px',
          }}>
            A single, an EP, or a full album — pick the one that matches your drop and we'll show you the right package.
          </p>
        </FadeIn>

        {/* Type selector — three cards */}
        <FadeIn delay={100}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)',
            gap: mobile ? '12px' : '16px',
            marginBottom: mobile ? '40px' : '56px',
            maxWidth: '680px', marginInline: 'auto',
          }}>
            {types.map(t => {
              const isActive = selected === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setSelected(t.key)}
                  style={{
                    background: isActive
                      ? 'linear-gradient(180deg, rgba(18,13,9,0.9) 0%, rgba(5,4,3,0.7) 100%)'
                      : 'rgba(5,4,3,0.5)',
                    border: isActive
                      ? '1px solid rgba(255,176,0,0.45)'
                      : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '18px',
                    padding: mobile ? '22px 20px' : '28px 24px',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    textAlign: 'left',
                    position: 'relative',
                    boxShadow: isActive
                      ? '0 16px 48px rgba(255,138,0,0.18), 0 0 32px rgba(255,176,0,0.12)'
                      : 'none',
                    transition: 'background 280ms, border-color 280ms, box-shadow 280ms, transform 280ms',
                    transform: isActive ? 'translateY(-2px)' : 'translateY(0)',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = 'rgba(255,176,0,0.22)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  {/* Check mark when selected */}
                  {isActive && (
                    <div style={{
                      position: 'absolute', top: '14px', right: '14px',
                      width: '22px', height: '22px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 0 16px rgba(255,176,0,0.5)',
                    }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M3 6.2l2.2 2.2L9 4.4" stroke="#F8F5F0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}

                  <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(255,138,0,0.3), rgba(255,176,0,0.18))'
                      : 'rgba(255,255,255,0.03)',
                    border: isActive
                      ? '1px solid rgba(255,176,0,0.35)'
                      : '1px solid rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: isActive ? '#FFD166' : '#B8AFA3',
                    marginBottom: '18px',
                    transition: 'background 280ms, border-color 280ms, color 280ms',
                  }}>
                    {t.icon}
                  </div>

                  <div style={{
                    fontSize: mobile ? '20px' : '22px',
                    fontWeight: 800, letterSpacing: '-0.025em',
                    color: '#F8F5F0',
                    marginBottom: '4px',
                  }}>
                    {t.label}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: isActive ? '#FFD166' : '#B8AFA3',
                    letterSpacing: '0.02em',
                    fontFamily: "'JetBrains Mono', monospace",
                    transition: 'color 280ms',
                  }}>
                    {t.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={180}>
          <button
            type="button"
            onClick={handleContinue}
            disabled={!selected}
            style={{
              background: selected
                ? 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)'
                : 'rgba(255,138,0,0.2)',
              color: selected ? '#F8F5F0' : '#B8AFA3',
              border: 'none',
              cursor: selected ? 'pointer' : 'not-allowed',
              padding: mobile ? '18px 32px' : '20px 44px',
              borderRadius: '14px',
              fontSize: mobile ? '15px' : '16px',
              fontWeight: 700,
              letterSpacing: '-0.015em',
              fontFamily: 'inherit',
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              boxShadow: selected
                ? '0 12px 40px rgba(255,138,0,0.35), 0 0 24px rgba(255,176,0,0.15)'
                : 'none',
              transition: 'transform 300ms cubic-bezier(0.16,1,0.3,1), box-shadow 300ms cubic-bezier(0.16,1,0.3,1), background 300ms, color 300ms',
            }}
            onMouseEnter={e => {
              if (!selected) return;
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 18px 56px rgba(255,138,0,0.5), 0 0 40px rgba(255,176,0,0.3)';
              e.currentTarget.style.background = 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)';
            }}
            onMouseLeave={e => {
              if (!selected) return;
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(255,138,0,0.35), 0 0 24px rgba(255,176,0,0.15)';
              e.currentTarget.style.background = 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)';
            }}
          >
            Pick my package
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <p style={{
            marginTop: '18px', color: '#B8AFA3',
            fontSize: '12px', letterSpacing: '-0.01em',
            fontFamily: "'JetBrains Mono', monospace",
            minHeight: '18px',
          }}>
            {selected
              ? 'Starter · Pro · VIP — pick the one that fits your release.'
              : 'Select a release type to continue.'}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}


/* ─── Main ScheduleContent ────────────────────────────────────── */
function ScheduleContent({ onSelect } = {}) {
  const w = useWindowWidth();
  const mobile = w < 768;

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
          <PremiumEyebrow>Schedule</PremiumEyebrow>
          <h1 style={{
            fontSize: mobile ? 'clamp(40px,11vw,60px)' : 'clamp(56px,7vw,96px)',
            fontWeight: 800, letterSpacing: '-0.045em',
            lineHeight: 1.02, color: '#F8F5F0', margin: '0 0 24px',
          }}>
            Prepare before<br/>
            <span style={{ background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>the drop.</span>
          </h1>
          <p style={{ color: '#B8AFA3', fontSize: mobile ? '15px' : '18px', letterSpacing: '-0.01em', lineHeight: 1.6, maxWidth: '620px', margin: '0 auto' }}>
            Schedule a campaign ahead of your release. When the track drops, the ads are already live — capturing the window that matters most.
          </p>
        </FadeIn>
      </section>

      {/* THE WINDOW — why 24-48h matters */}
      <WindowStat mobile={mobile} />

      {/* TIMELINE — the centerpiece */}
      <ScheduleTimeline mobile={mobile} />

      {/* PILLARS */}
      <SchedulePillars mobile={mobile} />

      {/* QUIET CLOSE */}
      <ScheduleClose mobile={mobile} />

      {/* CTA — opens a modal form (no search bar — the song isn't out yet) */}
      <ScheduleCta mobile={mobile} />
    </>
  );
}

Object.assign(window, { ScheduleContent });