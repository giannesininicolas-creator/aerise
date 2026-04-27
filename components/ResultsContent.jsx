/**
 * ResultsContent — body of the Results page.
 * Sections:
 *   1) Hero
 *   2) Curved reviews (DOCX content, generic genre labels, subtle motion)
 *   3) Case studies grid (real Spotify artist images, no before/after)
 *   4) Aggregate numbers band (updated)
 *   5) CTA search bar
 */

const DOCX_REVIEWS = [
  { quote: "ngl I was skeptical at first but after like 10 days I started getting algorithm streams. Seeing plays from radio and daily mix now. Definitely worth it.", role: 'Hip-Hop artist' },
  { quote: "first time investing in promo like this and I'm actually impressed. Streams and saves went up and Spotify started pushing the track.", role: 'Hip-Hop artist' },
  { quote: "not gonna lie I tried other promo before but this actually helped my Spotify grow. Seeing real listeners and engagement.", role: 'Pop artist' },
  { quote: "after a few weeks the algorithm started picking up the track. Streams from radio and autoplay increased a lot.", role: 'EDM artist' },
];

const CASE_STUDY_FEATURED = [
  { img: 'https://aesthetics-media.b-cdn.net/IMG_8564.jpg', genre: 'Hip-Hop', tag: 'Algo picked up • Day 18' },
  { img: 'https://aesthetics-media.b-cdn.net/IMG_8565.jpg', genre: 'Hip-Hop', tag: 'Discover Weekly + Radio' },
  { img: 'https://aesthetics-media.b-cdn.net/IMG_8566.jpg', genre: 'Hip-Hop', tag: 'Sustained 6-week growth' },
  { img: 'https://aesthetics-media.b-cdn.net/IMG_8567.jpg', genre: 'Indie', tag: 'Editorial playlist add' },
  { img: 'https://aesthetics-media.b-cdn.net/IMG_8568.jpg', genre: 'Latin', tag: 'LATAM surge' },
  { img: 'https://aesthetics-media.b-cdn.net/IMG_8569.jpg', genre: 'Rock', tag: 'Radio pickup • Week 3' },
  { img: 'https://aesthetics-media.b-cdn.net/IMG_8570.jpg', genre: 'Alt', tag: 'Autoplay compounded' },
  { img: 'https://aesthetics-media.b-cdn.net/IMG_9627%20(1).jpg', genre: 'Hip-Hop', tag: 'Global reach unlocked' },
];
function Stars({ n = 5, size = 11 }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 5 }, (_, s) => (
        <svg key={s} width={size} height={size} viewBox="0 0 16 16" fill="none">
          <path d="M8 1.5l1.7 3.4 3.8.55-2.75 2.68.65 3.77L8 10.1 4.6 11.9l.65-3.77L2.5 5.45l3.8-.55L8 1.5z" fill={s < n ? '#FFB000' : 'rgba(255,176,0,0.2)'}/>
        </svg>
      ))}
    </div>
  );
}

