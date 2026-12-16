import { useEffect, useMemo, useRef, useState } from 'react';
import { SIGNS, V, PKG, QUIZ, NUDGE, LUCK, NUM, signOf, inr, M } from '../data.js';

const Kick = ({ children }) => <div className="kick" data-rv>{children}</div>;

/* ---------------- Ask the stars ---------------- */
export function Quiz({ choose }) {
  const [i, setI] = useState(0), [A, setA] = useState({}), [dob, setDob] = useState('');
  const pick = (k, v) => { setA(a => ({ ...a, [k]: v })); setI(i + 1); };
  const reset = () => { setI(0); setA({}); setDob(''); };
  let body;
  if (i < QUIZ.length) {
    const q = QUIZ[i];
    body = (
      <div className="fade" key={i}>
        <div className="qstep">Question {i + 1} of {QUIZ.length}</div>
        <div className="qq">{q.q}</div>
        {q.input ? (
          <div className="qin">
            <div style={{ flex: '1 1 220px' }}><label htmlFor="qd">Date of birth</label><input id="qd" type="date" value={dob} onChange={e => setDob(e.target.value)} /></div>
            <button className="btn p" onClick={() => dob && pick('dob', dob)} disabled={!dob}>Reveal my sign</button>
            <button className="btn g" onClick={() => pick('dob', '')}>Skip</button>
          </div>
        ) : (
          <div className="opts">{q.o.map(o => <button key={o[0]} className="opt" onClick={() => pick(q.k, o[0])}>{o[1]}<small>{o[2]}</small></button>)}</div>
        )}
        {i > 0 && <button className="btn g" style={{ marginTop: 24, minHeight: 44 }} onClick={() => setI(i - 1)}>Back</button>}
      </div>
    );
  } else {
    let pk = A.depth === 'quick' ? 'quick' : A.depth === 'deep' ? 'detailed' : 'personal';
    if (A.topic === 'love' && A.depth !== 'quick') pk = 'match';
    const p = PKG.find(x => x.id === pk);
    const topic = { career: 'your career path', business: 'your business and finances', love: 'love and marriage', family: 'family and personal life', muhurat: 'choosing an auspicious moment' }[A.topic];
    const s = A.dob ? (() => { const [, m, d] = A.dob.split('-').map(Number); return signOf(m, d); })() : null;
    const tn = { yes: 'An exact birth time lets the reading go down to your Lagna and divisional charts.', rough: 'Bring your best estimate. Birth-time rectification can be discussed in the session.', no: 'No birth time? The reading can still work from your Moon and Sun positions, and other methods can be discussed.' }[A.time];
    body = (
      <div className="res fade">
        {s && <div className="sgn"><span className="g sym" style={{ color: s.col }}>{s.g}{V}</span><div><div className="qstep" style={{ margin: 0 }}>Your sidereal sun sign</div><b>{s.hi}</b><span className="note">{s.en} · {s.el} sign · ruled by {s.lord} · {s.t}</span></div></div>}
        <div className="qstep">Recommended for {topic}</div>
        <div className="big">{p.n}</div>
        <div className="price">{inr(p.a)} <span>· {p.d}</span></div>
        <p style={{ color: 'var(--mute)', marginTop: 14 }}>{tn}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
          <button className="btn p" onClick={() => choose(pk)}>Book this consultation</button>
          <button className="btn g" onClick={reset}>Start again</button>
        </div>
      </div>
    );
  }
  return (
    <section className="band" id="ask">
      <div className="in quizw">
        <div>
          <Kick>Ask the stars</Kick>
          <h2 data-rv>Four questions. One consultation that fits you.</h2>
          <p className="lead" data-rv>Tell the cosmos what is on your mind. In under a minute you get your sidereal sun sign, a note on what to prepare and the consultation that suits your question.</p>
          <div className="qimg" data-rv><img src={M('moon.webp')} alt="Rendered Moon" /></div>
        </div>
        <div className="qbox glass" aria-live="polite" data-rv>
          <div className="qbar"><i style={{ width: Math.min(100, (i / QUIZ.length) * 100 + 4) + '%' }} /></div>
          {body}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Cosmic wheel ---------------- */
export function Wheel({ go }) {
  const cv = useRef(), st = useRef({ ang: 0, spinning: false, lit: -1 });
  const [res, setRes] = useState(null), [busy, setBusy] = useState(false);
  const draw = () => {
    const c = cv.current; if (!c) return; const x = c.getContext('2d'), W = c.width, R = W / 2, { ang, lit } = st.current;
    x.clearRect(0, 0, W, W); x.save(); x.translate(R, R); x.rotate(ang);
    const seg = Math.PI * 2 / 12;
    for (let i = 0; i < 12; i++) {
      const a0 = -Math.PI / 2 + i * seg - seg / 2;
      const g = x.createRadialGradient(0, 0, R * .15, 0, 0, R * .92);
      g.addColorStop(0, i % 2 ? '#3a2b8f' : '#4a1f6e'); g.addColorStop(.7, i % 2 ? '#1d1660' : '#2a0f48'); g.addColorStop(1, i % 2 ? '#120d40' : '#1a0830');
      x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, R * .9, a0, a0 + seg); x.closePath(); x.fillStyle = g; x.fill();
      // sheen
      const sh = x.createLinearGradient(-R, -R, R, R); sh.addColorStop(0, 'rgba(255,255,255,.08)'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); x.fillStyle = sh; x.fill();
      x.save(); x.rotate(a0 + seg / 2 + Math.PI / 2); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.shadowColor = SIGNS[i].col; x.shadowBlur = 24; x.fillStyle = SIGNS[i].col; x.font = `${R * .15}px "Noto Sans Symbols","DejaVu Sans",serif`; x.fillText(SIGNS[i].g + V, 0, -R * .68);
      x.shadowBlur = 0; if (c.clientWidth >= 460) { x.fillStyle = '#f8f1e4'; x.font = `600 ${R * .055}px Cinzel,serif`; x.fillText(SIGNS[i].hi.toUpperCase(), 0, -R * .47); }
      x.restore();
    }
    // gold dividers
    for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + i * seg - seg / 2; x.beginPath(); x.moveTo(Math.cos(a) * R * .22, Math.sin(a) * R * .22); x.lineTo(Math.cos(a) * R * .9, Math.sin(a) * R * .9); x.strokeStyle = 'rgba(242,201,109,.75)'; x.lineWidth = R * .008; x.stroke(); }
    // rim
    const rg = x.createLinearGradient(-R, -R, R, R); rg.addColorStop(0, '#fff2c8'); rg.addColorStop(.3, '#d49a3c'); rg.addColorStop(.55, '#ffe3a0'); rg.addColorStop(.8, '#a26a1c'); rg.addColorStop(1, '#ffe7b0');
    x.beginPath(); x.arc(0, 0, R * .945, 0, Math.PI * 2); x.lineWidth = R * .09; x.strokeStyle = rg; x.stroke();
    x.beginPath(); x.arc(0, 0, R * .9, 0, Math.PI * 2); x.lineWidth = R * .01; x.strokeStyle = '#6b4310'; x.stroke();
    for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18, on = lit >= 0 ? (i + lit) % 3 === 0 : i % 3 === 0;
      const bx = Math.cos(a) * R * .945, by = Math.sin(a) * R * .945; const bg = x.createRadialGradient(bx, by, 0, bx, by, R * .03);
      bg.addColorStop(0, on ? '#fff' : '#ffe9b8'); bg.addColorStop(.5, on ? '#ffd27a' : '#c08a3a'); bg.addColorStop(1, on ? 'rgba(255,190,90,0)' : 'rgba(120,80,20,0)');
      x.fillStyle = bg; x.beginPath(); x.arc(bx, by, R * (on ? .03 : .018), 0, 7); x.fill(); }
    // hub
    x.beginPath(); x.arc(0, 0, R * .22, 0, 7); x.fillStyle = '#120d3a'; x.fill(); x.lineWidth = R * .012; x.strokeStyle = 'rgba(242,201,109,.8)'; x.stroke();
    x.restore();
  };
  useEffect(() => {
    const c = cv.current, s = Math.min(1200, Math.round(c.clientWidth * Math.min(devicePixelRatio, 2)));
    c.width = c.height = s || 900; draw();
    document.fonts?.ready.then(draw);
    const ro = new ResizeObserver(() => { const n = Math.min(1200, Math.round(c.clientWidth * Math.min(devicePixelRatio, 2))); if (n && n !== c.width) { c.width = c.height = n; draw(); } }); ro.observe(c);
    return () => ro.disconnect();
  }, []);
  const spin = () => {
    const S = st.current; if (S.spinning) return; S.spinning = true; setBusy(true); setRes(null);
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pick = Math.floor(Math.random() * 12), seg = Math.PI * 2 / 12, base = S.ang % (Math.PI * 2);
    const target = S.ang - base + Math.PI * 2 * (RM ? 1 : 7) + (Math.PI * 2 - pick * seg) + (Math.random() - .5) * seg * .6;
    const start = S.ang, dur = RM ? 10 : 5200, t0 = performance.now();
    const step = now => { const t = Math.min(1, (now - t0) / dur), e = 1 - (1 - t) ** 4; S.ang = start + (target - start) * e; S.lit = Math.floor(now / 90) % 3; draw();
      if (t < 1) requestAnimationFrame(step); else { S.spinning = false; S.lit = -1; draw(); setBusy(false); setRes(pick); } };
    requestAnimationFrame(step);
  };
  const s = res != null ? SIGNS[res] : null, l = res != null ? LUCK[res] : null;
  return (
    <section className="band" id="cosmic-wheel">
      <div className="in play2">
        <div className="wheelw" data-rv>
          <div className="halo" />
          <svg className="ptr" viewBox="0 0 44 60" aria-hidden="true"><defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stopColor="#fff2c8" /><stop offset=".5" stopColor="#f2c96d" /><stop offset="1" stopColor="#a26a1c" /></linearGradient></defs><path d="M22 60L3 14a19 19 0 1 1 38 0z" fill="url(#pg)" stroke="#5a3608" strokeWidth="1.5" /><circle cx="22" cy="18" r="7" fill="#ff6f7d" stroke="#fff" strokeWidth="2" /></svg>
          <canvas id="wheel" ref={cv} aria-label="Cosmic wheel with the twelve rashis" />
          <button className="spinb" onClick={spin} disabled={busy}>{busy ? '…' : 'Spin'}</button>
        </div>
        <div>
          <Kick>The cosmic wheel</Kick>
          <h2 data-rv>Spin for today's cosmic nudge.</h2>
          <p className="lead" data-rv>Twelve rashis, twelve reflections. Give the wheel a spin and see which energy the sky hands you today, with a lucky colour and number to carry along.</p>
          <div className="wres glass" aria-live="polite" data-rv>
            {s ? (
              <div className="fade" key={res}>
                <div className="qstep"><span className="sym" style={{ color: s.col, fontSize: 22, marginRight: 8 }}>{s.g}{V}</span>{s.hi} energy · {s.en}</div>
                <div className="big">{NUDGE[res]}</div>
                <div className="lucky"><span>Lucky colour <b><i className="sw" style={{ background: l[1] }} />{l[0]}</b></span><span>Lucky number <b>{(res * 7 + 3) % 9 + 1}</b></span><span>Element <b>{s.el}</b></span></div>
                <button className="btn r" style={{ marginTop: 22 }} onClick={() => go('#ask')}>Ask the stars properly</button>
              </div>
            ) : (
              <div><div className="qstep">{busy ? 'The wheel is turning' : 'Your nudge awaits'}</div><div className="big">{busy ? 'Reading the sky…' : 'Press Spin in the centre of the wheel.'}</div></div>
            )}
          </div>
          <p className="note" style={{ marginTop: 12 }}>For fun and reflection, not a prediction. Your real chart needs your birth details.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Booking ---------------- */
const SL = ['10:00', '10:30', '11:30', '12:00', '15:00', '16:00', '17:30', '18:30', '19:30'];
const taken = (d, s) => (d * 7 + s * 3) % 5 === 0;
const fmtD = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
export function Booking({ pk, setPk, onBooked }) {
  const days = useMemo(() => { const t = new Date(); t.setHours(0, 0, 0, 0); return Array.from({ length: 14 }, (_, i) => { const d = new Date(t); d.setDate(t.getDate() + i + 1); return d; }); }, []);
  const [day, setDay] = useState(null), [slot, setSlot] = useState(null), [f, setF] = useState({ bn: '', bm: '', be: '', bd: '', bt: '', bp: '' }), [err, setErr] = useState('');
  const p = PKG.find(x => x.id === pk);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = e => {
    e.preventDefault(); const miss = [];
    if (day == null) miss.push('a date'); if (slot == null) miss.push('a time');
    [['bn', 'your name'], ['bm', 'mobile'], ['be', 'email'], ['bd', 'date of birth']].forEach(([k, n]) => { if (!f[k].trim()) miss.push(n); });
    if (miss.length) { setErr('Please add ' + miss.join(', ') + '.'); return; }
    setErr(''); onBooked({ name: f.bn.trim(), p, when: `${fmtD(days[day])} at ${SL[slot]} IST` });
  };
  const fld = (id, lab, props = {}) => <div><label htmlFor={id}>{lab}</label><input id={id} value={f[id]} onChange={set(id)} {...props} /></div>;
  return (
    <section className="band" id="book">
      <div className="in">
        <Kick>Book a consultation</Kick>
        <h2 data-rv>Pick a session, a time and you are set.</h2>
        <form className="book" onSubmit={submit} noValidate>
          <div className="bpanel glass" data-rv>
            <div className="bh">Choose your consultation</div>
            <div className="pkpick">{PKG.map(x => <button type="button" key={x.id} className={'ch' + (pk === x.id ? ' on' : '')} onClick={() => setPk(x.id)}>{x.short} · {inr(x.a)}</button>)}</div>
            <div className="bh">Select a date</div>
            <div className="days">{days.map((d, i) => <button type="button" key={i} className={'ch' + (day === i ? ' on' : '')} onClick={() => { setDay(i); setSlot(null); }}><small>{d.toLocaleDateString('en-IN', { weekday: 'short' })}</small><b>{d.getDate()}</b><small>{d.toLocaleDateString('en-IN', { month: 'short' })}</small></button>)}</div>
            <div className="bh">Select a time (IST)</div>
            <div className="slots">{day == null ? <span className="note">Pick a date first.</span> : SL.map((s, i) => <button type="button" key={s} className={'ch' + (slot === i ? ' on' : '')} disabled={taken(day, i)} onClick={() => setSlot(i)}>{s}</button>)}</div>
            <div className="bh">Your details</div>
            <div className="fg">
              {fld('bn', 'Full name', { autoComplete: 'name' })}{fld('bm', 'Mobile (WhatsApp)', { inputMode: 'tel', autoComplete: 'tel' })}{fld('be', 'Email', { type: 'email', autoComplete: 'email' })}
              {fld('bd', 'Date of birth', { type: 'date' })}{fld('bt', 'Time of birth', { type: 'time' })}{fld('bp', 'Place of birth', { placeholder: 'City, state' })}
            </div>
            <p className="note" style={{ margin: '14px 0 0' }}>Open slots shown here are sample data. At launch they sync with the offline diary so the same hour is never sold twice.</p>
          </div>
          <aside className="sum glass" data-rv>
            <div className="bh">Your booking</div>
            <dl><dt>Session</dt><dd>{p.n}</dd><dt>Duration</dt><dd>{p.d}</dd><dt>Date</dt><dd>{day == null ? '—' : fmtD(days[day])}</dd><dt>Time</dt><dd>{slot == null ? '—' : SL[slot] + ' IST'}</dd></dl>
            <div className="tot">{inr(p.a)}</div>
            <button className="btn p" style={{ width: '100%' }} type="submit">Proceed to secure payment</button>
            {err && <p className="err" aria-live="polite">{err}</p>}
            <div className="pay"><span>UPI</span><span>Debit card</span><span>Credit card</span><span>Net banking</span></div>
            <p className="note" style={{ margin: '14px 0 0' }}>Confirmation and the video link arrive on WhatsApp and email.</p>
          </aside>
        </form>
      </div>
    </section>
  );
}

/* ---------------- Free tools ---------------- */
export function Tools() {
  const [z, setZ] = useState(''), [n, setN] = useState(''), [k, setK] = useState({ kn: '', km: '', ke: '', kd: '', kt: '', kp: '', kc: false }), [msg, setMsg] = useState(null);
  const zs = z ? (() => { const [, m, d] = z.split('-').map(Number); return signOf(m, d); })() : null;
  const num = n ? (() => { let s = [...n.replace(/\D/g, '')].reduce((a, b) => a + +b, 0); while (s > 9 && ![11, 22, 33].includes(s)) s = [...String(s)].reduce((a, b) => a + +b, 0); return s; })() : null;
  const sub = e => { e.preventDefault(); const miss = ['kn', 'km', 'ke', 'kd', 'kt', 'kp'].filter(x => !k[x].trim()); if (miss.length) { setMsg({ err: true, t: 'Please fill in every field so the Kundli can be prepared.' }); return; } setMsg({ t: `Thank you, ${k.kn.trim()}. Design preview: on the live site your basic Kundli is emailed within minutes${k.kc ? ', and insights follow on WhatsApp' : ''}.` }); };
  const fld = (id, lab, props = {}) => <div><label htmlFor={id}>{lab}</label><input id={id} value={k[id]} onChange={e => setK({ ...k, [id]: e.target.value })} {...props} /></div>;
  return (
    <section className="band" id="tools">
      <div className="in" data-orb="neptune" data-side="1">
        <Kick>Free astrology tools</Kick>
        <h2 data-rv>Explore the world of astrology, free.</h2>
        <div className="tools" data-rvg>
          <div className="tool glass">
            <h3>Sidereal sun sign finder</h3>
            <p style={{ color: 'var(--mute)' }}>Your rashi as the Vedic zodiac sees the Sun on your birthday.</p>
            <label htmlFor="zd">Date of birth</label><input id="zd" type="date" value={z} onChange={e => setZ(e.target.value)} />
            <div className="out">{zs ? <div className="fade" key={zs.hi}><div className="g"><span className="sym" style={{ color: zs.col }}>{zs.g}{V}</span>{zs.hi}</div><div>{zs.en} · {zs.el} sign · ruled by {zs.lord}</div><div style={{ color: 'var(--mute)', marginTop: 6 }}>Known for {zs.t}. Your Moon sign and Lagna need your birth time and place.</div></div> : <span style={{ color: 'var(--mute)' }}>Choose a date to reveal your sign.</span>}</div>
          </div>
          <div className="tool glass">
            <h3>Numerology life path</h3>
            <p style={{ color: 'var(--mute)' }}>The number your full birth date reduces to, and what it says about you.</p>
            <label htmlFor="nd">Date of birth</label><input id="nd" type="date" value={n} onChange={e => setN(e.target.value)} />
            <div className="out">{num ? <div className="fade" key={num}><div className="g" style={{ fontSize: 54 }}>{num}</div><div style={{ color: 'var(--mute)', marginTop: 6 }}>{NUM[num]}</div></div> : <span style={{ color: 'var(--mute)' }}>Choose a date to find your number.</span>}</div>
          </div>
          <div className="tool glass leadm">
            <div>
              <div className="kick">Free basic Kundli</div>
              <h3 style={{ fontSize: 30 }}>Get your free basic Kundli</h3>
              <p style={{ color: 'var(--mute)' }}>Your Lagna, Moon sign and Nakshatra, sent to your inbox. The basic Kundli is free; detailed consultations are paid and optional.</p>
              <div className="soon">{['Free Kundli generator', 'Nakshatra calculator', 'Mangal Dosha check', 'Kundli matching', 'Daily Panchang', 'Rashi calculator'].map(t => <div key={t}>{t}<small>Coming soon</small></div>)}</div>
            </div>
            <form onSubmit={sub} noValidate>
              <div className="fg">
                {fld('kn', 'Full name', { autoComplete: 'name' })}{fld('km', 'Mobile', { inputMode: 'tel', autoComplete: 'tel' })}{fld('ke', 'Email', { type: 'email', autoComplete: 'email' })}
                {fld('kd', 'Date of birth', { type: 'date' })}{fld('kt', 'Time of birth', { type: 'time' })}{fld('kp', 'Place of birth', { placeholder: 'City, state' })}
              </div>
              <div className="cons"><input type="checkbox" id="kc" checked={k.kc} onChange={e => setK({ ...k, kc: e.target.checked })} /><label htmlFor="kc">I agree to receive astrology insights and follow-ups on WhatsApp and email. I can opt out any time.</label></div>
              <button className="btn r" type="submit">Send my free Kundli</button>
              {msg && <p aria-live="polite" style={{ margin: '12px 0 0', color: msg.err ? '#ffb0a8' : 'var(--teal)' }}>{msg.t}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
