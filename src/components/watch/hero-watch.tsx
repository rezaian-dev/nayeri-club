"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * The hero timepiece: a platinum-cased automatic with an obsidian dial tinted by the
 * Iris accent. It shows the real local time, sweeps the seconds hand smoothly, and
 * tilts gently toward the pointer. Geometry is fixed so server and client markup match.
 */

const C = 200;
const f = (n: number) => Math.round(n * 100) / 100;

/** 120 fine radial lines for the sunburst dial texture */
const sunburst = Array.from({ length: 120 }, (_, i) => {
  const a = (i / 120) * Math.PI * 2;
  return `M${C} ${C}L${f(C + 152 * Math.cos(a))} ${f(C + 152 * Math.sin(a))}`;
}).join("");

/** 60 minute ticks: longer every fifth */
const minuteTrack = Array.from({ length: 60 }, (_, i) => {
  const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
  const r1 = i % 5 === 0 ? 131 : 139;
  const r2 = 146;
  return `M${f(C + r1 * Math.cos(a))} ${f(C + r1 * Math.sin(a))}L${f(C + r2 * Math.cos(a))} ${f(C + r2 * Math.sin(a))}`;
}).join("");

const ROMAN = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

/** Hour, minute and second angles for a given instant (local time). */
function anglesFor(d: Date) {
  const s = d.getSeconds() + d.getMilliseconds() / 1000;
  const m = d.getMinutes() + s / 60;
  const h = (d.getHours() % 12) + m / 60;
  return { sec: s * 6, min: m * 6, hour: h * 30 };
}