function CurvedReviews({ mobile }) {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : '1fr 1fr',
        gap: mobile ? 14 : 20,
      }}>
        {DOCX_REVIEWS.map((r, i) => (
          <FadeIn key={i} delay={i * 60}>
            <div style={{
              position: 'relative',
              background: 'linear-gradient(180deg, #120D09 0%, #0B0806 100%)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16,
              padding: mobile ? '22px 20px' : '28px 26px',
              boxShadow: '0 12px 32px rgba(0,0,0,0.35), 0 0 40px rgba(255,176,0,0.05)',
              height: '100%',
              overflow: 'hidden',
            }}>
              {/* Subtle glow corner */}
              <div style={{
                position: 'absolute', top: -50, right: -50, width: 160, height: 160,
                background: 'radial-gradient(circle, rgba(255,176,0,0.12) 0%, transparent 70%)',
                filter: 'blur(24px)', pointerEvents: 'none',
              }} />
              <div style={{ position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <Stars n={5} size={13} />
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.35 }}>
                    <path d="M6 8h4l-2 6H4l2-6zM16 8h4l-2 6h-4l2-6z" fill="#FFB000"/>
                  </svg>
                </div>
                <p style={{
                  color: '#F8F5F0',
                  fontSize: mobile ? 14 : 15,
                  lineHeight: 1.6,
                  letterSpacing: '-0.01em',
                  margin: '0 0 20px',
                  fontWeight: 400,
                }}>
                  "{r.quote}"
                </p>
                <div style={{ paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{
                    color: '#FFB000',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    fontFamily: "'JetBrains Mono', monospace",
                  }}>
                    {r.role}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

function ArtistCaseCard({ c, i, featured, mobile }) {
  const hoverRef = React.useRef(null);
  return (
    <div
      ref={hoverRef}
      style={{
        position: 'relative',
        borderRadius: 18,
        overflow: 'hidden',
        background: '#0B0806',
        border: `1px solid ${featured ? 'rgba(255,176,0,0.25)' : 'rgba(255,255,255,0.06)'}`,
        aspectRatio: featured ? '1/1.1' : '1/1.15',
        boxShadow: featured ? '0 16px 48px rgba(255,138,0,0.15)' : '0 8px 24px rgba(0,0,0,0.3)',
        transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms, border-color 400ms',
        cursor: 'default',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'rgba(255,176,0,0.35)'; e.currentTarget.style.boxShadow = '0 28px 60px rgba(255,138,0,0.22)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = featured ? 'rgba(255,176,0,0.25)' : 'rgba(255,255,255,0.06)'; e.currentTarget.style.boxShadow = featured ? '0 16px 48px rgba(255,138,0,0.15)' : '0 8px 24px rgba(0,0,0,0.3)'; }}
    >
      <img src={c.img} alt="" loading="lazy" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', display: 'block',
      }} />
      {/* Bottom gradient for legibility */}
      {/* Subtle gradient for chip legibility only */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(5,5,8,0.35) 0%, transparent 25%)',
        pointerEvents: 'none',
      }} />

      {/* Genre chip top-left */}
      <div style={{
        position: 'absolute', top: 12, left: 12,
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: 'rgba(5,5,8,0.7)', backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,176,0,0.25)',
        padding: '5px 10px', borderRadius: 100,
      }}>
        <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#1DB954', boxShadow: '0 0 6px #1DB954' }} />
        <span style={{ color: '#F8F5F0', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
          {c.genre}
        </span>
      </div>

      {/* Bottom content: tag only */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: mobile ? 14 : 16 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          color: '#FFD166', fontSize: 10, fontWeight: 600,
          fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.02em',
          background: 'rgba(255,176,0,0.08)',
          border: '1px solid rgba(255,176,0,0.18)',
          padding: '4px 8px', borderRadius: 6,
        }}>
          <svg width="9" height="9" viewBox="0 0 16 16" fill="none"><path d="M2 11l4-4 3 3 5-6M9 4h4v4" stroke="#FFB000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          {c.tag}
        </div>
      </div>
    </div>
  );
}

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

  // formatting
  let display;
  if (value >= 1000 && value < 1000000) display = (v / 1000).toFixed(1).replace('.0', '') + 'K';
  else if (value >= 1000000) display = (v / 1000000).toFixed(0) + 'M';
  else display = v.toFixed(2).replace(/\.?0+$/, (m) => m.includes('.') ? m : '');

  // special cases (plain numbers)
  if (suffix === '__thousands') display = Math.round(v).toLocaleString();
  if (suffix === '__cpc') display = '$' + v.toFixed(2);
  if (suffix === '__stars') display = v.toFixed(2);

  return (
    <span ref={ref} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      {display}{suffix.startsWith('__') ? '' : suffix}
    </span>
  );
}

function ResultsContent({ onSelect } = {}) {
  const w = useWindowWidth();
  const mobile = w < 768;
  const pad = mobile ? '80px 20px' : '140px 48px';

  return (
    <>
      {/* HERO */}
      <section style={{
        padding: mobile ? '130px 20px 60px' : '180px 48px 60px',
        maxWidth: '1100px', margin: '0 auto', textAlign: 'center', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px', pointerEvents: 'none',
          background: 'radial-gradient(ellipse 50% 50% at 50% 30%, rgba(255,176,0,0.08) 0%, transparent 70%)',
        }} />
        <FadeIn>
          <div style={{ color: '#FFB000', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 20, fontFamily: "'JetBrains Mono', monospace" }}>
            Results
          </div>
          <h1 style={{
            fontSize: mobile ? 'clamp(40px,11vw,60px)' : 'clamp(56px,7vw,96px)',
            fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.02,
            color: '#F8F5F0', margin: '0 0 24px',
          }}>
            Numbers moved.<br/>
            <span style={{ background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Artists noticed.</span>
          </h1>
          <p style={{ color: '#B8AFA3', fontSize: mobile ? 15 : 18, letterSpacing: '-0.01em', lineHeight: 1.6, maxWidth: 600, margin: '0 auto' }}>
            Real campaigns, real streams, real algorithmic lift. Here's what artists who ran campaigns with us have to say — and the outcomes behind their words.
          </p>
        </FadeIn>
      </section>

      {/* CASE STUDIES — real artist images (moved up) */}
      <section style={{
        padding: pad,
        background: 'linear-gradient(180deg, #050403, #0B0806 40%, #050403)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <FadeIn>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginBottom: mobile ? 40 : 56 }}>
              <div>
                <div style={{ color: '#B8AFA3', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 16, fontFamily: "'JetBrains Mono', monospace" }}>
                  Artists we've worked with
                </div>
                <h2 style={{ fontSize: mobile ? 'clamp(30px,8.5vw,42px)' : 'clamp(40px,5vw,64px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05, color: '#F8F5F0', margin: 0 }}>
                  Real artists. Real results.
                </h2>
              </div>
              <p style={{ color: '#B8AFA3', fontSize: 14, letterSpacing: '-0.01em', maxWidth: 340, lineHeight: 1.55, margin: 0 }}>
                Every portrait below is a real Spotify profile from a campaign we ran.
              </p>
            </div>
          </FadeIn>
          <div style={{
            display: 'grid',
            gridTemplateColumns: mobile ? '1fr 1fr' : 'repeat(4, 1fr)',
            gap: mobile ? 10 : 16,
          }}>
            {CASE_STUDY_FEATURED.map((c, i) => (
              <FadeIn key={c.img} delay={mobile ? 0 : i * 60}>
                <ArtistCaseCard c={c} i={i} featured={i === 0 || i === 2} mobile={mobile} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS — 4 curated testimonials (moved after case studies) */}
      <section style={{ padding: mobile ? '60px 20px' : '100px 48px', position: 'relative' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: mobile ? 40 : 56 }}>
              <div style={{ color: '#B8AFA3', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 16, fontFamily: "'JetBrains Mono', monospace" }}>
                What artists say
              </div>
              <h2 style={{ fontSize: mobile ? 'clamp(30px,8.5vw,42px)' : 'clamp(40px,5vw,60px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05, color: '#F8F5F0', margin: '0 0 16px' }}>
                Straight from the DMs.
              </h2>
              <p style={{ color: '#B8AFA3', fontSize: mobile ? 15 : 17, lineHeight: 1.6, letterSpacing: '-0.01em', margin: '0 auto', maxWidth: 560 }}>
                Unfiltered feedback from artists who ran campaigns with us.
              </p>
            </div>
          </FadeIn>
          <CurvedReviews mobile={mobile} />
        </div>
      </section>

      {/* NUMBERS BAND — updated values */}
      <section style={{ padding: pad, maxWidth: 1100, margin: '0 auto' }}>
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
            { value: 4.95,  suffix: '__stars',     label: 'avg artist rating', trailing: ' ★' },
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
      </section>

      {/* CTA — use window.CtaSearchSection (from ServicesContent.jsx), or fall back to nothing if not loaded */}
      {window.CtaSearchSection ? (
        <window.CtaSearchSection
          eyebrow="Your turn"
          title="Get your numbers moving."
          subtitle="Search your track. We'll show you where you stand today — and pick up from there."
          mobile={mobile}
          onSelect={onSelect}
        />
      ) : null}
    </>
  );
}

Object.assign(window, { ResultsContent });