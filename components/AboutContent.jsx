/**
 * AboutContent — About page component.
 *
 * Tells the story of Aerise, introduces the team across continents,
 * explains methodology, and shows contact info. Design matches the rest of the site.
 */

function AboutContent() {
  const w = useWindowWidth();
  const mobile = w < 768;
  const sectionPad = mobile ? '80px 20px' : '120px 48px';

  return (
    <>
      {/* HERO */}
      <section style={{
        minHeight: mobile ? '70vh' : '80vh',
        padding: mobile ? '120px 20px 80px' : '160px 48px 120px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}>
        {/* Ambient glows */}
        <div style={{
          position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '500px', pointerEvents: 'none',
          background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,176,0,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
          <FadeIn>
            <div style={{
              color: '#FFB000', fontSize: '11px', fontWeight: 700,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              marginBottom: '24px', fontFamily: "'JetBrains Mono', monospace",
            }}>
              About Aerise
            </div>
          </FadeIn>
          <FadeIn delay={80}>
            <h1 style={{
              fontSize: mobile ? 'clamp(40px,10vw,56px)' : 'clamp(56px,7vw,96px)',
              fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.98,
              color: '#F8F5F0', margin: 0,
            }}>
              Built for artists.<br/>
              <span style={{
                background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Obsessed with results.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={160}>
            <p style={{
              color: '#B8AFA3', fontSize: mobile ? '16px' : '20px',
              letterSpacing: '-0.01em', lineHeight: 1.6,
              margin: '32px auto 0', maxWidth: '640px',
            }}>
              We help independent artists reach real listeners through precision Meta Ads campaigns
              that trigger Spotify's algorithm — no playlist pitching, no bots, no shortcuts.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* STORY */}
      <section style={{
        padding: sectionPad,
        background: 'linear-gradient(180deg, #050403, #0B0806 50%, #050403)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <FadeIn>
            <div style={{
              color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace",
            }}>
              The story
            </div>
          </FadeIn>
          <FadeIn delay={60}>
            <h2 style={{
              fontSize: mobile ? 'clamp(32px,8vw,44px)' : 'clamp(40px,5vw,64px)',
              fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
              color: '#F8F5F0', margin: '0 0 40px',
            }}>
              How it started.
            </h2>
          </FadeIn>
          <FadeIn delay={120}>
            <div style={{
              color: '#B8AFA3', fontSize: mobile ? '16px' : '18px',
              lineHeight: 1.75, letterSpacing: '-0.01em',
              display: 'flex', flexDirection: 'column', gap: '24px',
            }}>
              <p style={{ margin: 0 }}>
                It started in 2020, during the pandemic.
              </p>
              <p style={{ margin: 0 }}>
                I'm <strong style={{ color: '#F8F5F0' }}>Nico</strong> — a music fan who noticed something strange.
                While the world slowed down, artists were making incredible music in their bedrooms and had nowhere
                to be heard. Playlists were gatekept, labels were paused, and the old playbook for getting discovered was broken.
              </p>
              <p style={{ margin: 0 }}>
                So I started experimenting. Running small Meta Ads campaigns for friends' tracks, tweaking audiences,
                testing creatives, and watching what happened when <em style={{ color: '#F8F5F0' }}>real fans</em> — not
                playlist curators — discovered the music. The results spoke for themselves: listeners added songs to their
                personal playlists, Spotify's algorithm caught the signal, and Release Radar and Discover Weekly started
                doing what they were built for.
              </p>
              <p style={{ margin: 0 }}>
                Six years later, Aerise has helped over <strong style={{ color: '#FFB000' }}>10,000 independent artists</strong> reach
                real audiences worldwide. And we're just getting started.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* GLOBAL TEAM */}
      <section style={{ padding: sectionPad }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: mobile ? 48 : 72 }}>
            <FadeIn>
              <div style={{
                color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
                letterSpacing: '0.18em', textTransform: 'uppercase',
                marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace",
              }}>
                Global team
              </div>
            </FadeIn>
            <FadeIn delay={60}>
              <h2 style={{
                fontSize: mobile ? 'clamp(30px,8vw,42px)' : 'clamp(40px,5vw,60px)',
                fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
                color: '#F8F5F0', margin: '0 0 20px',
              }}>
                Across four continents.
              </h2>
            </FadeIn>
            <FadeIn delay={120}>
              <p style={{
                color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
                lineHeight: 1.6, letterSpacing: '-0.01em',
                margin: '0 auto', maxWidth: '640px',
              }}>
                Every time zone is covered.
                Your campaigns launch, optimize, and scale while the world sleeps —
                because <strong style={{ color: '#F8F5F0' }}>Aerise never does.</strong>
              </p>
            </FadeIn>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: mobile ? '1fr' : 'repeat(4, 1fr)',
            gap: mobile ? '16px' : '18px',
          }}>
            {[
              {
                region: 'North America',
                city: 'Montréal',
                hours: 'EST • 9AM – 6PM',
                continentUrl: 'https://aesthetics-media.b-cdn.net/north_america.png',
              },
              {
                region: 'Europe',
                city: 'Zürich',
                hours: 'CET • 9AM – 6PM',
                continentUrl: 'https://aesthetics-media.b-cdn.net/europe.png',
              },
              {
                region: 'Asia',
                city: 'Bali',
                hours: 'WITA • 9AM – 6PM',
                continentUrl: 'https://aesthetics-media.b-cdn.net/asia.png',
              },
              {
                region: 'Africa',
                city: 'Cape Town',
                hours: 'SAST • 9AM – 6PM',
                continentUrl: 'https://aesthetics-media.b-cdn.net/africa.png',
              },
            ].map((team, i) => (
              <FadeIn key={team.city} delay={i * 80}>
                <div style={{
                  position: 'relative', overflow: 'hidden',
                  padding: mobile ? '28px 22px' : '32px 26px',
                  borderRadius: 20,
                  background: 'linear-gradient(180deg, rgba(5,4,3,0.85) 0%, rgba(5,4,3,0.7) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  minHeight: mobile ? 'auto' : 340,
                  transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1), border-color 400ms',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'rgba(255,176,0,0.25)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                }}
                >
                  {/* Corner glow */}
                  <div style={{
                    position: 'absolute', top: -40, right: -40, width: 160, height: 160,
                    background: 'radial-gradient(circle, rgba(255,176,0,0.18) 0%, transparent 70%)',
                    filter: 'blur(24px)', pointerEvents: 'none',
                  }} />
                  <div style={{ position: 'relative' }}>
                    {/* Continent image (already styled in violet with glow) + city dot */}
                    <div style={{
                      width: '100%',
                      height: mobile ? 130 : 150,
                      marginBottom: 20,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}>
                      {/* Continent silhouette */}
                      <div style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <img
                          src={team.continentUrl}
                          alt={team.region}
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                          }}
                        />
                      </div>
                    </div>
                    <div style={{
                      color: '#B8AFA3', fontSize: '10px', fontWeight: 600,
                      letterSpacing: '0.16em', textTransform: 'uppercase',
                      marginBottom: 8, fontFamily: "'JetBrains Mono', monospace",
                    }}>
                      {team.region}
                    </div>
                    <h3 style={{
                      color: '#F8F5F0', fontSize: mobile ? 24 : 26,
                      fontWeight: 800, letterSpacing: '-0.03em',
                      margin: '0 0 18px', lineHeight: 1.1,
                    }}>
                      {team.city}
                    </h3>
                    <div style={{
                      paddingTop: 14,
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      color: '#B8AFA3', fontSize: 11,
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: '-0.01em',
                    }}>
                      {team.hours}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Never sleeps emphasis */}
          <FadeIn delay={400}>
            <div style={{
              marginTop: mobile ? 40 : 56,
              textAlign: 'center',
              padding: mobile ? '24px 20px' : '32px 40px',
              borderRadius: 16,
              background: 'linear-gradient(135deg, rgba(255,138,0,0.06) 0%, rgba(255,176,0,0.04) 100%)',
              border: '1px solid rgba(255,176,0,0.12)',
            }}>
              <div style={{
                color: '#FFB000', fontSize: 10, fontWeight: 700,
                letterSpacing: '0.24em', textTransform: 'uppercase',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: 10,
              }}>
                24 / 7 / 365
              </div>
              <p style={{
                color: '#F8F5F0', fontSize: mobile ? 16 : 18,
                fontWeight: 500, letterSpacing: '-0.02em',
                lineHeight: 1.4,
                margin: 0,
              }}>
                While one team logs off, the next is just getting started.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section style={{
        padding: sectionPad,
        background: 'linear-gradient(180deg, #050403, #0B0806 50%, #050403)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: mobile ? 48 : 72 }}>
            <FadeIn>
              <div style={{
                color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
                letterSpacing: '0.18em', textTransform: 'uppercase',
                marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace",
              }}>
                How we work
              </div>
            </FadeIn>
            <FadeIn delay={60}>
              <h2 style={{
                fontSize: mobile ? 'clamp(28px,8vw,38px)' : 'clamp(36px,4.5vw,54px)',
                fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
                color: '#F8F5F0', margin: '0 0 20px',
              }}>
                Every campaign, crafted with intention.
              </h2>
            </FadeIn>
            <FadeIn delay={120}>
              <p style={{
                color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
                lineHeight: 1.6, letterSpacing: '-0.01em',
                margin: '0 auto', maxWidth: '640px',
              }}>
                No templates. No spam. No bot traffic disguised as results.
              </p>
            </FadeIn>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: mobile ? '1fr' : 'repeat(2, 1fr)',
            gap: mobile ? '14px' : '20px',
          }}>
            {[
              {
                num: '01',
                title: 'Custom visuals',
                body: `Every campaign gets its own ad creative, designed specifically for your track's mood, audience, and genre. No stock footage, no lazy templates.`,
              },
              {
                num: '02',
                title: 'Real-time optimization',
                body: `We monitor campaigns daily, adjusting bids, audiences, and creatives based on what's actually working. Not set-and-forget.`,
              },
              {
                num: '03',
                title: 'Algorithm-first strategy',
                body: `Our goal isn't just clicks. It's triggering Spotify's recommendation engine — Release Radar, Discover Weekly, personal playlists — so growth continues after the campaign ends.`,
              },
              {
                num: '04',
                title: 'Transparent reporting',
                body: `You see every metric: impressions, cost per click, conversions. No black boxes, no vague promises.`,
              },
            ].map((m, i) => (
              <FadeIn key={m.num} delay={i * 60}>
                <div style={{
                  position: 'relative',
                  padding: mobile ? '24px 20px' : '32px 28px',
                  borderRadius: 16,
                  background: 'rgba(5,4,3,0.6)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  height: '100%',
                }}>
                  <div style={{
                    color: '#FFB000', fontSize: 11, fontWeight: 700,
                    letterSpacing: '0.18em', fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 14,
                  }}>
                    {m.num}
                  </div>
                  <h3 style={{
                    color: '#F8F5F0', fontSize: mobile ? 20 : 22,
                    fontWeight: 700, letterSpacing: '-0.02em',
                    margin: '0 0 12px', lineHeight: 1.2,
                  }}>
                    {m.title}
                  </h3>
                  <p style={{
                    color: '#B8AFA3', fontSize: mobile ? 14 : 15,
                    lineHeight: 1.6, letterSpacing: '-0.01em',
                    margin: 0,
                  }}>
                    {m.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PRIORITY / PROMISE */}
      <section style={{ padding: sectionPad }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <FadeIn>
            <div style={{
              color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace",
            }}>
              Our priority
            </div>
          </FadeIn>
          <FadeIn delay={60}>
            <h2 style={{
              fontSize: mobile ? 'clamp(32px,8vw,44px)' : 'clamp(40px,5vw,64px)',
              fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
              color: '#F8F5F0', margin: '0 0 32px',
            }}>
              Client experience, first.
            </h2>
          </FadeIn>
          <FadeIn delay={120}>
            <div style={{
              color: '#B8AFA3', fontSize: mobile ? '16px' : '18px',
              lineHeight: 1.75, letterSpacing: '-0.01em',
              display: 'flex', flexDirection: 'column', gap: '20px',
            }}>
              <p style={{ margin: 0 }}>
                We treat every artist like our only artist.
              </p>
              <p style={{ margin: 0 }}>
                That means responding to your messages quickly, explaining what we're doing and why,
                and making sure the campaign we deliver feels worth every dollar. Whether you're spending
                $197 or $2,000, you get the same care, the same strategy, the same obsession with getting
                your music in front of people who'll love it.
              </p>
              <p style={{ margin: 0, color: '#F8F5F0', fontWeight: 500 }}>
                We measure success not by the campaigns we run, but by the artists who come back.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT */}
      <section style={{
        padding: sectionPad,
        background: 'linear-gradient(180deg, #050403, #0B0806 50%, #050403)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <FadeIn>
            <div style={{
              color: '#B8AFA3', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              marginBottom: '16px', fontFamily: "'JetBrains Mono', monospace",
            }}>
              Get in touch
            </div>
          </FadeIn>
          <FadeIn delay={60}>
            <h2 style={{
              fontSize: mobile ? 'clamp(32px,8vw,44px)' : 'clamp(40px,5vw,60px)',
              fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05,
              color: '#F8F5F0', margin: '0 0 20px',
            }}>
              Let's talk about your music.
            </h2>
          </FadeIn>
          <FadeIn delay={120}>
            <p style={{
              color: '#B8AFA3', fontSize: mobile ? '15px' : '17px',
              lineHeight: 1.6, letterSpacing: '-0.01em',
              margin: '0 auto 40px', maxWidth: '520px',
            }}>
              Have questions? Want to chat before booking? We're happy to help.
            </p>
          </FadeIn>
          <FadeIn delay={180}>
            <div style={{
              display: 'flex', gap: '12px',
              flexDirection: mobile ? 'column' : 'row',
              justifyContent: 'center',
              maxWidth: mobile ? '320px' : '100%',
              margin: '0 auto',
            }}>
              <a
                href="https://instagram.com/aerise"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  gap: '10px',
                  background: 'linear-gradient(135deg, #FF5A00 0%, #FF8A00 45%, #FFB000 100%)',
                  color: '#F8F5F0', padding: '16px 32px', borderRadius: '12px',
                  fontSize: '14px', fontWeight: 700, textDecoration: 'none',
                  letterSpacing: '-0.01em',
                  boxShadow: '0 8px 24px rgba(255,138,0,0.25)',
                  transition: 'transform 300ms, box-shadow 300ms',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 16px 32px rgba(255,138,0,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(255,138,0,0.25)'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                DM us on Instagram
              </a>
              <a
                href="mailto:nico@aestheticsrec.com"
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  gap: '10px',
                  background: 'transparent',
                  color: '#F8F5F0', padding: '16px 32px', borderRadius: '12px',
                  fontSize: '14px', fontWeight: 600, textDecoration: 'none',
                  letterSpacing: '-0.01em',
                  border: '1px solid rgba(255,255,255,0.12)',
                  transition: 'border-color 200ms, background 200ms',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.25)'; e.currentTarget.style.background='rgba(255,255,255,0.03)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'; e.currentTarget.style.background='transparent'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
               nico@aestheticsrec.com
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={260}>
            <div style={{
              marginTop: 48, paddingTop: 32,
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
              <a
                href="index.html#pricing"
                style={{
                  color: '#FFB000', fontSize: 13, fontWeight: 600,
                  textDecoration: 'none', letterSpacing: '-0.01em',
                  fontFamily: "'JetBrains Mono', monospace",
                  textTransform: 'uppercase',
                  transition: 'color 200ms',
                }}
                onMouseEnter={e => e.currentTarget.style.color='#F8F5F0'}
                onMouseLeave={e => e.currentTarget.style.color='#FFB000'}
              >
                Ready? Start a campaign →
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

Object.assign(window, { AboutContent });
