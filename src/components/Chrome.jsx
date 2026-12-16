import { useEffect, useRef, useState } from 'react';
import { M } from '../data.js';

export function Loader({ progress, done }) {
  return (
    <div className={'loader' + (done ? ' done' : '')} aria-hidden={done}>
      <div className="lw">
        <img src={M('astrolabe.webp')} alt="" />
        <b>Suryadeo Prasad Nirala</b>
        <div className="bar"><i style={{ width: Math.round(progress * 100) + '%' }} /></div>
        <small>Aligning the stars · {Math.round(progress * 100)}%</small>
      </div>
    </div>
  );
}

const LINKS = [['#about', 'About'], ['#film', 'Film'], ['#services', 'Services'], ['#ask', 'Ask the stars'], ['#tools', 'Free tools'], ['#insights', 'Insights'], ['#faq', 'FAQ']];

export function Nav({ go }) {
  const [solid, setSolid] = useState(false), [hide, setHide] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    let last = 0;
    const on = () => { const y = scrollY; setSolid(y > 40); setHide(y > 300 && y > last + 4); if (y < last - 4) setHide(false); last = y; };
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const click = e => { const h = e.currentTarget.getAttribute('href'); if (h?.startsWith('#')) { e.preventDefault(); setOpen(false); go(h); } };
  return (
    <>
      <header className={(solid ? 'solid ' : '') + (hide && !open ? 'hide' : '')}>
        <nav className="nav" aria-label="Main">
          <a className="logo" href="#home" onClick={click}>
            <img src={M('astrolabe.webp')} alt="" />
            <span><b>Suryadeo Prasad Nirala</b><small className="hi">सूर्यदेव प्रसाद निराला · Astrologer</small></span>
          </a>
          <div className="links">{LINKS.map(([h, t]) => <a key={h} href={h} onClick={click}>{t}</a>)}</div>
          <a className="btn p" href="#book" onClick={click}>Book consultation</a>
          <button className={'burger' + (open ? ' on' : '')} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
        </nav>
      </header>
      <div className={'drawer' + (open ? ' on' : '')} aria-hidden={!open}>
        {LINKS.map(([h, t], i) => <a key={h} href={h} onClick={click} style={{ transitionDelay: open ? 0.15 + i * 0.05 + 's' : '0s' }}>{t}</a>)}
        <a className="btn p" href="#book" onClick={click} style={{ transitionDelay: open ? '.5s' : '0s' }}>Book consultation</a>
      </div>
    </>
  );
}

export function Floating({ go }) {
  const [off, setOff] = useState(true);
  useEffect(() => { const on = () => setOff(scrollY < innerHeight * .6); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on); }, []);
  return (
    <div className={'fl' + (off ? ' off' : '')}>
      <a className="wa" href="https://wa.me/" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" fill="#fff"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.6-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.3 1.4 3.5 2.4 3.6 5.8 5c2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.3z" /></svg></a>
      <a className="bk" href="#book" onClick={e => { e.preventDefault(); go('#book'); }}>Book a consultation</a>
    </div>
  );
}

export function Cursor() {
  const a = useRef(), b = useRef();
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf;
    const mv = e => { x = e.clientX; y = e.clientY; b.current.style.transform = `translate(${x}px,${y}px)`; const big = e.target.closest?.('a,button,.opt,input'); a.current.classList.toggle('big', !!big); };
    const tick = () => { cx += (x - cx) * .16; cy += (y - cy) * .16; a.current.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(tick); };
    addEventListener('pointermove', mv); tick();
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(raf); };
  }, []);
  return <><div className="cur" ref={a} aria-hidden="true" /><div className="dotc" ref={b} aria-hidden="true" /></>;
}

export function Modal({ children, onClose }) {
  const btn = useRef();
  useEffect(() => { btn.current?.focus(); const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="glass fade">{children}<button ref={btn} className="btn p" style={{ marginTop: 18 }} onClick={onClose}>Done</button></div>
    </div>
  );
}
