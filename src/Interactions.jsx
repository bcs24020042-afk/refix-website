import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  FlipHorizontal2,
  Grip,
  ScanLine,
  Wrench,
  ShieldCheck,
} from "lucide-react";

export function Bot() {
  const head = useRef(null),
    eye = useRef(null),
    reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const mx = gsap.quickTo(eye.current, "x", { duration: 0.25 }),
      my = gsap.quickTo(eye.current, "y", { duration: 0.25 });
    function track(e) {
      const r = head.current.getBoundingClientRect();
      mx(Math.tanh((e.clientX - r.left - r.width / 2) / 165) * 2.3);
      my(Math.tanh((e.clientY - r.top - r.height / 2) / 110) * 1.9);
    }
    window.addEventListener("pointermove", track);
    return () => {
      window.removeEventListener("pointermove", track);
      mx.tween.kill();
      my.tween.kill();
    };
  }, [reduced]);
  return (
    <svg ref={head} className="bot" viewBox="0 0 44 40" aria-label="ReFix Bot">
      <path
        d="M10 10h8V6h-3V2h5v6h5V2h5v4h-3v4h7l4 5v4h4v9h-4v5h-7v4h-5v-4H16v4h-5v-4H6v-5H2v-9h4v-4Z"
        fill="#c6f04a"
      />
      <rect x="9" y="14" width="26" height="15" rx="3" fill="#151b16" />
      <g ref={eye}>
        <rect x="13" y="18" width="6" height="6" fill="#c6f04a" />
        <rect x="25" y="18" width="6" height="6" fill="#ff7a2f" />
      </g>
    </svg>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <Bot />
      ReFix<span className="logo-dot">.</span>
    </span>
  );
}
export function Magnet({ children, className = "", ...props }) {
  const x = useMotionValue(0),
    y = useMotionValue(0),
    sx = useSpring(x, { stiffness: 300, damping: 22 }),
    sy = useSpring(y, { stiffness: 300, damping: 22 }),
    reduced = useReducedMotion();
  return (
    <motion.button
      className={"btn " + className}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.07);
        y.set((e.clientY - r.top - r.height / 2) * 0.09);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
export function Ticker({ reverse = false }) {
  const track = useRef(null),
    reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const el = track.current;
    const tween = gsap.fromTo(
      el,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: 65, repeat: -1, ease: "none" },
    );
    let last = scrollY,
      when = performance.now(),
      decay;
    const scroll = () => {
      const now = performance.now(),
        velocity = Math.abs(scrollY - last) / Math.max(16, now - when);
      tween.timeScale(1 + Math.min(4, velocity * 0.7));
      last = scrollY;
      when = now;
      decay?.kill();
      decay = gsap.to(tween, { timeScale: 1, duration: 0.7 });
    };
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      removeEventListener("scroll", scroll);
      tween.kill();
      decay?.kill();
    };
  }, [reverse, reduced]);
  const items = reverse
    ? ["DIAGNOSE", "DISASSEMBLE", "REPAIR", "REASSEMBLE"]
    : ["SCREEN REPLACEMENT", "BATTERY SWAP", "LOGIC BOARD", "ZERO E-WASTE"];
  return (
    <div className={"ticker " + (reverse ? "reverse" : "")} aria-hidden="true">
      <div ref={track}>
        {Array.from({ length: 4 }, (_, n) => (
          <div key={n}>
            {items.map((t) => (
              <span key={t}>
                <i>✳</i>
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export function Counter({ value }) {
  const ref = useRef(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const obj = { n: 0 },
      el = ref.current;
    if (reduced) {
      el.textContent = value;
      return;
    }
    const tween = gsap.to(obj, {
      n: value,
      duration: 0.65,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = Math.round(obj.n);
      },
    });
    return () => tween.kill();
  }, [value, reduced]);
  return <span ref={ref}>{value}</span>;
}
const toolCards = [
  [
    "Precision driver",
    "Match the bit to the fastener. Keep each screw beside its original position on a drawn screw map.",
    Wrench,
  ],
  [
    "Nylon spudger",
    "Lift a press connector at its reinforced edge. Check the model guide for the release direction.",
    ScanLine,
  ],
  [
    "ESD mat",
    "Connect the mat and wrist strap to the grounding point specified by their manufacturer.",
    ShieldCheck,
  ],
];
export function Toolbench() {
  const [flips, setFlips] = useState({}),
    bounds = useRef(null);
  return (
    <section id="tools" className="wrap tools-section">
      <div className="kicker">
        <span /> FIELD EQUIPMENT
      </div>
      <div className="section-head">
        <h2>
          Tool bench<span>.</span>
        </h2>
        <small>
          <Grip size={13} /> Drag or flip a card
        </small>
      </div>
      <div className="tool-deck" ref={bounds}>
        {toolCards.map(([name, tip, Icon], i) => (
          <motion.button
            key={name}
            drag
            dragConstraints={bounds}
            dragElastic={0.09}
            dragMomentum={false}
            whileDrag={{ zIndex: 5, scale: 1.03 }}
            onTap={() => setFlips((prev) => ({ ...prev, [i]: !prev[i] }))}
            aria-label={"Flip " + name}
            aria-pressed={!!flips[i]}
            className={"tool-card " + (flips[i] ? "flipped" : "")}
          >
            <span className="tool-face">
              <Icon size={30} />
              <FlipHorizontal2 size={16} />
            </span>
            <b>{name}</b>
            {flips[i] && <p>{tip}</p>}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
export function Footer() {
  const bounds = useRef(null);
  return (
    <footer>
      <div className="wrap footer-in">
        <a href="#top" aria-label="ReFix home">
          <Brand />
        </a>
        <div className="badge-tray" ref={bounds}>
          {["REPAIR", "REUSE", "REPEAT"].map((s, i) => (
            <motion.span
              key={s}
              drag
              dragConstraints={bounds}
              dragElastic={0.16}
              dragTransition={{ bounceStiffness: 420, bounceDamping: 14 }}
              whileDrag={{ scale: 1.09, rotate: i % 2 ? 9 : -9, zIndex: 3 }}
            >
              {s}
            </motion.span>
          ))}
        </div>
        <a href="#top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}