export function HeroWatch({ className }: { className?: string }) {
  const reduce = useSafeReducedMotion();
  const [ready, setReady] = React.useState(false);

  const hourRef = React.useRef<SVGGElement>(null);
  const minRef = React.useRef<SVGGElement>(null);
  const secRef = React.useRef<SVGGElement>(null);
  const dateRef = React.useRef<SVGTextElement>(null);

  // ⏱️ one rAF loop writes transforms directly, so the hands never trigger React renders
  React.useEffect(() => {
    let frame = 0;
    let lastSecond = -1;
    let lastDay = -1;
    let started = false;

    const draw = () => {
      const now = new Date();
      const a = anglesFor(now);
      const second = now.getSeconds();

      // 🕰️ reduced motion: the seconds hand steps once a second instead of sweeping
      if (!reduce || second !== lastSecond) {
        lastSecond = second;
        const secDeg = reduce ? second * 6 : a.sec;
        hourRef.current?.setAttribute("transform", `rotate(${a.hour} ${C} ${C})`);
        minRef.current?.setAttribute("transform", `rotate(${a.min} ${C} ${C})`);
        secRef.current?.setAttribute("transform", `rotate(${secDeg} ${C} ${C})`);
      }

      const day = now.getDate();
      if (day !== lastDay && dateRef.current) {
        lastDay = day;
        dateRef.current.textContent = String(day);
      }

      // 👁️ reveal the hands only after the first frame has placed them at the real time
      if (!started) {
        started = true;
        setReady(true);
      }

      frame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  // 🧭 pointer tilt, spring-smoothed; disabled for reduced motion and touch-only devices
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn("relative mx-auto aspect-[400/480] w-full max-w-[400px]", className)}
    >
      <svg
        viewBox="0 -40 400 480"
        className={cn("size-full transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
        role="img"
        aria-label="ساعت مچی نیری با صفحه‌ی ابسیدین و نمایش زمان محلی"
      >
        <defs>
          <linearGradient id="hw-strap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2452" />
            <stop offset="1" stopColor="#06050f" />
          </linearGradient>
          <linearGradient id="hw-steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbfcff" />
            <stop offset="0.2" stopColor="#9aa3b8" />
            <stop offset="0.38" stopColor="#2a3044" />
            <stop offset="0.56" stopColor="#d4dbea" />
            <stop offset="0.76" stopColor="#4a5269" />
            <stop offset="1" stopColor="#eef2fa" />
          </linearGradient>
          <linearGradient id="hw-bezel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1b1f33" />
            <stop offset="0.3" stopColor="#8b93aa" />
            <stop offset="0.5" stopColor="#eef2fb" />
            <stop offset="0.7" stopColor="#3a4157" />
            <stop offset="1" stopColor="#1b1f33" />
          </linearGradient>
          <radialGradient id="hw-dial" cx="50%" cy="34%" r="70%">
            <stop offset="0" stopColor="#2e2a72" />
            <stop offset="0.55" stopColor="#120f33" />
            <stop offset="1" stopColor="#040309" />
          </radialGradient>
          <linearGradient id="hw-hand" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8b93aa" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#4a5269" />
          </linearGradient>
          <linearGradient id="hw-glint" x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="0.4" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="0.41" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="hw-face">
            <circle cx={C} cy={C} r={150} />
          </clipPath>
        </defs>

        {/* straps: deep iris leather tucked behind the case */}
        <rect x="132" y="-40" width="136" height="180" rx="22" fill="url(#hw-strap)" />
        <rect x="132" y="290" width="136" height="180" rx="22" fill="url(#hw-strap)" />
        <path d="M200 -30V90M200 300V420" stroke="#9d90ff" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="4 5" />

        {/* lugs */}
        <rect x="146" y="8" width="108" height="56" rx="16" fill="url(#hw-steel)" />
        <rect x="146" y="336" width="108" height="56" rx="16" fill="url(#hw-steel)" />

        {/* case and bezel */}
        <circle cx={C} cy={C} r={178} fill="url(#hw-steel)" />
        <circle cx={C} cy={C} r={170} fill="url(#hw-bezel)" />
        <circle cx={C} cy={C} r={167} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="10" strokeDasharray="1 2.6" />
        <circle cx={C} cy={C} r={158} fill="#06060d" />

        {/* dial */}
        <circle cx={C} cy={C} r={150} fill="url(#hw-dial)" />
        <g clipPath="url(#hw-face)">
          <path d={sunburst} stroke="rgba(160,150,255,0.09)" strokeWidth="0.6" />
        </g>
        <path d={minuteTrack} stroke="rgba(230,234,255,0.66)" strokeWidth="1" />

        {/* signature */}
        <text
          x={C}
          y="150"
          textAnchor="middle"
          fontSize="12.5"
          letterSpacing="6.5"
          fill="#eef1ff"
          style={{ fontFamily: "var(--font-latin), serif" }}
        >
          NAYERI
        </text>

        {/* Roman numerals at the four quarters, batons for the rest */}
        {Array.from({ length: 12 }, (_, i) => {
          const major = i % 3 === 0;
          return (
            <g key={i} transform={`rotate(${i * 30} ${C} ${C})`}>
              {major ? (
                <text
                  x={C}
                  y="88"
                  textAnchor="middle"
                  fontSize="15"
                  letterSpacing="0.5"
                  fill="#eef1ff"
                  style={{ fontFamily: "var(--font-latin), serif" }}
                >
                  {ROMAN[i]}
                </text>
              ) : (
                <rect x="197.5" y="62" width="5" height="18" rx="1.2" fill="url(#hw-hand)" />
              )}
            </g>
          );
        })}

        {/* date window */}
        <rect x="283" y="189" width="32" height="22" rx="4" fill="#eef1ff" stroke="rgba(0,0,0,0.45)" strokeWidth="0.8" />
        <text
          ref={dateRef}
          x="299"
          y="205"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          fill="#0b0a1a"
          style={{ fontFamily: "var(--font-latin), sans-serif" }}
        />

        {/* hands: hidden until the first frame has set their real angles */}
        <g opacity={ready ? 1 : 0}>
          <g ref={hourRef}>
            <path d="M195.5 210L198.6 118H201.4L204.5 210Z" fill="url(#hw-hand)" />
            <path d="M199.4 200L199.8 130H200.2L200.6 200Z" fill="#9d90ff" fillOpacity="0.95" />
          </g>
          <g ref={minRef}>
            <path d="M194.5 214L198.4 62H201.6L205.5 214Z" fill="url(#hw-hand)" />
            <path d="M199.3 204L199.7 78H200.3L200.7 204Z" fill="#9d90ff" fillOpacity="0.95" />
          </g>
          <g ref={secRef}>
            <line x1={C} y1="268" x2={C} y2="44" stroke="#9d90ff" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx={C} cy="252" r="7" fill="#9d90ff" />
            <circle cx={C} cy="252" r="2.2" fill="#06060d" />
          </g>
          <circle cx={C} cy={C} r="6" fill="url(#hw-hand)" />
          <circle cx={C} cy={C} r="2" fill="#9d90ff" />
        </g>

        {/* sapphire crystal glint */}
        <path d="M58 200A142 142 0 0 1 252 56L218 200Z" fill="url(#hw-glint)" clipPath="url(#hw-face)" />

        {/* crown */}
        <rect x="374" y="186" width="24" height="28" rx="6" fill="url(#hw-steel)" />
        <path d="M382 190V210M387 190V210M392 190V210" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />

        <circle cx={C} cy={C} r={178} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
      </svg>
    </motion.div>
  );
}
