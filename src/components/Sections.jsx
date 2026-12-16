import { useMemo, useRef, useState } from 'react';
import { SIGNS, V, SERVICES, HELP, PILLARS, PKG, STEPS, FAQ, POSTS, inr, M } from '../data.js';

const Kick = ({ children }) => <div className="kick" data-rv>{children}</div>;

function moonPhase() {
  const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14);
  const age = (((Date.now() - ref) / 864e5) % syn + syn) % syn, f = age / syn;
  const names = ['New Moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full Moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
  const name = names[Math.floor(f * 8 + .5) % 8], lit = Math.round((1 - Math.cos(f * 2 * Math.PI)) / 2 * 100);
  const r = 16, k = Math.cos(f * 2 * Math.PI), rx = Math.abs(k) * r;
  const d = f < .5
    ? `M20 4A16 16 0 0 1 20 36A${rx} 16 0 0 ${k > 0 ? 0 : 1} 20 4`
    : `M20 4A16 16 0 0 0 20 36A${rx} 16 0 0 ${k > 0 ? 1 : 0} 20 4`;
  return { name, lit, d };
}

export function Hero({ go }) {
  const m = useMemo(moonPhase, []);
  return (
    <section className="band hero" id="home">
      <div className="in" data-orb="hero">
        <div className="today glass" data-hero>
          <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#241f55" /><path d={m.d} fill="#fff4d6" /><circle cx="20" cy="20" r="16" fill="none" stroke="#f2c96d" strokeOpacity=".5" /></svg>
          <span>Tonight's Moon: <b>{m.name}, {m.lit}% lit</b></span>
        </div>
        <h1>
          <span className="l"><span data-hl>Your stars</span></span>
          <span className="l"><span data-hl>have a story.</span></span>
          <span className="l"><em data-hl>Let's understand it.</em></span>
        </h1>
        <p className="lead" data-hero>Personalised astrological guidance from Suryadeo Prasad Nirala, astrologer and double master's degree holder, who brings traditional knowledge and a thoughtful, individual approach to your career, business, relationships, marriage and the big decisions in between.</p>
        <div className="cta" data-hero>
          <a className="btn p" href="#book" onClick={e => { e.preventDefault(); go('#book'); }}>Book your consultation</a>
          <a className="btn g" href="#film" onClick={e => { e.preventDefault(); go('#film'); }}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>Watch the 42-second film
          </a>
        </div>
        <div className="trust" data-hero><span>Personalised consultations</span><span>Online and offline appointments</span><span>Serving clients across India</span><span>Secure online payments</span></div>
      </div>
      <div className="cue" aria-hidden="true"><i />Scroll</div>
    </section>
  );
}

export function Marquee() {
  const items = [...SIGNS, ...SIGNS];
  return <div className="marq" aria-hidden="true"><div>{items.map((s, i) => <span key={i}><b>{s.g}{V}</b>{s.hi} · {s.en}</span>)}</div></div>;
}

