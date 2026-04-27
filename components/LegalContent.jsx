/**
 * LegalContent — the Legal page body for Aerise.
 *
 * Structure:
 *   1. Trust Hero       — "A registered Canadian corporation."
 *   2. Proof Cards      — Corporation number, Business number, Legal entity
 *   3. Exhibit          — Official screenshot from Corporations Canada
 *                         (framed, watermarked, with verify CTA)
 *   4. Legal tabs       — Notice / Privacy / Terms / Refund
 *   5. Four full docs   — English legal copy, Meta/Stripe/PIPEDA compliant
 */

/* ────────────────────────────────────────────────────────────────
 * Constants — single source of truth for legal facts
 * ──────────────────────────────────────────────────────────────── */
const LEGAL_ENTITY = {
  name: 'Aesthetics Records Inc.',
  tradeName: 'Aerise',
  relationship: 'Aerise is a division of Aesthetics Records Inc.',
  corpNumber: '1663235-1',
  businessNumber: '790244560RC0001',
  status: 'Active',
  jurisdiction: 'Federal — Canada',
  address: {
    line1: '1188 Rue Saint-Antoine O',
    line2: 'Montréal, QC H3C 1B4',
    country: 'Canada',
  },
  incorporatedUnder: 'Canada Business Corporations Act',
  registryUrl: 'https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html',
  contactEmail: 'nico@aestheticsrec.com',
  lastUpdated: 'April 26, 2026',
};

const LEGAL_COLORS = {
  bg:         '#050403',
  bgSoft:     '#0B0806',
  ink:        '#F8F5F0',
  inkSoft:    '#F8F5F0',
  inkMute:    '#746A5F',
  inkDim:     '#746A5F',
  violet:     '#FF5A00',
  violetDeep: '#FF5A00',
  violetPop:  '#FF8A00',
  violetSoft: '#FFB000',
  verifyGreen: '#4AE3A0', // reserved for "VERIFIED" badges
};

/* ════════════════════════════════════════════════════════════════
 * 1. TRUST HERO
 * ════════════════════════════════════════════════════════════════ */
