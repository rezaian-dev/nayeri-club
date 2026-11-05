"use client";

import * as React from "react";

/**
 * The hero timepiece — a face-on automatic with a sunburst dial, applied
 * indices, luminous hands and a live seconds hand. Geometry is precomputed at
 * module load so server and client markup match exactly.
 */

const f = (n: number) => Math.round(n * 100) / 100;
const C = 200;

const sunburst = Array.from({ length: 120 }, (_, i) => {
  const a = (i / 120) * Math.PI * 2;
  return `M${C} ${C}L${f(C + 152 * Math.cos(a))} ${f(C + 152 * Math.sin(a))}`;
}).join("");

const minuteTrack = Array.from({ length: 60 }, (_, i) => {
  const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
  const r1 = i % 5 === 0 ? 131 : 139;
  const r2 = 146;
  return `M${f(C + r1 * Math.cos(a))} ${f(C + r1 * Math.sin(a))}L${f(C + r2 * Math.cos(a))} ${f(C + r2 * Math.sin(a))}`;
}).join("");

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 1000);
  return () => window.clearInterval(id);
};
const snapshot = () => Math.floor(Date.now() / 1000);
const serverSnapshot = () => 0;

export function HeroWatch({ className }: { className?: string }) {
  const now = React.useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const d = now ? new Date(now * 1000) : null;
  const s = d ? d.getSeconds() : 30;
  const m = d ? d.getMinutes() : 10;
  const h = d ? d.getHours() % 12 : 10;
  const date = d ? d.getDate() : 13;

  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hrDeg = h * 30 + m * 0.5;

  return (
    <svg viewBox="0 -40 400 480" className={className} role="img" aria-label="ساعت مچی نیر‌ی — نمای زنده">
      <defs>
        <linearGradient id="nw-strap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#263159" />
          <stop offset="1" stopColor="#0a0f24" />
        </linearGradient>
        <linearGradient id="nw-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbfdff" />
          <stop offset="0.2" stopColor="#8c95aa" />
          <stop offset="0.38" stopColor="#262c40" />
          <stop offset="0.56" stopColor="#c7cfe2" />
          <stop offset="0.76" stopColor="#434b61" />
          <stop offset="1" stopColor="#e6ebf6" />
        </linearGradient>
        <linearGradient id="nw-bezel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a1f31" />
          <stop offset="0.3" stopColor="#7a839a" />
          <stop offset="0.5" stopColor="#e9EEf8" />
          <stop offset="0.7" stopColor="#353c52" />
          <stop offset="1" stopColor="#1a1f31" />
        </linearGradient>
        <radialGradient id="nw-dial" cx="50%" cy="36%" r="68%">
          <stop offset="0" stopColor="#22337f" />
          <stop offset="0.55" stopColor="#0d1544" />
          <stop offset="1" stopColor="#040819" />
        </radialGradient>
        <linearGradient id="nw-hand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8c95aa" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#4b5368" />
        </linearGradient>
        <linearGradient id="nw-glint" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.26" />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="0.41" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="nw-face">
          <circle cx={C} cy={C} r={150} />
        </clipPath>
      </defs>

      {/* straps — tucked behind the case so they read as continuous */}
      <rect x="132" y="-40" width="136" height="180" rx="22" fill="url(#nw-strap)" />
      <rect x="132" y="290" width="136" height="180" rx="22" fill="url(#nw-strap)" />
      <path d="M200 -30V90M200 300V420" stroke="#4fe3f0" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="4 5" />

      {/* lugs */}
      <rect x="146" y="8" width="108" height="56" rx="16" fill="url(#nw-steel)" />
      <rect x="146" y="336" width="108" height="56" rx="16" fill="url(#nw-steel)" />

      {/* case + bezel */}
      <circle cx={C} cy={C} r={178} fill="url(#nw-steel)" />
      <circle cx={C} cy={C} r={170} fill="url(#nw-bezel)" />
      <circle cx={C} cy={C} r={167} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="10" strokeDasharray="1 2.6" />
      <circle cx={C} cy={C} r={158} fill="#070a18" />

      {/* dial */}
      <circle cx={C} cy={C} r={150} fill="url(#nw-dial)" />
      <g clipPath="url(#nw-face)">
        <path d={sunburst} stroke="rgba(170,185,255,0.085)" strokeWidth="0.6" />
      </g>
      <path d={minuteTrack} stroke="rgba(226,232,255,0.62)" strokeWidth="1" />

      {/* signature */}
      <text x={C} y="150" textAnchor="middle" fontSize="12.5" letterSpacing="6.5" fill="#e4eaff" style={{ fontFamily: "var(--font-latin), serif" }}>
        NAYERI
      </text>
      <text x={C} y="165" textAnchor="middle" fontSize="5.2" letterSpacing="3" fill="#8fa3e0" style={{ fontFamily: "var(--font-latin), sans-serif" }}>
        AUTOMATIC · CHRONOMETER
      </text>

      {/* applied indices */}
      {Array.from({ length: 12 }, (_, i) => {
        const major = i % 3 === 0;
        return (
          <g key={i} transform={`rotate(${i * 30} ${C} ${C})`}>
            <rect
              x={major ? 195.5 : 197.5}
              y={major ? 56 : 62}
              width={major ? 9 : 5}
              height={major ? 26 : 18}
              rx="1.2"
              fill="url(#nw-hand)"
            />
          </g>
        );
      })}

      {/* date window */}
      <rect x="283" y="189" width="32" height="22" rx="4" fill="#eef2ff" stroke="rgba(0,0,0,0.45)" strokeWidth="0.8" />
      <text x="299" y="205" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0b0e1a" style={{ fontFamily: "var(--font-latin), sans-serif" }}>
        {date}
      </text>

      {/* hands */}
      <g transform={`rotate(${hrDeg} ${C} ${C})`}>
        <path d="M195.5 210L198.6 118H201.4L204.5 210Z" fill="url(#nw-hand)" />
        <path d="M199.4 200L199.8 130H200.2L200.6 200Z" fill="#4fe3f0" fillOpacity="0.9" />
      </g>
      <g transform={`rotate(${minDeg} ${C} ${C})`}>
        <path d="M194.5 214L198.4 62H201.6L205.5 214Z" fill="url(#nw-hand)" />
        <path d="M199.3 204L199.7 78H200.3L200.7 204Z" fill="#4fe3f0" fillOpacity="0.9" />
      </g>
      <g transform={`rotate(${secDeg} ${C} ${C})`}>
        <line x1={C} y1="268" x2={C} y2="44" stroke="#4fe3f0" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx={C} cy="252" r="7" fill="#4fe3f0" />
        <circle cx={C} cy="252" r="2.2" fill="#070a18" />
      </g>
      <circle cx={C} cy={C} r="6" fill="url(#nw-hand)" />
      <circle cx={C} cy={C} r="2" fill="#4fe3f0" />

      {/* sapphire crystal glint */}
      <path d="M58 200A142 142 0 0 1 252 56L218 200Z" fill="url(#nw-glint)" clipPath="url(#nw-face)" />

      {/* crown */}
      <rect x="374" y="186" width="24" height="28" rx="6" fill="url(#nw-steel)" />
      <path d="M382 190V210M387 190V210M392 190V210" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />

      <circle cx={C} cy={C} r={178} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
    </svg>
  );
}