export function About({ go }) {
  const petals = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <section className="band" id="about">
      <div className="in about">
        <div className="port" data-rv data-orb="moon" data-side="-1">
          <svg className="m1" viewBox="0 0 520 520" aria-hidden="true">
            <circle cx="260" cy="260" r="252" fill="none" stroke="#f2c96d" strokeOpacity=".45" strokeDasharray="1 7" strokeWidth="3" />
            {petals.map(a => <path key={a} transform={`rotate(${a} 260 260)`} d="M260 14c9 13 9 26 0 38c-9-12-9-25 0-38z" fill="#f2c96d" opacity=".5" />)}
          </svg>
          <svg className="m2" viewBox="0 0 520 520" aria-hidden="true">
            <circle cx="260" cy="260" r="206" fill="none" stroke="#ff6f7d" strokeOpacity=".45" />
            {SIGNS.map((s, i) => { const a = (i * 30 - 90) * Math.PI / 180; return <text key={i} x={260 + Math.cos(a) * 228} y={268 + Math.sin(a) * 228} textAnchor="middle" fontSize="22" fill="#ffc2b0" style={{ fontFamily: 'var(--sym)' }}>{s.g}{V}</text>; })}
          </svg>
          <div className="face">
            <img src={M('nebula-2-m.webp')} alt="" />
            <svg viewBox="0 0 300 300" aria-hidden="true"><defs><linearGradient id="sil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a0" /><stop offset="1" stopColor="#9a6418" /></linearGradient></defs>
              <circle cx="150" cy="95" r="70" fill="#f2c96d" opacity=".12" />
              <path d="M150 60c-26 0-44 21-44 48 0 18 8 34 21 42l-4 16c-40 8-70 30-79 72h212c-9-42-39-64-79-72l-4-16c13-8 21-24 21-42 0-27-18-48-44-48z" fill="url(#sil)" opacity=".9" />
              <path d="M144 84h12v5h-12zM148 76h4v20h-4z" fill="#ff6f7d" /></svg>
          </div>
          <div className="tag glass">Professional portrait goes here</div>
        </div>
        <div>
          <Kick>Meet your astrologer</Kick>
          <h2 data-rv>More than astrology. A personal approach to understanding life.</h2>
          <p className="quote" data-rv>“Welcome to my world of astrology. I am Suryadeo Prasad Nirala, an astrologer with two master's degrees and a deep interest in how planetary positions relate to human experience and life's important milestones.”</p>
          <p className="lead" data-rv>My approach starts with listening. Every person's journey is different, so every consultation deserves time, attention and an individual perspective. Through this platform I want to make personal consultations accessible to individuals and families across India.</p>
          <div className="chips" data-rvg><span>Double master's degree holder</span><span>Vedic astrology</span><span>Hindi and English</span><span>Video and voice consultations</span></div>
          <a className="btn g" href="#why" onClick={e => { e.preventDefault(); go('#why'); }} data-rv>Know more about me</a>
          <p className="note" style={{ marginTop: 14 }}>Degree names, years of practice and city will be added from the client brief.</p>
        </div>
      </div>
    </section>
  );
}

const CHAPTERS = [[0, 'Jyotish', 'Introduction'], [6.3, 'Navagraha', 'The nine grahas'], [13.5, 'Rashis', 'The zodiac'], [22.5, 'Bhavas', 'Your birth chart'], [28.8, 'Nakshatras', 'Lunar mansions']];
export function Film() {
  const v = useRef(); const [playing, setPlaying] = useState(false), [muted, setMuted] = useState(false), [ch, setCh] = useState(0);
  const play = (t) => { const el = v.current; if (t != null) el.currentTime = t; el.muted = muted; el.play().then(() => setPlaying(true)).catch(() => { el.muted = true; setMuted(true); el.play().then(() => setPlaying(true)).catch(() => {}); }); };
  const onTime = () => { const t = v.current.currentTime; let i = 0; CHAPTERS.forEach((c, k) => { if (t >= c[0]) i = k; }); setCh(i); };
  return (
    <section className="band" id="film">
      <div className="in">
        <div className="center">
          <Kick>Jyotish in 42 seconds</Kick>
          <h2 data-rv>The science of light, explained.</h2>
          <p className="lead" data-rv style={{ marginBottom: 44 }}>A short film on how Vedic astrology reads your sky: the nine grahas, twelve rashis, twelve houses and twenty-seven nakshatras. Turn the sound on for the tanpura.</p>
        </div>
        <div className={'film' + (playing ? ' playing' : '')} data-rv>
          <video ref={v} src={M('jyotish.mp4')} poster={M('jyotish-poster.jpg')} playsInline preload="metadata" onTimeUpdate={onTime} onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} aria-label="Explainer film about Vedic astrology" />
          <button className="ov" onClick={() => play()} aria-label="Play the film"><span className="play"><svg viewBox="0 0 24 24"><path d="M6 4v16l14-8z" /></svg></span></button>
          <div className="fctl">
            <button onClick={() => v.current.pause()}>Pause</button>
            <button onClick={() => { v.current.muted = !muted; setMuted(!muted); }}>{muted ? 'Sound on' : 'Mute'}</button>
          </div>
        </div>
        <div className="chapters" data-rvg>
          {CHAPTERS.map((c, i) => <button key={i} className={playing && ch === i ? 'on' : ''} onClick={() => play(c[0])}><small>{String(Math.floor(c[0] / 60)).padStart(1, '0')}:{String(Math.floor(c[0] % 60)).padStart(2, '0')}</small>{c[1]}<br /><span className="note">{c[2]}</span></button>)}
        </div>
      </div>
    </section>
  );
}