function TrustHero({ mobile }) {
  return (
    <section style={{
      position: 'relative',
      padding: mobile ? '140px 20px 60px' : '180px 48px 80px',
      overflow: 'hidden',
      textAlign: 'center',
    }}>
      {/* Ambient */}
      <div style={{
        position: 'absolute',
        top: '40%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: mobile ? '700px' : '1200px',
        height: mobile ? '500px' : '700px',
        maxWidth: '150vw',
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,138,0,0.12) 0%, rgba(255,138,0,0.05) 45%, transparent 75%)',
        filter: 'blur(48px)',
      }} />

      <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
        {/* Eyebrow badge — "VERIFIED ENTITY" with maple leaf */}
        <FadeIn>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            padding: '8px 18px',
            borderRadius: '100px',
            background: 'rgba(74,227,160,0.08)',
            border: '1px solid rgba(74,227,160,0.22)',
            marginBottom: mobile ? '32px' : '40px',
          }}>
            {/* Maple leaf SVG */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill={LEGAL_COLORS.verifyGreen}>
              <path d="M12 2 L13.5 6 L17 5 L15.5 8.5 L19 9 L16.5 11.5 L20 13 L15 14 L16 18 L12.5 16 L12 20 L11.5 16 L8 18 L9 14 L4 13 L7.5 11.5 L5 9 L8.5 8.5 L7 5 L10.5 6 Z"/>
            </svg>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px', fontWeight: 700,
              letterSpacing: '0.28em', textTransform: 'uppercase',
              color: LEGAL_COLORS.verifyGreen,
            }}>
              Verified Canadian entity
            </span>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: LEGAL_COLORS.verifyGreen,
              boxShadow: `0 0 10px ${LEGAL_COLORS.verifyGreen}`,
              animation: 'legalDotPulse 2.4s ease-in-out infinite',
            }} />
          </div>
        </FadeIn>

        {/* Main headline */}
        <FadeIn delay={100}>
          <h1 style={{
            fontSize: mobile ? 'clamp(32px,8.5vw,44px)' : 'clamp(48px,5.2vw,76px)',
            fontWeight: 800,
            letterSpacing: '-0.045em',
            lineHeight: 1.02,
            color: LEGAL_COLORS.ink,
            margin: '0 0 24px',
            textWrap: 'balance',
          }}>
            A registered<br/>
            <span style={{
              background: `linear-gradient(135deg, ${LEGAL_COLORS.violet} 0%, ${LEGAL_COLORS.violetPop} 50%, ${LEGAL_COLORS.violetSoft} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Canadian corporation.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p style={{
            color: LEGAL_COLORS.inkMute,
            fontSize: mobile ? '15px' : '17px',
            lineHeight: 1.65,
            letterSpacing: '-0.01em',
            maxWidth: '620px',
            margin: '0 auto',
          }}>
            Aerise is a division of <strong style={{ color: LEGAL_COLORS.ink, fontWeight: 600 }}>Aesthetics Records Inc.</strong>,
            legally incorporated under the <em>Canada Business Corporations Act</em>.
            Every fact on this page can be verified in the federal registry of Corporations Canada in under ten seconds.
          </p>
        </FadeIn>
      </div>

      <style>{`
        @keyframes legalDotPulse {
          0%, 100% { transform: scale(1);   opacity: 1; }
          50%      { transform: scale(1.4); opacity: 0.6; }
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 2. PROOF CARDS
 * ════════════════════════════════════════════════════════════════ */
function ProofCards({ mobile }) {
  const cards = [
    {
      label: 'Corporation Number',
      value: LEGAL_ENTITY.corpNumber,
      sub: 'Corporations Canada · ISED',
      hint: 'Federal registry identifier',
      accent: LEGAL_COLORS.violet,
      rgb: '139,92,255',
    },
    {
      label: 'Business Number',
      value: LEGAL_ENTITY.businessNumber,
      sub: 'Canada Revenue Agency (CRA)',
      hint: 'Federal tax identifier',
      accent: LEGAL_COLORS.violetPop,
      rgb: '201,76,255',
      highlighted: true,
    },
    {
      label: 'Registered Office',
      value: LEGAL_ENTITY.address.line1,
      sub: `${LEGAL_ENTITY.address.line2} · ${LEGAL_ENTITY.address.country}`,
      hint: 'Declared head office',
      accent: LEGAL_COLORS.violetSoft,
      rgb: '231,200,255',
    },
  ];

  return (
    <section style={{
      padding: mobile ? '40px 20px 60px' : '40px 48px 100px',
      maxWidth: '1200px',
      margin: '0 auto',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)',
        gap: mobile ? '16px' : '20px',
      }}>
        {cards.map((c, i) => (
          <FadeIn key={c.label} delay={i * 100}>
            <ProofCard {...c} mobile={mobile} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProofCard({ label, value, sub, hint, accent, rgb, highlighted, mobile }) {
  return (
    <div style={{
      position: 'relative',
      padding: mobile ? '24px 22px' : '28px 26px',
      borderRadius: '18px',
      background: highlighted
        ? `linear-gradient(180deg, rgba(${rgb},0.08) 0%, rgba(5,4,3,0.4) 100%)`
        : `linear-gradient(180deg, rgba(${rgb},0.04) 0%, rgba(5,4,3,0.3) 100%)`,
      border: `1px solid rgba(${rgb},${highlighted ? 0.3 : 0.16})`,
      overflow: 'hidden',
      height: '100%',
    }}>
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px',
        background: `linear-gradient(90deg, transparent, rgba(${rgb},0.6), transparent)`,
      }} />

      {/* Label with pulsing dot */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        marginBottom: '16px',
      }}>
        <span style={{
          width: '7px', height: '7px', borderRadius: '50%',
          background: accent,
          boxShadow: `0 0 10px ${accent}`,
          animation: 'legalDotPulse 2.4s ease-in-out infinite',
        }} />
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px', fontWeight: 700,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: LEGAL_COLORS.inkSoft,
        }}>
          {label}
        </span>
      </div>

      {/* Value */}
      <div style={{
        color: LEGAL_COLORS.ink,
        fontSize: mobile ? '20px' : 'clamp(22px,1.8vw,26px)',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        fontFamily: "'JetBrains Mono', monospace",
        lineHeight: 1.15,
        marginBottom: '10px',
        wordBreak: 'break-word',
      }}>
        {value}
      </div>

      {/* Sub */}
      <div style={{
        color: LEGAL_COLORS.inkMute,
        fontSize: '12px',
        lineHeight: 1.5,
        marginBottom: '14px',
      }}>
        {sub}
      </div>

      {/* Hint with check icon */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '8px 12px',
        borderRadius: '8px',
        background: 'rgba(74,227,160,0.06)',
        border: '1px solid rgba(74,227,160,0.14)',
      }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
          <path d="M2.5 6L5 8.5L9.5 3.5" stroke={LEGAL_COLORS.verifyGreen} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span style={{
          color: LEGAL_COLORS.verifyGreen,
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          {hint}
        </span>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 3. EXHIBIT — the official screenshot in a framed "OFFICIAL RECORD"
 * ════════════════════════════════════════════════════════════════ */
function Exhibit({ mobile }) {
  const [hoverCta, setHoverCta] = React.useState(false);

  return (
    <section style={{
      position: 'relative',
      padding: mobile ? '40px 20px 80px' : '60px 48px 120px',
      maxWidth: '1100px',
      margin: '0 auto',
    }}>
      {/* Ambient behind frame */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: '900px', height: '500px',
        maxWidth: '120%',
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,138,0,0.10) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }} />

      <div style={{ position: 'relative', textAlign: 'center' }}>
        <FadeIn>
          <div style={{
            color: LEGAL_COLORS.inkDim,
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            fontFamily: "'JetBrains Mono', monospace",
            marginBottom: '16px',
          }}>
            Exhibit · Official Record
          </div>
        </FadeIn>

        <FadeIn delay={80}>
          <h2 style={{
            fontSize: mobile ? 'clamp(26px,7vw,34px)' : 'clamp(36px,4vw,52px)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            color: LEGAL_COLORS.ink,
            margin: '0 0 16px',
            textWrap: 'balance',
          }}>
            Straight from the<br/>Government of Canada.
          </h2>
        </FadeIn>

        <FadeIn delay={160}>
          <p style={{
            color: LEGAL_COLORS.inkMute,
            fontSize: mobile ? '14px' : '16px',
            lineHeight: 1.6,
            maxWidth: '540px',
            margin: '0 auto 48px',
          }}>
            A direct screenshot from the federal corporate registry operated by Innovation,
            Science and Economic Development Canada. You can reproduce this search yourself in seconds.
          </p>
        </FadeIn>

        {/* THE FRAME — glass container with watermark + screenshot */}
        <FadeIn delay={240}>
          <div style={{
            position: 'relative',
            padding: mobile ? '12px' : '20px',
            borderRadius: '20px',
            background: 'linear-gradient(180deg, rgba(255,138,0,0.1) 0%, rgba(5,4,3,0.6) 100%)',
            border: '1px solid rgba(255,138,0,0.28)',
            boxShadow: '0 32px 80px rgba(255,138,0,0.18)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            marginBottom: mobile ? '32px' : '48px',
            overflow: 'hidden',
          }}>
            {/* Top frame header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: mobile ? '4px 8px 12px' : '6px 12px 16px',
              borderBottom: '1px solid rgba(255,138,0,0.14)',
              marginBottom: mobile ? '12px' : '16px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* Traffic lights (window-style) */}
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
              </div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: mobile ? '9px' : '10px',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: LEGAL_COLORS.inkDim,
                textAlign: 'center',
                flex: 1,
              }}>
                ised-isde.canada.ca / cc / lgcy / fdrlCrpSrch
              </div>
              {/* Empty spacer for symmetry */}
              <div style={{ width: '48px' }} />
            </div>

            {/* Screenshot + watermark overlay */}
            <div style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              background: '#ffffff',
              minHeight: mobile ? '160px' : '280px',
            }}>
              <img
                src="https://aesthetics-media.b-cdn.net/screenshoteasy%20-%202026-04-24T001734.370.png"
                alt="Aesthetics Records Inc. — Corporations Canada federal registry"
                loading="eager"
                decoding="async"
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                }}
              />
              {/* OFFICIAL RECORD watermark — diagonal stamp */}
              <div style={{
                position: 'absolute',
                top: mobile ? '12px' : '16px',
                right: mobile ? '12px' : '16px',
                padding: mobile ? '6px 10px' : '8px 14px',
                borderRadius: '6px',
                background: 'rgba(255,176,0,0.92)',
                border: '1px solid rgba(255,255,255,0.4)',
                boxShadow: '0 8px 24px rgba(255,138,0,0.4)',
                transform: 'rotate(-4deg)',
                pointerEvents: 'none',
              }}>
                <div style={{
                  color: '#FFFFFF',
                  fontSize: mobile ? '9px' : '10px',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  fontFamily: "'JetBrains Mono', monospace",
                  lineHeight: 1.1,
                }}>
                  Official
                </div>
                <div style={{
                  color: '#FFFFFF',
                  fontSize: mobile ? '8px' : '9px',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  fontFamily: "'JetBrains Mono', monospace",
                  opacity: 0.85,
                  marginTop: '1px',
                }}>
                  Record
                </div>
              </div>
            </div>

            {/* Bottom frame caption */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: mobile ? '12px 4px 0' : '16px 8px 0',
              flexWrap: 'wrap',
            }}>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: LEGAL_COLORS.inkDim,
                letterSpacing: '0.1em',
              }}>
                Search: “AESTHETICS RECORDS INC” — 1 result, 1 returned.
              </div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: LEGAL_COLORS.inkDim,
                letterSpacing: '0.1em',
              }}>
                Retrieved {LEGAL_ENTITY.lastUpdated}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* CTA — verify it yourself */}
        <FadeIn delay={320}>
          <a
            href={LEGAL_ENTITY.registryUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoverCta(true)}
            onMouseLeave={() => setHoverCta(false)}
            style={{
              position: 'relative',
              overflow: 'hidden',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: mobile ? '16px 28px' : '18px 36px',
              borderRadius: '100px',
              background: LEGAL_COLORS.bg,
              color: LEGAL_COLORS.ink,
              border: `1px solid ${hoverCta ? LEGAL_COLORS.violetPop : 'rgba(255,138,0,0.4)'}`,
              fontSize: mobile ? '14px' : '15px',
              fontWeight: 600,
              letterSpacing: '-0.01em',
              textDecoration: 'none',
              transform: hoverCta ? 'translateY(-2px)' : 'translateY(0)',
              transition: 'border-color 400ms cubic-bezier(0.16,1,0.3,1), transform 400ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <span style={{
              position: 'absolute', inset: 0,
              background: hoverCta
                ? 'radial-gradient(ellipse 80% 100% at 50% 50%, rgba(255,176,0,0.3), transparent 70%)'
                : 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255,138,0,0.1), transparent 70%)',
              transition: 'background 400ms cubic-bezier(0.16,1,0.3,1)',
              pointerEvents: 'none',
            }} />
            <span style={{
              position: 'absolute', inset: '-2px',
              borderRadius: '100px',
              boxShadow: hoverCta
                ? '0 0 40px rgba(255,176,0,0.4), 0 12px 32px rgba(255,138,0,0.3)'
                : '0 8px 20px rgba(255,138,0,0.12)',
              transition: 'box-shadow 400ms cubic-bezier(0.16,1,0.3,1)',
              pointerEvents: 'none',
            }} />
            <span style={{ position: 'relative', zIndex: 1 }}>Verify on Corporations Canada</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{
              position: 'relative', zIndex: 1, flexShrink: 0,
              transform: hoverCta ? 'translate(2px,-2px)' : 'translate(0,0)',
              transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1)',
            }}>
              <path d="M4 10L10 4M10 4H5M10 4V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </FadeIn>

        <FadeIn delay={400}>
          <p style={{
            marginTop: '20px',
            color: LEGAL_COLORS.inkDim,
            fontSize: '12px',
            fontStyle: 'italic',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '0.08em',
          }}>
            Opens a new tab on the official Government of Canada website.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 4. LEGAL TABS NAVIGATION
 * ════════════════════════════════════════════════════════════════ */
