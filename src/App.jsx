import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Cosmos } from './three/Cosmos.js';
import { Loader, Nav, Floating, Modal } from './components/Chrome.jsx';
import { Hero, Marquee, About, Film, Help, Services, Why, Packages, Steps, Books, Stories, Insights, Faq, Final, Footer } from './components/Sections.jsx';
import { Quiz, Wheel, Booking, Tools } from './components/Interactive.jsx';
import { inr } from './data.js';

gsap.registerPlugin(ScrollTrigger);
const initSkin = () => {
  try { const v = localStorage.getItem('spn-skin'); if (v === 'light' || v === 'dark') return v; } catch (e) { /* storage blocked */ }
  const t = document.documentElement.getAttribute('data-theme');
  if (t === 'light' || t === 'dark') return t;
  return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};
const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const canvas = useRef(), lenis = useRef(), cosmos = useRef();
  const [prog, setProg] = useState(0), [ready, setReady] = useState(false);
  const [pk, setPk] = useState('personal'), [booked, setBooked] = useState(null);
  const [skin, setSkin] = useState(initSkin);
  useEffect(() => {
    document.documentElement.dataset.skin = skin;
    try { localStorage.setItem('spn-skin', skin); } catch (e) { /* storage blocked */ }
    cosmos.current?.setSkin?.(skin);
  }, [skin]);

  const go = useCallback(h => {
    const el = h === '#home' ? document.body : document.querySelector(h);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { offset: h === '#home' ? 0 : -70, duration: 1.6 });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }, []);
  const choose = useCallback(id => { setPk(id); go('#book'); }, [go]);

  // 3D universe
  useEffect(() => {
    let c;
    try {
      c = cosmos.current = new Cosmos(canvas.current, { reduced: RM, skin: document.documentElement.dataset.skin, onProgress: p => setProg(p) });
      c.init().catch(e => { console.error(e); setProg(1); });
    } catch (e) { console.error(e); setProg(1); }
    const fallback = setTimeout(() => setProg(1), 9000);
    return () => { clearTimeout(fallback); c?.dispose(); };
  }, []);
  useEffect(() => { if (prog >= 1) { const t = setTimeout(() => setReady(true), 400); return () => clearTimeout(t); } }, [prog]);

  // smooth scroll + scroll-driven animation
  useEffect(() => {
    if (!RM) {
      const l = lenis.current = new Lenis({ lerp: .085, smoothWheel: true });
      l.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => l.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    }
    const onScroll = () => cosmos.current?.setScroll(scrollY);
    addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(() => { cosmos.current?.measure?.(); ScrollTrigger.refresh(); });
    ro.observe(document.body);
    return () => { removeEventListener('scroll', onScroll); ro.disconnect(); lenis.current?.destroy(); };
  }, []);

  useEffect(() => {
    if (!ready) return;
    cosmos.current?.measure?.();
    if (RM) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hl]', { yPercent: 115, rotate: 3, duration: 1.4, ease: 'expo.out', stagger: .12, delay: .1 });
      gsap.from('[data-hero]', { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .5 });
      gsap.utils.toArray('[data-rv]').forEach(el => {
        if (el.closest('.hero')) return;
        gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
      gsap.utils.toArray('[data-rvg]').forEach(g => {
        const st = { trigger: g, start: 'top 90%', once: true };
        gsap.from(g, { y: 50, duration: 1.2, ease: 'expo.out', scrollTrigger: st });
        gsap.from(g.children, { opacity: 0, duration: 1, ease: 'power2.out', stagger: .08, clearProps: 'opacity', scrollTrigger: st });
      });
      gsap.utils.toArray('.qimg img, .collage .sub, .arch img').forEach(el => gsap.to(el, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, scrub: 1 } }));
            gsap.fromTo('.film', { scale: .9, borderRadius: 48 }, { scale: 1, borderRadius: 28, ease: 'none', scrollTrigger: { trigger: '.film', start: 'top 95%', end: 'top 35%', scrub: 1 } });
      gsap.to('.marq > div', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.marq', scrub: 1 } });
      // magnetic primary buttons
      if (matchMedia('(pointer:fine)').matches) gsap.utils.toArray('.btn.p, .btn.r').forEach(b => {
        const xt = gsap.quickTo(b, 'x', { duration: .6, ease: 'power3' }), yt = gsap.quickTo(b, 'y', { duration: .6, ease: 'power3' });
        b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * .25); yt((e.clientY - r.top - r.height / 2) * .35); });
        b.addEventListener('pointerleave', () => { xt(0); yt(0); });
      });
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [ready]);

  return (
    <>
      <canvas id="cosmos" ref={canvas} aria-hidden="true" />
      <div className="veil" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Loader progress={prog} done={ready} />
      <Nav go={go} skin={skin} setSkin={setSkin} />
      <main>
        <Hero go={go} />
        <Marquee />
        <About go={go} />
        <Film />
        <Help />
        <Quiz choose={choose} />
        <Services choose={choose} />
        <Why />
        <Wheel go={go} />
        <Packages choose={choose} />
        <Steps go={go} />
        <Books />
        <Booking pk={pk} setPk={setPk} onBooked={setBooked} />
        <Tools />
        <Stories />
        <Insights />
        <Faq />
        <Final go={go} />
      </main>
      <Footer go={go} />
      <Floating go={go} />
      {booked && (
        <Modal onClose={() => setBooked(null)}>
          <h3 style={{ fontSize: 28, color: 'var(--gold)' }}>Booking request ready</h3>
          <p style={{ color: 'var(--mute)' }}>{booked.name}, your <b style={{ color: 'var(--ink)' }}>{booked.p.n}</b> on <b style={{ color: 'var(--ink)' }}>{booked.when}</b> is held for payment of <b style={{ color: 'var(--gold)' }}>{inr(booked.p.a)}</b>.</p>
          <p className="note">Design preview: on the live site this step opens Razorpay checkout, then sends the confirmation and video link on WhatsApp and email. No payment is taken here.</p>
        </Modal>
      )}
    </>
  );
}