export function Help() {
  const card = (h, i) => <div className="hc glass" key={i}><span className="n">{['Career', 'Business', 'Relationships', 'Family'][i]}</span><h3>{h[0]}</h3><p>{h[1]}</p></div>;
  return (
    <section className="band center" id="help">
      <div className="in">
        <Kick>What can we help you with?</Kick>
        <h2 data-rv>One consultation. A clearer view of your questions.</h2>
        <div className="orbit">
          <div className="col" data-rvg style={{ textAlign: 'left' }}>{HELP.slice(0, 2).map((h, i) => card(h, i))}</div>
          <div className="sunw" data-rv aria-hidden="true">
            <div className="orb"><i /></div><div className="orb2"><i /></div>
            <img className="sun" src={M('sun.webp')} alt="" />
          </div>
          <div className="col" data-rvg style={{ textAlign: 'left' }}>{HELP.slice(2).map((h, i) => card(h, i + 2))}</div>
        </div>
      </div>
    </section>
  );
}

export function Services({ choose }) {
  const tilt = e => { const c = e.currentTarget, r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.transform = `perspective(900px) rotateY(${(x - .5) * 12}deg) rotateX(${(.5 - y) * 12}deg)`; c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); };
  return (
    <section className="band" id="services">
      <div className="in" data-orb="saturn" data-side="1">
        <div className="center">
          <Kick>Our astrology services</Kick>
          <h2 data-rv>Choose the guidance you are looking for</h2>
        </div>
        <div className="svcs" data-rvg>
          {SERVICES.map(([img, gr, t, d, pk]) => (
            <div className="svc glass" key={t} onPointerMove={tilt} onPointerLeave={e => (e.currentTarget.style.transform = '')}>
              <div className="pimg"><img src={M(img + '.webp')} alt="" loading="lazy" /></div>
              <span className="gr">{gr}</span>
              <h3>{t}</h3><p>{d}</p>
              <button className="btn g" onClick={() => choose(pk)}>View details and book</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why() {
  const ic = ['♃', '☽', '☉', '♁'];
  return (
    <section className="band" id="why">
      <div className="in">
        <Kick>Why consult Suryadeo Prasad Nirala?</Kick>
        <h2 data-rv style={{ maxWidth: '16ch' }}>A consultation built around you.</h2>
        <div className="pill" data-rvg>{PILLARS.map((p, i) => <div key={i}><div className="ic">{ic[i]}{V}</div><b>{p[0]}</b><p>{p[1]}</p></div>)}</div>
      </div>
    </section>
  );
}

export function Packages({ choose }) {
  return (
    <section className="band" id="packages">
      <div className="in" data-orb="jupiter" data-side="-1">
        <div className="center">
          <Kick>Consultation packages</Kick>
          <h2 data-rv>Clear prices. Pay online. Talk from anywhere.</h2>
        </div>
        <div className="pk" data-rvg>
          {PKG.map(p => (
            <div className={'pkg glass' + (p.feat ? ' feat' : '')} key={p.id}>
              <img className="pi" src={M(p.img + '.webp')} alt="" loading="lazy" />
              {p.feat && <span className="badge">Most chosen</span>}
              <h3>{p.n}</h3>
              <div className="amt">{inr(p.a)}</div><div className="dur">{p.d}</div>
              <ul>{p.f.map(f => <li key={f}>{f}</li>)}</ul>
              <button className={'btn ' + (p.feat ? 'p' : 'g')} onClick={() => choose(p.id)}>Book this session</button>
            </div>
          ))}
        </div>
        <p className="note center" style={{ marginTop: 30 }}>Suggested launch prices, to be finalised with the client's current offline fees.</p>
      </div>
    </section>
  );
}

export function Steps({ go }) {
  return (
    <section className="band center" id="how">
      <div className="in">
        <Kick>How online consultation works</Kick>
        <h2 data-rv>Your consultation is four steps away.</h2>
        <div className="steps">
          <svg className="path" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sp" x1="0" x2="1"><stop offset="0" stopColor="#f2c96d" stopOpacity="0" /><stop offset=".2" stopColor="#f2c96d" /><stop offset=".8" stopColor="#ff6f7d" /><stop offset="1" stopColor="#ff6f7d" stopOpacity="0" /></linearGradient></defs><path data-draw d="M120 10 C 300 -6, 400 26, 500 10 S 760 -6, 880 10" fill="none" stroke="url(#sp)" strokeWidth="2" /></svg>
          {STEPS.map((s, i) => <div className="st" key={i} data-rv><div className="n">{i + 1}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>)}
        </div>
        <a className="btn r" href="#book" onClick={e => { e.preventDefault(); go('#book'); }} style={{ marginTop: 50 }} data-rv>Book your first consultation</a>
      </div>
    </section>
  );
}

export function Stories() {
  return (
    <section className="band center" id="stories">
      <div className="in">
        <Kick>What our clients say</Kick>
        <h2 data-rv>Experiences that build trust.</h2>
        <p className="lead" data-rv>Real words from individuals and families who have consulted Suryadeo Prasad Nirala, shared with their permission.</p>
        <div className="tst glass" data-rv>
          <div className="q">“</div>
          <p>This space is reserved for a real client's words. Each story will carry the client's approved name, city and the service they took.</p>
          <div className="av">?</div>
          <div style={{ fontWeight: 500 }}>Client name · City</div>
          <div className="note">Service availed</div>
        </div>
        <p className="note" style={{ marginTop: 18 }}>Only genuine, permission-based testimonials will be published here.</p>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section className="band" id="insights">
      <div className="in" data-orb="mars" data-side="1">
        <Kick>Astrology insights</Kick>
        <h2 data-rv>Learn. Explore. Understand.</h2>
        <div className="posts" data-rvg>
          {POSTS.map(([pl, bg, cat, t, rt]) => (
            <a className="post glass" href="#insights" key={t} onClick={e => e.preventDefault()}>
              <div className="art"><img className="bg" src={M(bg + '-m.webp')} alt="" loading="lazy" /><img className="pl" src={M(pl + '.webp')} alt="" loading="lazy" /></div>
              <div className="tx"><small>{cat} · {rt}</small><h3>{t}</h3><span className="rd">Read article</span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="band center" id="faq">
      <div className="in">
        <Kick>Frequently asked questions</Kick>
        <h2 data-rv>Everything you need to know before booking.</h2>
        <div className="faq" data-rvg>
          {FAQ.map((f, i) => (
            <div className={'qa' + (open === i ? ' on' : '')} key={i}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{f[0]}</button>
              <div className="a"><div><p>{f[1]}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Final({ go }) {
  return (
    <section className="band" id="contact">
      <div className="in final" data-orb="venus" data-side="-1">
        <img className="ab" src={M('astrolabe.webp')} alt="" aria-hidden="true" />
        <div className="in2">
          <Kick>Begin today</Kick>
          <h2 data-rv>One conversation can bring a new perspective.</h2>
          <p className="lead" data-rv style={{ margin: '0 auto 30px' }}>Take the first step towards understanding your questions with a personalised consultation. Online appointments are available across India.</p>
          <a className="btn p" href="#book" onClick={e => { e.preventDefault(); go('#book'); }} data-rv>Book your consultation today</a>
        </div>
      </div>
    </section>
  );
}

export function Footer({ go }) {
  const L = (h, t) => <li><a href={h} onClick={e => { e.preventDefault(); go(h); }}>{t}</a></li>;
  return (
    <footer className="band">
      <div className="in">
        <div className="fgrid">
          <div>
            <a className="logo" href="#home" onClick={e => { e.preventDefault(); go('#home'); }}><img src={M('astrolabe.webp')} alt="" /><span><b>Suryadeo Prasad Nirala</b><small>Astrologer · Double master's degree holder</small></span></a>
            <p style={{ color: 'var(--mute)', marginTop: 18, maxWidth: '38ch' }}>Ancient wisdom. Personalised guidance. Consultations online across India and in person at the chamber.</p>
            <p style={{ color: 'var(--mute)', margin: 0 }}>WhatsApp +91 55500 00000<br />hello@example.com</p>
            <p className="note">Sample contact details.</p>
          </div>
          <div><h4>Explore</h4><ul>{L('#about', 'About us')}{L('#services', 'Our services')}{L('#book', 'Book consultation')}{L('#tools', 'Free tools')}</ul></div>
          <div><h4>Learn</h4><ul>{L('#film', 'Watch the film')}{L('#insights', 'Insights')}{L('#faq', 'FAQ')}{L('#ask', 'Ask the stars')}</ul></div>
          <div><h4>Policies</h4><ul>{L('#faq', 'Privacy policy')}{L('#faq', 'Terms and conditions')}{L('#faq', 'Cancellation and refund')}{L('#faq', 'Disclaimer')}</ul></div>
        </div>
        <p className="disc">Astrology consultations are intended for personal guidance and reflection. They do not replace qualified medical, legal or financial advice and do not guarantee particular life outcomes. © 2026 Suryadeo Prasad Nirala.</p>
      </div>
    </footer>
  );
}