function LegalTabs({ active, onChange, mobile }) {
  const tabs = [
    { id: 'notice',   label: 'Legal Notice',     short: 'Notice'   },
    { id: 'privacy',  label: 'Privacy Policy',   short: 'Privacy'  },
    { id: 'terms',    label: 'Terms of Service', short: 'Terms'    },
    { id: 'refund',   label: 'Refund Policy',    short: 'Refund'   },
  ];

  return (
    <div style={{
      position: 'sticky',
      top: '64px',
      zIndex: 50,
      padding: mobile ? '16px 20px' : '20px 48px',
      background: 'rgba(5,5,8,0.92)',
      backdropFilter: 'blur(20px) saturate(160%)',
      WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      borderBottom: '1px solid rgba(255,138,0,0.08)',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: mobile ? '4px' : '8px',
        maxWidth: '900px',
        margin: '0 auto',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
      }}>
        {tabs.map(t => {
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              style={{
                position: 'relative',
                padding: mobile ? '8px 14px' : '10px 20px',
                borderRadius: '100px',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(255,138,0,0.2), rgba(255,176,0,0.15))'
                  : 'transparent',
                border: `1px solid ${isActive ? 'rgba(255,176,0,0.4)' : 'rgba(255,255,255,0.06)'}`,
                color: isActive ? LEGAL_COLORS.ink : LEGAL_COLORS.inkMute,
                fontSize: mobile ? '12px' : '13px',
                fontWeight: 600,
                letterSpacing: '-0.01em',
                fontFamily: 'inherit',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'background 300ms, border-color 300ms, color 300ms, transform 300ms',
                flexShrink: 0,
              }}
            >
              {mobile ? t.short : t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
 * 5. THE FOUR LEGAL DOCUMENTS
 * ════════════════════════════════════════════════════════════════ */

/** Shared styling helpers for legal docs */
const DocWrapper = ({ title, children, mobile }) => (
  <section style={{
    padding: mobile ? '40px 20px 80px' : '60px 48px 120px',
    maxWidth: '820px',
    margin: '0 auto',
  }}>
    <div style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px', fontWeight: 600,
      letterSpacing: '0.28em', textTransform: 'uppercase',
      color: LEGAL_COLORS.inkDim,
      marginBottom: '14px',
    }}>
      Last updated · {LEGAL_ENTITY.lastUpdated}
    </div>
    <h2 style={{
      fontSize: mobile ? 'clamp(28px,7vw,36px)' : 'clamp(36px,3.6vw,48px)',
      fontWeight: 800,
      letterSpacing: '-0.035em',
      lineHeight: 1.1,
      color: LEGAL_COLORS.ink,
      margin: '0 0 40px',
    }}>
      {title}
    </h2>
    <div style={{
      color: LEGAL_COLORS.inkSoft,
      fontSize: mobile ? '14px' : '15px',
      lineHeight: 1.75,
      letterSpacing: '-0.005em',
    }}>
      {children}
    </div>
  </section>
);

const DocH3 = ({ children }) => (
  <h3 style={{
    color: LEGAL_COLORS.ink,
    fontSize: '18px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    marginTop: '36px',
    marginBottom: '12px',
  }}>{children}</h3>
);

const DocP = ({ children }) => (
  <p style={{
    margin: '0 0 16px',
    color: LEGAL_COLORS.inkSoft,
  }}>{children}</p>
);

const DocUL = ({ children }) => (
  <ul style={{
    listStyle: 'none',
    padding: 0,
    margin: '0 0 20px',
  }}>{children}</ul>
);

const DocLI = ({ children }) => (
  <li style={{
    position: 'relative',
    paddingLeft: '20px',
    marginBottom: '8px',
    color: LEGAL_COLORS.inkSoft,
  }}>
    <span style={{
      position: 'absolute',
      left: 0, top: '10px',
      width: '6px', height: '6px', borderRadius: '50%',
      background: LEGAL_COLORS.violetPop,
    }} />
    {children}
  </li>
);

const DocKV = ({ k, v }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'minmax(160px, 180px) 1fr',
    gap: '16px',
    padding: '10px 0',
    borderBottom: '1px solid rgba(255,255,255,0.04)',
  }}>
    <span style={{
      color: LEGAL_COLORS.inkDim,
      fontSize: '12px',
      fontWeight: 600,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      fontFamily: "'JetBrains Mono', monospace",
    }}>{k}</span>
    <span style={{ color: LEGAL_COLORS.ink, fontWeight: 500 }}>{v}</span>
  </div>
);

/* ────────────────────────────────────────────────────────────────
 * Legal Notice
 * ──────────────────────────────────────────────────────────────── */
function DocLegalNotice({ mobile }) {
  return (
    <DocWrapper title="Legal Notice" mobile={mobile}>
      <DocP>
        <strong style={{ color: LEGAL_COLORS.ink, fontWeight: 600 }}>Aerise</strong> is a
        division of <strong style={{ color: LEGAL_COLORS.ink, fontWeight: 600 }}>{LEGAL_ENTITY.name}</strong>,
        a federally incorporated Canadian corporation. All legal obligations,
        contracts and liabilities arising from the use of this website are held by {LEGAL_ENTITY.name}.
        The following information is published in accordance with Canadian federal corporate
        law and applicable consumer-protection disclosure requirements.
      </DocP>

      <DocH3>Publisher of the website</DocH3>
      <div style={{ margin: '0 0 28px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <DocKV k="Legal name"           v={LEGAL_ENTITY.name} />
        <DocKV k="Operating as"         v={`${LEGAL_ENTITY.tradeName} (a division of ${LEGAL_ENTITY.name})`} />
        <DocKV k="Legal form"           v="Corporation incorporated under the Canada Business Corporations Act (R.S.C., 1985, c. C-44)" />
        <DocKV k="Corporation number"   v={LEGAL_ENTITY.corpNumber} />
        <DocKV k="Business number"      v={LEGAL_ENTITY.businessNumber} />
        <DocKV k="Status"               v={LEGAL_ENTITY.status} />
        <DocKV k="Jurisdiction"         v={LEGAL_ENTITY.jurisdiction} />
        <DocKV k="Registered office"    v={`${LEGAL_ENTITY.address.line1}, ${LEGAL_ENTITY.address.line2}, ${LEGAL_ENTITY.address.country}`} />
        <DocKV k="Contact"              v={LEGAL_ENTITY.contactEmail} />
      </div>

      <DocH3>Director of publication</DocH3>
      <DocP>
        The director of publication is the sole director of {LEGAL_ENTITY.name}. All editorial
        content on this website is published under the responsibility of the corporation.
      </DocP>

      <DocH3>Hosting</DocH3>
      <DocP>
        The website <strong>aerise.com</strong> is hosted by <strong>Vercel Inc.</strong>,
        440 N Barranca Avenue #4133, Covina, CA 91723, United States.
        Operational availability, delivery network and server infrastructure are managed by Vercel.
      </DocP>

      <DocH3>Intellectual property</DocH3>
      <DocP>
        All content displayed on this website — including but not limited to text, graphics,
        photographs, illustrations, logos, audio, video, code, layouts and design — is the
        exclusive property of {LEGAL_ENTITY.name} or its licensors, and is protected by Canadian
        and international copyright, trademark and intellectual-property laws.
      </DocP>
      <DocP>
        Any reproduction, representation, modification, republication, adaptation, distribution or
        transmission, in whole or in part, of the website’s content, by any means or on any medium,
        is strictly prohibited without the prior written consent of {LEGAL_ENTITY.name}. Any
        unauthorized use may constitute counterfeiting and be subject to civil and criminal
        proceedings under applicable law.
      </DocP>

      <DocH3>Trademarks</DocH3>
      <DocP>
        “Aerise”, the Aerise logo, “Aesthetics+” and any associated marks,
        names or slogans used on this website are trademarks of {LEGAL_ENTITY.name}. Third-party
        names, marks or logos referenced on this website (including but not limited to Spotify,
        Meta, Instagram, Stripe and Vercel) remain the property of their respective owners and are
        used for identification purposes only.
      </DocP>

      <DocH3>Applicable law</DocH3>
      <DocP>
        This legal notice, the use of this website, and all relationships between
        {` ${LEGAL_ENTITY.name} `}
        and its visitors or clients are governed by the laws of the Province of Quebec and the
        federal laws of Canada applicable therein. Any dispute shall fall under the exclusive
        jurisdiction of the competent courts sitting in Montréal, Québec.
      </DocP>

      <DocH3>Contact</DocH3>
      <DocP>
        For any request related to this legal notice, including take-down requests, intellectual
        property notices or legal inquiries, please contact us at{' '}
        <a href={`mailto:${LEGAL_ENTITY.contactEmail}`} style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
          {LEGAL_ENTITY.contactEmail}
        </a>.
      </DocP>
    </DocWrapper>
  );
}

/* ────────────────────────────────────────────────────────────────
 * Privacy Policy
 * ──────────────────────────────────────────────────────────────── */
function DocPrivacy({ mobile }) {
  return (
    <DocWrapper title="Privacy Policy" mobile={mobile}>
      <DocP>
        {LEGAL_ENTITY.name} (“we”, “us”, “our”) respects your privacy. This Privacy Policy
        explains what personal information we collect, why we collect it, how we use it, and the
        choices you have. This policy is designed to comply with the Canadian
        <em> Personal Information Protection and Electronic Documents Act</em> (PIPEDA),
        Quebec’s <em>Act to modernize legislative provisions as regards the protection of personal
        information</em> (commonly known as “Law 25”), and applicable international requirements
        including the EU General Data Protection Regulation (GDPR) for visitors located in the
        European Economic Area.
      </DocP>

      <DocH3>1. Who we are</DocH3>
      <DocP>
        The data controller is {LEGAL_ENTITY.name}, a federally incorporated Canadian corporation
        (Corporation Number {LEGAL_ENTITY.corpNumber}; CRA Business Number
        {` ${LEGAL_ENTITY.businessNumber}`}), with registered office at{' '}
        {LEGAL_ENTITY.address.line1}, {LEGAL_ENTITY.address.line2}, {LEGAL_ENTITY.address.country}.
        Aerise is a division of {LEGAL_ENTITY.name} and operates under that legal entity.
      </DocP>
      <DocP>
        Questions about this policy, requests for access, correction, or deletion of your data
        should be sent to{' '}
        <a href={`mailto:${LEGAL_ENTITY.contactEmail}`} style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
          {LEGAL_ENTITY.contactEmail}
        </a>.
      </DocP>

      <DocH3>2. What we collect</DocH3>
      <DocP>We collect the following categories of information:</DocP>
      <DocUL>
        <DocLI>
          <strong>Contact information</strong> you provide directly — name, email address, phone
          number, social-media handle (e.g. Instagram username), artist name, Spotify artist URL,
          and any message content you submit through our forms or direct messages.
        </DocLI>
        <DocLI>
          <strong>Payment information</strong> processed through our payment provider, Stripe, Inc.
          (see Section 4). We do not store full payment-card numbers on our servers.
        </DocLI>
        <DocLI>
          <strong>Campaign information</strong> — the tracks, links, creative assets and
          instructions you provide for the purpose of running your marketing campaign.
        </DocLI>
        <DocLI>
          <strong>Technical data</strong> — IP address, browser type and version, device type,
          operating system, referring URL, pages visited, time stamps and similar telemetry,
          collected automatically when you browse our website.
        </DocLI>
        <DocLI>
          <strong>Marketing performance data</strong> — aggregated and anonymized metrics from
          third-party platforms used to deliver your campaign (e.g. Meta Ads reports, Spotify for
          Artists metrics, Instagram insights).
        </DocLI>
      </DocUL>

      <DocH3>3. Why we collect it (legal basis)</DocH3>
      <DocP>We use your personal information for the following purposes:</DocP>
      <DocUL>
        <DocLI>To provide, operate, and deliver the services you purchase (contractual basis).</DocLI>
        <DocLI>To process payments, issue receipts and manage refunds (contractual basis and legal obligation).</DocLI>
        <DocLI>To respond to your inquiries and provide customer support (legitimate interest).</DocLI>
        <DocLI>To improve our website, services, and marketing (legitimate interest, with analytics anonymization where possible).</DocLI>
        <DocLI>To send transactional or service-related communications (contractual basis) and, with your prior consent, occasional marketing communications (you may unsubscribe at any time).</DocLI>
        <DocLI>To comply with applicable legal, tax, and accounting obligations (legal obligation).</DocLI>
      </DocUL>

      <DocH3>4. Third-party services we use</DocH3>
      <DocP>
        We rely on trusted third parties to deliver our services. These providers act as processors
        or independent controllers under their own privacy policies. By using our website or
        purchasing our services, you acknowledge that certain data may be transferred to and
        processed by:
      </DocP>
      <DocUL>
        <DocLI>
          <strong>Stripe, Inc.</strong> — payment processing. When you purchase a pack, Stripe
          collects your payment credentials directly on its secure infrastructure.
          See <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>stripe.com/privacy</a>.
        </DocLI>
        <DocLI>
          <strong>Meta Platforms, Inc. (Facebook / Instagram)</strong> — our website embeds the
          Meta Pixel and Conversions API for advertising analytics and audience measurement. Meta
          may collect your IP address, browser events and behavioural signals. See{' '}
          <a href="https://www.facebook.com/policy.php" target="_blank" rel="noopener noreferrer" style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
            facebook.com/policy.php
          </a>.
        </DocLI>
        <DocLI>
          <strong>Google LLC</strong> — Google Analytics for aggregated audience measurement. Data
          is collected with IP anonymization enabled where available. See{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
            policies.google.com/privacy
          </a>.
        </DocLI>
        <DocLI>
          <strong>Vercel Inc.</strong> — website hosting and delivery. Vercel may process server
          logs including IP addresses.
        </DocLI>
        <DocLI>
          <strong>Spotify AB</strong> and <strong>Meta (Instagram)</strong> advertising systems —
          used to deliver campaigns on your behalf. No personal data about you is shared with these
          platforms beyond what is strictly necessary to execute the campaign.
        </DocLI>
      </DocUL>

      <DocH3>5. Cookies and similar technologies</DocH3>
      <DocP>
        We use cookies and similar technologies to operate our website, remember preferences,
        measure audience and deliver relevant advertising. You can accept or refuse non-essential
        cookies at any time through your browser settings. Essential cookies required for the basic
        functioning of the website cannot be disabled.
      </DocP>

      <DocH3>6. How long we keep your data</DocH3>
      <DocP>
        We retain your personal information only for as long as necessary to fulfill the purposes
        described in this policy, or as required by law. Typical retention periods:
      </DocP>
      <DocUL>
        <DocLI>Transactional records (invoices, receipts): 7 years, as required by Canadian tax law.</DocLI>
        <DocLI>Customer account and campaign data: for the duration of the business relationship plus 3 years.</DocLI>
        <DocLI>Marketing consent records: until withdrawal of consent, plus a short archival period.</DocLI>
        <DocLI>Website analytics data: typically up to 26 months, depending on the provider.</DocLI>
      </DocUL>

      <DocH3>7. International transfers</DocH3>
      <DocP>
        Some of our providers are located outside Canada (notably in the United States). When your
        data is transferred internationally, we rely on contractual and technical safeguards
        (including Standard Contractual Clauses, where applicable) to ensure an adequate level of
        protection.
      </DocP>

      <DocH3>8. Your rights</DocH3>
      <DocP>
        Subject to applicable law (PIPEDA, Law 25, GDPR), you have the right to:
      </DocP>
      <DocUL>
        <DocLI>Access the personal information we hold about you.</DocLI>
        <DocLI>Request correction of inaccurate or incomplete data.</DocLI>
        <DocLI>Request deletion of your data (“right to be forgotten”) subject to legal retention obligations.</DocLI>
        <DocLI>Withdraw consent for marketing communications at any time.</DocLI>
        <DocLI>Request portability of the data you provided to us.</DocLI>
        <DocLI>Object to processing based on legitimate interest.</DocLI>
        <DocLI>Lodge a complaint with the Office of the Privacy Commissioner of Canada, the Commission d’accès à l’information du Québec, or your local supervisory authority.</DocLI>
      </DocUL>
      <DocP>
        To exercise any of these rights, email us at{' '}
        <a href={`mailto:${LEGAL_ENTITY.contactEmail}`} style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
          {LEGAL_ENTITY.contactEmail}
        </a>. We will respond within 30 days.
      </DocP>

      <DocH3>9. Security</DocH3>
      <DocP>
        We implement reasonable technical and organizational measures to protect your personal
        information against unauthorized access, disclosure, alteration or destruction. No method
        of transmission over the internet is entirely secure, but we strive to use industry
        standards to safeguard your data.
      </DocP>

      <DocH3>10. Changes to this policy</DocH3>
      <DocP>
        We may update this Privacy Policy from time to time. The “Last updated” date at the top of
        this page reflects the most recent revision. Material changes will be communicated through
        our website or by email where appropriate.
      </DocP>
    </DocWrapper>
  );
}

/* ────────────────────────────────────────────────────────────────
 * Terms of Service
 * ──────────────────────────────────────────────────────────────── */
function DocTerms({ mobile }) {
  return (
    <DocWrapper title="Terms of Service" mobile={mobile}>
      <DocP>
        These Terms of Service (the “<strong>Terms</strong>”) govern your access to and use of the
        website <strong>aerise.com</strong> and the marketing services (the “<strong>Services</strong>”)
        offered by {LEGAL_ENTITY.name} (“<strong>we</strong>”, “<strong>us</strong>”, “<strong>our</strong>”).
        By purchasing any pack, submitting any form, or otherwise using the Services, you
        (“<strong>Client</strong>”, “<strong>you</strong>”) agree to be bound by these Terms.
      </DocP>

      <DocH3>1. Services offered</DocH3>
      <DocP>
        We provide paid marketing services designed to promote independent recording artists on
        Spotify and Instagram. Our standard offering includes four pack tiers:{' '}
        <strong>Starter, Pro, VIP</strong> and <strong>Schedule</strong>, as well as an invitation-only
        program, <strong>Aesthetics+</strong>. The price, scope and deliverables of each pack are
        described on the corresponding checkout page at the time of purchase.
      </DocP>
      <DocP>
        The Services consist primarily of: (i) Meta Ads (Facebook and Instagram) campaigns directing
        traffic to the Client’s Spotify content; (ii) for Aesthetics+, additional distribution
        through a curated reels network on Instagram. We act as a marketing-services provider; we
        do not own, operate or control Spotify, Meta or any other third-party platform.
      </DocP>

      <DocH3>2. No guarantee of results</DocH3>
      <DocP>
        <strong>The Services are a best-efforts obligation, not an obligation of result.</strong>
        {' '}While we apply industry best practices and actively manage your campaign, we do not and
        cannot guarantee any specific outcome including, without limitation: a minimum number of
        streams, saves, playlist placements, Instagram views, followers, engagement rates, algorithm
        behaviour, monthly listeners, revenue or any other performance metric. Algorithmic platforms
        such as Spotify and Instagram are controlled exclusively by their respective operators and
        may change their behaviour without notice.
      </DocP>

      <DocH3>3. Client responsibilities</DocH3>
      <DocP>You agree that:</DocP>
      <DocUL>
        <DocLI>You own, or have secured all necessary rights, licences and clearances to, the music, artwork, videos, lyrics and any other content you submit.</DocLI>
        <DocLI>Your content does not infringe any third-party intellectual-property, privacy, publicity or other right.</DocLI>
        <DocLI>Your content complies with the advertising policies of Meta and the content policies of Spotify and Instagram, and does not promote hate speech, violence, discrimination, fraud, or any illegal activity.</DocLI>
        <DocLI>You will provide accurate information (including your artist name, Spotify link, payment details) and respond in a timely manner to reasonable requests for materials or approvals.</DocLI>
        <DocLI>You are at least 18 years old (or the age of majority in your jurisdiction) and legally capable of entering into a binding contract.</DocLI>
      </DocUL>

      <DocH3>4. Payment</DocH3>
      <DocP>
        All prices are displayed in United States Dollars (USD) unless otherwise stated. Payment is
        due in full at the time of purchase through our payment processor, Stripe, Inc. Campaigns
        begin only after payment has been successfully collected. Taxes, if applicable, are added
        at checkout in accordance with Canadian and international rules.
      </DocP>

      <DocH3>5. Campaign launch and duration</DocH3>
      <DocP>
        Unless otherwise agreed in writing, standard packs launch within five (5) business days of
        payment, subject to receipt of all required materials from you. Campaign duration depends
        on the pack you purchase. “Scheduled” packs are set to launch on a specific release date
        chosen by you at checkout.
      </DocP>

      <DocH3>6. Modifications and cancellations</DocH3>
      <DocP>
        Once a campaign has <strong>launched</strong>, ads have been activated and/or reels have
        been seeded, the campaign cannot be modified retroactively. Cancellations made{' '}
        <strong>before</strong> campaign launch are eligible for a full refund under our{' '}
        <em>Refund Policy</em> (see the dedicated tab on this page).
      </DocP>

      <DocH3>7. Intellectual property</DocH3>
      <DocP>
        You retain all rights, title and interest in and to your submitted content. You grant us a
        limited, non-exclusive, royalty-free licence to use, reproduce, display and distribute your
        content solely for the purpose of delivering the Services. We retain all rights in our
        proprietary methods, templates, creative frameworks, tools and aggregated insights.
      </DocP>

      <DocH3>8. Confidentiality</DocH3>
      <DocP>
        Each party agrees to maintain the confidentiality of non-public information disclosed by
        the other party in connection with the Services. Public campaign performance data and
        aggregated industry statistics are not considered confidential.
      </DocP>

      <DocH3>9. Disclaimer of warranties</DocH3>
      <DocP>
        <strong>
          The Services and website are provided “as is” and “as available”, without warranty of
          any kind, express or implied,
        </strong>
        {' '}including but not limited to warranties of merchantability, fitness for a particular
        purpose, non-infringement, uninterrupted availability, error-free operation or accuracy of
        third-party data.
      </DocP>

      <DocH3>10. Limitation of liability</DocH3>
      <DocP>
        To the fullest extent permitted by applicable law, <strong>our total aggregate liability
        to you for any claim arising out of or in connection with the Services or these Terms shall
        not exceed the amount actually paid by you for the pack giving rise to the claim</strong>,
        during the twelve (12) months preceding the event. We shall not be liable for any
        indirect, incidental, consequential, special, exemplary or punitive damages, including
        loss of profits, revenue, data or goodwill. Nothing in these Terms limits liability that
        cannot be excluded under applicable consumer-protection law.
      </DocP>

      <DocH3>11. Indemnification</DocH3>
      <DocP>
        You agree to indemnify, defend and hold harmless {LEGAL_ENTITY.name}, its directors,
        officers, employees and contractors from and against any claim, liability, damage, loss or
        expense (including reasonable legal fees) arising out of: (i) your content; (ii) your
        breach of these Terms; or (iii) your violation of any applicable law or third-party right.
      </DocP>

      <DocH3>12. Force majeure</DocH3>
      <DocP>
        We shall not be liable for any failure or delay in performance caused by events beyond our
        reasonable control, including but not limited to platform outages, algorithm changes, API
        failures, policy changes by Meta, Spotify or Instagram, natural disasters, war, riots,
        pandemics or actions of governmental authorities.
      </DocP>

      <DocH3>13. Termination</DocH3>
      <DocP>
        We may suspend or terminate access to the Services with immediate effect if you breach
        these Terms, provide false information, engage in fraudulent activity, or if continued
        performance would violate applicable law or third-party platform policies. Termination
        does not entitle you to a refund for Services already rendered.
      </DocP>

      <DocH3>14. Governing law and jurisdiction</DocH3>
      <DocP>
        These Terms are governed by the laws of the Province of Quebec and the federal laws of
        Canada applicable therein, without regard to conflict-of-law principles. Any dispute
        arising out of or in connection with these Terms shall be submitted to the exclusive
        jurisdiction of the competent courts sitting in Montréal, Québec.
      </DocP>

      <DocH3>15. Changes</DocH3>
      <DocP>
        We may update these Terms from time to time. The “Last updated” date at the top of this
        page reflects the most recent version. Continued use of the Services after changes
        constitutes acceptance of the revised Terms.
      </DocP>

      <DocH3>16. Contact</DocH3>
      <DocP>
        Questions about these Terms may be sent to{' '}
        <a href={`mailto:${LEGAL_ENTITY.contactEmail}`} style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
          {LEGAL_ENTITY.contactEmail}
        </a>.
      </DocP>
    </DocWrapper>
  );
}

/* ────────────────────────────────────────────────────────────────
 * Refund Policy
 * ──────────────────────────────────────────────────────────────── */
function DocRefund({ mobile }) {
  return (
    <DocWrapper title="Refund Policy" mobile={mobile}>
      <DocP>
        This Refund Policy describes the conditions under which {LEGAL_ENTITY.name} will refund a
        purchase made through the website <strong>aerise.com</strong>. It applies to
        all marketing packs offered by the company, including Starter, Pro, VIP, Schedule, and
        Aesthetics+.
      </DocP>

      <DocH3>1. Core principle</DocH3>
      <DocP>
        Because our Services involve real advertising spend on third-party platforms (Meta Ads)
        and the activation of a curated distribution network (for Aesthetics+), the refund policy
        depends on a single clear threshold: <strong>whether the campaign has launched or not</strong>.
      </DocP>

      <div style={{
        margin: '24px 0 32px',
        padding: mobile ? '20px' : '24px',
        borderRadius: '14px',
        border: '1px solid rgba(255,138,0,0.24)',
        background: 'linear-gradient(180deg, rgba(255,138,0,0.06) 0%, rgba(5,4,3,0.3) 100%)',
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px', fontWeight: 700,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: LEGAL_COLORS.violetPop,
          marginBottom: '12px',
        }}>
          Summary
        </div>
        <div style={{ display: 'grid', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
              <circle cx="9" cy="9" r="8" stroke={LEGAL_COLORS.verifyGreen} strokeWidth="1.5"/>
              <path d="M5.5 9L8 11.5L12.5 6.5" stroke={LEGAL_COLORS.verifyGreen} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ color: LEGAL_COLORS.ink, fontSize: '14px', lineHeight: 1.5 }}>
              <strong>Before your campaign has launched</strong> — full refund, no questions asked.
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
              <circle cx="9" cy="9" r="8" stroke="rgba(255,140,140,0.7)" strokeWidth="1.5"/>
              <path d="M6 6L12 12M12 6L6 12" stroke="rgba(255,140,140,0.7)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span style={{ color: LEGAL_COLORS.ink, fontSize: '14px', lineHeight: 1.5 }}>
              <strong>Once your campaign has launched</strong> — no refund possible, as advertising spend and network activation have already been committed.
            </span>
          </div>
        </div>
      </div>

      <DocH3>2. What “launched” means</DocH3>
      <DocP>
        A campaign is considered “launched” as soon as <strong>any</strong> of the following has
        occurred:
      </DocP>
      <DocUL>
        <DocLI>A Meta Ads campaign has been set up and activated on your behalf;</DocLI>
        <DocLI>Advertising budget has been spent on your behalf, even partially;</DocLI>
        <DocLI>For Aesthetics+: any creator within the reels network has been briefed, booked or has posted content related to your track.</DocLI>
      </DocUL>
      <DocP>
        Until at least one of these events has taken place, your campaign is considered
        <strong> pre-launch</strong> and fully refundable.
      </DocP>

      <DocH3>3. How to request a refund</DocH3>
      <DocP>
        To request a refund, send an email to{' '}
        <a href={`mailto:${LEGAL_ENTITY.contactEmail}`} style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
          {LEGAL_ENTITY.contactEmail}
        </a>{' '}
        from the same email address used at checkout, with the following information:
      </DocP>
      <DocUL>
        <DocLI>Your full name and artist name.</DocLI>
        <DocLI>The pack you purchased (Starter, Pro, VIP, Schedule, or Aesthetics+).</DocLI>
        <DocLI>Your Stripe transaction reference or the email receipt.</DocLI>
        <DocLI>A short explanation of your request.</DocLI>
      </DocUL>

      <DocH3>4. Processing time</DocH3>
      <DocP>
        We will review your request and respond within <strong>5 business days</strong>. If eligible,
        the refund will be issued to your original payment method through Stripe. Please allow up
        to <strong>10 additional business days</strong> for the amount to appear on your statement,
        depending on your bank.
      </DocP>

      <DocH3>5. Chargebacks</DocH3>
      <DocP>
        We strongly encourage you to contact us first before initiating a chargeback with your
        bank. Most issues can be resolved quickly by email. Fraudulent chargebacks — i.e.
        chargebacks initiated after a campaign has launched or been completed — may result in the
        cost being recovered through legal channels, in addition to termination of the Services.
      </DocP>

      <DocH3>6. Mandatory legal rights</DocH3>
      <DocP>
        This Refund Policy does not limit any statutory right you may have under applicable
        consumer-protection law, including the Quebec <em>Consumer Protection Act</em>. Where a
        mandatory right conflicts with this policy, the mandatory right prevails.
      </DocP>

      <DocH3>7. Contact</DocH3>
      <DocP>
        Any question about this Refund Policy can be sent to{' '}
        <a href={`mailto:${LEGAL_ENTITY.contactEmail}`} style={{ color: LEGAL_COLORS.violetPop, textDecoration: 'none' }}>
          {LEGAL_ENTITY.contactEmail}
        </a>.
      </DocP>
    </DocWrapper>
  );
}

/* ════════════════════════════════════════════════════════════════
 * MAIN LEGAL CONTENT
 * ════════════════════════════════════════════════════════════════ */
function LegalContent() {
  const w = useWindowWidth();
  const mobile = w < 768;
  const [activeTab, setActiveTab] = React.useState('notice');

  // Allow deep-linking via hash: #privacy / #terms / #refund / #notice
  React.useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (['notice', 'privacy', 'terms', 'refund'].includes(hash)) {
      setActiveTab(hash);
      // Scroll to the tabs after a brief moment
      setTimeout(() => {
        document.getElementById('legal-docs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }
  }, []);

  function handleTabChange(tab) {
    setActiveTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
  }

  return (
    <>
      <TrustHero  mobile={mobile} />
      <ProofCards mobile={mobile} />
      <Exhibit    mobile={mobile} />

      {/* Divider label */}
      <div id="legal-docs" style={{
        position: 'relative',
        padding: mobile ? '40px 20px 20px' : '60px 48px 20px',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '16px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: LEGAL_COLORS.inkDim,
        }}>
          <span style={{
            width: '40px', height: '1px',
            background: `linear-gradient(90deg, transparent, ${LEGAL_COLORS.violet})`,
          }} />
          Legal documents
          <span style={{
            width: '40px', height: '1px',
            background: `linear-gradient(90deg, ${LEGAL_COLORS.violet}, transparent)`,
          }} />
        </div>
      </div>

      <LegalTabs active={activeTab} onChange={handleTabChange} mobile={mobile} />

      {activeTab === 'notice'  && <DocLegalNotice mobile={mobile} />}
      {activeTab === 'privacy' && <DocPrivacy     mobile={mobile} />}
      {activeTab === 'terms'   && <DocTerms       mobile={mobile} />}
      {activeTab === 'refund'  && <DocRefund      mobile={mobile} />}
    </>
  );
}

Object.assign(window, { LegalContent });