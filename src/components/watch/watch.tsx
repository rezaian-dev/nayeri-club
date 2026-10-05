"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { Product, WatchPalette } from "@/lib/data/content";

/* -------------------------------------------------------------------------------------------------
 * Helpers
 * ----------------------------------------------------------------------------------------------- */

const emptySubscribe = () => () => {};

/** true only after hydration — keeps server/client markup identical */
export function useMounted() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

/** current day of month, null on the server (avoids hydration mismatch) */
export function useToday() {
  const mounted = useMounted();
  return mounted ? new Date().getDate() : null;
}

const CX = 160;
const CY = 240;

const HAND_ORIGIN = {
  transformBox: "view-box",
  transformOrigin: `${CX}px ${CY}px`,
} as const;

function rotate<T extends SVGElement>(el: T | null, deg: number) {
  if (!el) return;
  el.style.transform = `rotate(${deg}deg)`;
}

function staticHand(deg: number) {
  return { ...HAND_ORIGIN, transform: `rotate(${deg}deg)` };
}

/**
 * Drives the hands imperatively (~30fps) instead of through React state:
 * zero re-renders, zero jank, and the markup stays identical to the server.
 */
function useLiveHands(
  live: boolean,
  refs: {
    hour: React.RefObject<SVGGElement | null>;
    minute: React.RefObject<SVGGElement | null>;
    second: React.RefObject<SVGGElement | null>;
  },
) {
  React.useEffect(() => {
    if (!live) return;
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      if (now - last > 32) {
        last = now;
        const d = new Date();
        const s = d.getSeconds() + d.getMilliseconds() / 1000;
        const m = d.getMinutes() + s / 60;
        const h = (d.getHours() % 12) + m / 60;
        rotate(refs.hour.current, h * 30);
        rotate(refs.minute.current, m * 6);
        rotate(refs.second.current, s * 6);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, refs.hour, refs.minute, refs.second]);
}

/* -------------------------------------------------------------------------------------------------
 * Dial furniture
 * ----------------------------------------------------------------------------------------------- */

function MinuteTrack({ palette }: { palette: WatchPalette }) {
  return (
    <g>
      <circle cx={CX} cy={CY} r={87} fill="none" stroke={palette.ink} strokeOpacity={0.28} strokeWidth={0.5} />
      {Array.from({ length: 60 }).map((_, i) => {
        const major = i % 5 === 0;
        return (
          <line
            key={i}
            x1={CX}
            y1={CY - 88}
            x2={CX}
            y2={CY - (major ? 80.5 : 84.5)}
            stroke={palette.ink}
            strokeOpacity={major ? 0.82 : 0.34}
            strokeWidth={major ? 1.5 : 0.7}
            strokeLinecap="round"
            style={staticHand(i * 6)}
          />
        );
      })}
    </g>
  );
}

function AppliedIndices({ palette }: { palette: WatchPalette }) {
  return (
    <g style={{ filter: "url(#indexShadow)" }}>
      {Array.from({ length: 12 }).map((_, i) => {
        if (i === 3) return null; // date window lives here
        const cardinal = i % 3 === 0;
        const isTwelve = i === 0;
        const w = isTwelve ? 3.1 : cardinal ? 4.6 : 2.4;
        const h = isTwelve ? 21 : cardinal ? 19 : 12;
        return (
          <g key={i} style={staticHand(i * 30)}>
            {isTwelve ? (
              <>
                <rect x={CX - 8.4} y={CY - 71} width={4.6} height={21} rx={1.5} fill={`url(#idx-${"body"})`} />
                <rect x={CX + 3.8} y={CY - 71} width={4.6} height={21} rx={1.5} fill="url(#idxbody)" />
                <rect x={CX - 7.6} y={CY - 69.6} width={1.4} height={18} rx={0.7} fill="#fff" fillOpacity={0.5} />
                <rect x={CX + 4.6} y={CY - 69.6} width={1.4} height={18} rx={0.7} fill="#fff" fillOpacity={0.5} />
              </>
            ) : (
              <>
                <rect x={CX - w / 2} y={CY - 70} width={w} height={h} rx={1.3} fill="url(#idxbody)" />
                <rect x={CX - w / 2} y={CY - 70} width={w} height={h} rx={1.3} fill="none" stroke="#ffffff" strokeOpacity={0.22} strokeWidth={0.4} />
                <rect x={CX - w / 2 + 0.5} y={CY - 68.6} width={0.9} height={h - 3} rx={0.45} fill={palette.accent} fillOpacity={0.85} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
}

function Sunburst() {
  const rays = Array.from({ length: 180 });
  return (
    <g opacity={0.5}>
      {rays.map((_, i) => (
        <line
          key={i}
          x1={CX}
          y1={CY - 10}
          x2={CX}
          y2={CY - 90}
          stroke={i % 2 === 0 ? "#ffffff" : "#000000"}
          strokeOpacity={i % 2 === 0 ? 0.18 : 0.16}
          strokeWidth={0.55}
          style={staticHand(i * 2)}
        />
      ))}
    </g>
  );
}

function Guilloche({ palette }: { palette: WatchPalette }) {
  return (
    <g>
      {Array.from({ length: 26 }).map((_, i) => (
        <circle
          key={i}
          cx={CX}
          cy={CY}
          r={6 + i * 3.2}
          fill="none"
          stroke={i % 2 === 0 ? "#ffffff" : palette.dialEdge}
          strokeOpacity={i % 2 === 0 ? 0.075 : 0.22}
          strokeWidth={1.1}
        />
      ))}
      {Array.from({ length: 48 }).map((_, i) => (
        <line
          key={i}
          x1={CX}
          y1={CY - 8}
          x2={CX}
          y2={CY - 89}
          stroke="#000000"
          strokeOpacity={0.08}
          strokeWidth={0.6}
          style={staticHand(i * 7.5)}
        />
      ))}
    </g>
  );
}

function Movement({ palette }: { palette: WatchPalette }) {
  return (
    <g>
      {/* main plate */}
      <circle cx={CX} cy={CY} r={89} fill={`url(#plate)`} />
      {/* bridges */}
      <path
        d="M92 226c10-30 44-46 76-34 20 8 26 26 16 42-12 20-40 28-66 18-22-8-32-14-26-26Z"
        fill="url(#bridge)"
        stroke="#ffffff"
        strokeOpacity={0.16}
        strokeWidth={0.7}
      />
      <path
        d="M150 300c16-12 42-6 50 10 6 12-4 24-22 24-22 0-38-22-28-34Z"
        fill="url(#bridge)"
        stroke="#ffffff"
        strokeOpacity={0.1}
        strokeWidth={0.6}
      />
      <path
        d="M108 176c14-16 44-22 62-8"
        fill="none"
        stroke="#ffffff"
        strokeOpacity={0.14}
        strokeWidth={0.7}
        strokeDasharray="2.5 2"
      />
      {/* gears */}
      <g style={staticHand(0)}>
        <circle cx={146} cy={222} r={25} fill="none" stroke="url(#gear)" strokeWidth={2.6} strokeDasharray="2.6 3.2" />
        <circle cx={146} cy={222} r={17} fill="url(#gear)" opacity={0.55} />
        <circle cx={146} cy={222} r={4.4} fill="#d9d2ff" />
      </g>
      <g style={staticHand(26)}>
        <circle cx={198} cy={270} r={14} fill="none" stroke="url(#gear)" strokeWidth={2.2} strokeDasharray="2.4 2.8" />
        <circle cx={198} cy={270} r={4.6} fill={palette.accent} />
      </g>
      <g style={staticHand(-18)}>
        <circle cx={184} cy={210} r={9.5} fill="none" stroke="url(#gear)" strokeWidth={1.9} strokeDasharray="1.8 2.4" />
      </g>
      {/* balance wheel */}
      <g>
        <circle cx={122} cy={282} r={20} fill="none" stroke="url(#gear)" strokeWidth={2.8} />
        <circle cx={122} cy={282} r={20} fill="none" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={0.7} />
        <path d="M122 266v32M108 274l28 16M136 274l-28 16" stroke="url(#gear)" strokeWidth={0.9} strokeOpacity={0.8} />
        <circle cx={122} cy={282} r={3} fill="#b7a9ff" />
      </g>
      {/* jewels */}
      {[
        [170, 244],
        [138, 256],
        [192, 232],
        [156, 288],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.3} fill="#ff5d7a" opacity={0.9} />
      ))}
    </g>
  );
}

/* -------------------------------------------------------------------------------------------------
 * Watch
 * ----------------------------------------------------------------------------------------------- */

type WatchProps = {
  palette: WatchPalette;
  dialStyle?: Product["dialStyle"];
  bracelet?: Product["bracelet"];
  /** live hands, driven by the real clock */
  live?: boolean;
  /** fixed pose for static renders (10:10 by default) */
  pose?: { h: number; m: number; s: number };
  showBracelet?: boolean;
  className?: string;
};

export function Watch({
  palette,
  dialStyle = "sunburst",
  bracelet = "steel",
  live = false,
  pose = { h: 10, m: 10, s: 32 },
  showBracelet = false,
  className,
}: WatchProps) {
  const uid = React.useId().replace(/[:]/g, "");
  const today = useToday();

  const hourRef = React.useRef<SVGGElement>(null);
  const minuteRef = React.useRef<SVGGElement>(null);
  const secondRef = React.useRef<SVGGElement>(null);
  useLiveHands(live, { hour: hourRef, minute: minuteRef, second: secondRef });

  const id = (name: string) => `${name}-${uid}`;

  return (
    <svg
      viewBox={showBracelet ? "0 0 320 480" : "18 98 452 452"}
      className={cn("h-auto w-full select-none overflow-visible", className)}
      role="img"
      aria-label="ساعت مچی مکانیکی نیر‌ی — نمایش زنده‌ی زمان"
    >
      <defs>
        {/* ---------- case metals ---------- */}
        <linearGradient id={id("case")} x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0%" stopColor="#f7fbff" />
          <stop offset="10%" stopColor="#c2cbd9" />
          <stop offset="24%" stopColor="#6d7686" />
          <stop offset="40%" stopColor="#b3bdcb" />
          <stop offset="54%" stopColor="#4d5564" />
          <stop offset="68%" stopColor="#9fa9b8" />
          <stop offset="84%" stopColor="#5d6675" />
          <stop offset="100%" stopColor="#dfe7f2" />
        </linearGradient>
        <radialGradient id={id("bezel")} cx="34%" cy="22%" r="86%">
          <stop offset="0%" stopColor="#fbfdff" />
          <stop offset="24%" stopColor="#dbe3ef" />
          <stop offset="46%" stopColor="#94a0b2" />
          <stop offset="66%" stopColor="#5b6473" />
          <stop offset="84%" stopColor="#8c96a7" />
          <stop offset="100%" stopColor="#2f3644" />
        </radialGradient>
        <linearGradient id={id("caseEdge")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#cfd9e7" stopOpacity="0.5" />
          <stop offset="58%" stopColor="#2b323f" stopOpacity="0.7" />
          <stop offset="82%" stopColor="#aab5c5" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id={id("bezelInner")} cx="50%" cy="50%" r="50%">
          <stop offset="86%" stopColor="#0e1218" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#5c6575" stopOpacity="0.75" />
        </radialGradient>
        <linearGradient id={id("bevel")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={id("bracelet")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3f4756" />
          <stop offset="10%" stopColor="#7d8798" />
          <stop offset="26%" stopColor="#c3ccda" />
          <stop offset="42%" stopColor="#8a94a5" />
          <stop offset="58%" stopColor="#cfd8e5" />
          <stop offset="74%" stopColor="#6d7686" />
          <stop offset="90%" stopColor="#9aa4b4" />
          <stop offset="100%" stopColor="#3a424f" />
        </linearGradient>
        <linearGradient id={id("braceletCenter")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b95a6" />
          <stop offset="22%" stopColor="#dfe6f1" />
          <stop offset="55%" stopColor="#a6b0c0" />
          <stop offset="100%" stopColor="#69717f" />
        </linearGradient>
        <linearGradient id={id("bandFade")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="7%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="9%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="92%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="95%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <mask id={id("bandMask")} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="480">
          <rect x="0" y="0" width="320" height="480" fill={`url(#${id("bandFade")})`} />
        </mask>
        <linearGradient id={id("strap")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.strapEdge} />
          <stop offset="26%" stopColor={palette.strap} />
          <stop offset="52%" stopColor={palette.strapEdge} />
          <stop offset="76%" stopColor={palette.strap} />
          <stop offset="100%" stopColor={palette.strapEdge} />
        </linearGradient>

        {/* ---------- dial ---------- */}
        <radialGradient id={id("dial")} cx="36%" cy="24%" r="82%">
          <stop offset="0%" stopColor={palette.dial} />
          <stop offset="52%" stopColor={palette.dial} />
          <stop offset="82%" stopColor={palette.dialEdge} />
          <stop offset="100%" stopColor={palette.dialEdge} />
        </radialGradient>
        <radialGradient id={id("dialVignette")} cx="50%" cy="50%" r="50%">
          <stop offset="62%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.5" />
        </radialGradient>
        <linearGradient id={id("rehaut")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="40%" stopColor="#000000" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="idxbody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor={palette.caseMetal} />
          <stop offset="100%" stopColor="#8e97a8" />
        </linearGradient>

        {/* ---------- hands ---------- */}
        <linearGradient id={id("handLight")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#e3e9f3" />
          <stop offset="52%" stopColor="#9aa3b4" />
          <stop offset="100%" stopColor="#5f6779" />
        </linearGradient>
        <linearGradient id={id("handDark")} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8d1de" />
          <stop offset="55%" stopColor="#8b95a7" />
          <stop offset="100%" stopColor="#474f60" />
        </linearGradient>

        {/* ---------- movement ---------- */}
        <radialGradient id="plate" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#3d4353" />
          <stop offset="60%" stopColor="#22262f" />
          <stop offset="100%" stopColor="#101319" />
        </radialGradient>
        <linearGradient id="bridge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b9bfcd" />
          <stop offset="38%" stopColor="#7d8493" />
          <stop offset="70%" stopColor="#4a5060" />
          <stop offset="100%" stopColor="#2b303c" />
        </linearGradient>
        <linearGradient id="gear" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#efeaff" />
          <stop offset="52%" stopColor="#a99cd6" />
          <stop offset="100%" stopColor="#5b5478" />
        </linearGradient>

        {/* ---------- crystal ---------- */}
        <linearGradient id={id("glare")} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="46%" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("halo")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.34" />
          <stop offset="58%" stopColor={palette.accent} stopOpacity="0.08" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>

        <filter id="indexShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0.8" dy="1.6" stdDeviation="1.1" floodColor="#000000" floodOpacity="0.55" />
        </filter>
        <filter id={id("softShadow")} x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={id("blurTiny")} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* ambient halo */}
      <ellipse cx={CX} cy={CY} rx={showBracelet ? 150 : 128} ry={showBracelet ? 150 : 128} fill={`url(#${id("halo")})`} filter={`url(#${id("softShadow")})`} />

      {/* ---------------- bracelet / strap ---------------- */}
      {showBracelet && (
        <g mask={`url(#${id("bandMask")})`}>
          {/* cast shadow behind the band */}
          <path
            d="M120 168c-7-60-16-108-11-172h102c5 64-4 112-11 172Z"
            fill="#000000"
            opacity={0.45}
            filter={`url(#${id("blurTiny")})`}
          />
          <path
            d="M120 312c-7 60-16 108-11 172h102c5-64-4-112-11-172Z"
            fill="#000000"
            opacity={0.45}
            filter={`url(#${id("blurTiny")})`}
          />

          {/* band body — slight taper toward the clasp end */}
          <path
            d="M121 170c-4-58-11-104-7-158h92c4 54-3 100-7 158Z"
            fill={`url(#${id(bracelet === "leather" || bracelet === "rubber" ? "strap" : "bracelet")})`}
          />
          <path
            d="M121 310c-4 58-11 104-7 158h92c4-54-3-100-7-158Z"
            fill={`url(#${id(bracelet === "leather" || bracelet === "rubber" ? "strap" : "bracelet")})`}
          />

          {bracelet === "steel" && (
            <g>
              {/* three-piece links: centre + two flanks */}
              {Array.from({ length: 20 }).map((_, i) => {
                const top = 10 + i * 11.4;
                const bottom = 470 - i * 11.4;
                return (
                  <g key={i}>
                    {/* top band links */}
                    <rect x={149} y={top} width={22} height={8.6} rx={1.4} fill={`url(#${id("braceletCenter")})`} opacity={0.85} />
                    <rect x={124} y={top} width={22} height={8.6} rx={1.4} fill="#8f99aa" opacity={0.5} />
                    <rect x={174} y={top} width={22} height={8.6} rx={1.4} fill="#6d7686" opacity={0.45} />
                    <line x1={121} y1={top + 9.6} x2={199} y2={top + 9.6} stroke="#232935" strokeOpacity={0.6} strokeWidth={1.05} />
                    <line x1={121} y1={top + 10.9} x2={199} y2={top + 10.9} stroke="#ffffff" strokeOpacity={0.2} strokeWidth={0.6} />
                    {/* bottom band links */}
                    <rect x={149} y={bottom} width={22} height={8.6} rx={1.4} fill={`url(#${id("braceletCenter")})`} opacity={0.85} />
                    <rect x={124} y={bottom} width={22} height={8.6} rx={1.4} fill="#8f99aa" opacity={0.5} />
                    <rect x={174} y={bottom} width={22} height={8.6} rx={1.4} fill="#6d7686" opacity={0.45} />
                    <line x1={121} y1={bottom + 9.6} x2={199} y2={bottom + 9.6} stroke="#232935" strokeOpacity={0.6} strokeWidth={1.05} />
                    <line x1={121} y1={bottom + 10.9} x2={199} y2={bottom + 10.9} stroke="#ffffff" strokeOpacity={0.2} strokeWidth={0.6} />
                  </g>
                );
              })}
              {/* soft specular streaks down the band */}
              <rect x={131} y={8} width={5} height={464} fill="#ffffff" opacity={0.13} />
              <rect x={158} y={8} width={3} height={464} fill="#ffffff" opacity={0.1} />
              <rect x={186} y={8} width={4} height={464} fill="#000000" opacity={0.12} />
              {/* band edges */}
              <path d="M121 170c-4-58-11-104-7-158" fill="none" stroke="#0f131a" strokeOpacity={0.45} strokeWidth={1.1} />
              <path d="M206 170c4-58 11-104 7-158" fill="none" stroke="#ffffff" strokeOpacity={0.22} strokeWidth={1} />
            </g>
          )}

          {bracelet === "leather" && (
            <g>
              <path d="M132 12v456" stroke="#ffffff" strokeOpacity={0.14} strokeWidth={0.9} strokeDasharray="4 5" />
              <path d="M188 12v456" stroke="#ffffff" strokeOpacity={0.14} strokeWidth={0.9} strokeDasharray="4 5" />
              <path d="M132 12c0 40 26 60 26 96" fill="none" stroke="#ffffff" strokeOpacity={0.08} strokeWidth={1} />
            </g>
          )}

          {bracelet === "rubber" && (
            <g>
              {Array.from({ length: 18 }).map((_, i) => (
                <g key={i}>
                  <rect x={128} y={20 + i * 24} width={64} height={4} rx={2} fill="#ffffff" fillOpacity={0.09} />
                  <rect x={128} y={21.4 + i * 24} width={64} height={1.4} rx={0.7} fill="#000000" fillOpacity={0.3} />
                </g>
              ))}
            </g>
          )}

          {bracelet === "mesh" && (
            <g opacity={0.75}>
              {Array.from({ length: 120 }).map((_, i) => (
                <line key={i} x1={116} y1={4 + i * 4} x2={204} y2={4 + i * 4} stroke="#000000" strokeOpacity={0.22} strokeWidth={0.6} />
              ))}
            </g>
          )}
        </g>
      )}

      {/* ---------------- lugs ---------------- */}
      {showBracelet && (
        <g>
          <path d="M110 136c18-12 82-12 100 0l-8 34c-24-10-60-10-84 0Z" fill={`url(#${id("case")})`} />
          <path d="M110 344c18 12 82 12 100 0l-8-34c-24 10-60 10-84 0Z" fill={`url(#${id("case")})`} />
          <path d="M110 136c18-12 82-12 100 0" fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={1} />
          <path d="M110 344c18 12 82 12 100 0" fill="none" stroke="#000000" strokeOpacity={0.35} strokeWidth={1.2} />
          <path d="M118 168c22-8 62-8 84 0" fill="none" stroke="#000000" strokeOpacity={0.25} strokeWidth={1.2} />
          <path d="M118 312c22 8 62 8 84 0" fill="none" stroke="#ffffff" strokeOpacity={0.22} strokeWidth={1} />
        </g>
      )}

      {/* ---------------- case ---------------- */}
      <g>
        {/* contact shadow under the case */}
        <ellipse cx={CX} cy={CY + 116} rx={94} ry={17} fill="#000000" opacity={0.5} filter={`url(#${id("softShadow")})`} />

        {/* outer case ring */}
        <circle cx={CX} cy={CY} r={112} fill={`url(#${id("case")})`} />
        <circle cx={CX} cy={CY} r={112} fill="none" stroke={`url(#${id("caseEdge")})`} strokeWidth={3.4} />

        {/* machined seam between case and bezel */}
        <circle cx={CX} cy={CY} r={104} fill="none" stroke="#12161d" strokeOpacity={0.6} strokeWidth={1.8} />
        <circle cx={CX} cy={CY} r={102.6} fill="none" stroke="#ffffff" strokeOpacity={0.22} strokeWidth={0.7} />

        {/* domed polished bezel */}
        <circle cx={CX} cy={CY} r={102} fill={`url(#${id("bezel")})`} />
        <circle cx={CX} cy={CY} r={96.5} fill={`url(#${id("bezelInner")})`} />

        {/* hard speculars that make the bezel read as polished metal */}
        <path
          d="M68 196a102 102 0 0 1 74-88"
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.92}
          strokeWidth={2.6}
          strokeLinecap="round"
          filter={`url(#${id("blurTiny")})`}
        />
        <path
          d="M246 292a102 102 0 0 1-64 78"
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.4}
          strokeWidth={1.7}
          strokeLinecap="round"
          filter={`url(#${id("blurTiny")})`}
        />
        <path
          d="M60 250a102 102 0 0 0 22 62"
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.18}
          strokeWidth={1.4}
          strokeLinecap="round"
        />

        {/* crown + pusher */}
        <g>
          <rect x={270} y={222} width={17} height={34} rx={6} fill={`url(#${id("case")})`} />
          <rect x={270} y={222} width={17} height={34} rx={6} fill="none" stroke="#141922" strokeOpacity={0.55} strokeWidth={0.9} />
          <rect x={274} y={226} width={9} height={26} rx={4} fill="#535c6c" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1={274} y1={228 + i * 3.2} x2={283} y2={228 + i * 3.2} stroke="#0d1117" strokeOpacity={0.6} strokeWidth={0.85} />
          ))}
          <rect x={268} y={188} width={11} height={16} rx={5} fill={`url(#${id("case")})`} opacity={0.95} />
          <rect x={268} y={188} width={11} height={16} rx={5} fill="none" stroke="#141922" strokeOpacity={0.45} strokeWidth={0.7} />
        </g>
      </g>

      {/* ---------------- dial ---------------- */}
      <g>
        <circle cx={CX} cy={CY} r={92} fill={`url(#${id("dial")})`} />

        {dialStyle === "sunburst" && <Sunburst />}
        {dialStyle === "guilloche" && <Guilloche palette={palette} />}
        {dialStyle === "skeleton" && <Movement palette={palette} />}

        {/* dial vignette for depth */}
        <circle cx={CX} cy={CY} r={92} fill={`url(#${id("dialVignette")})`} opacity={0.85} />

        {/* rehaut */}
        <circle cx={CX} cy={CY} r={92} fill="none" stroke={`url(#${id("rehaut")})`} strokeWidth={3.4} />
        <MinuteTrack palette={palette} />
        {dialStyle !== "skeleton" && <AppliedIndices palette={palette} />}

        {/* brand block */}
        <g>
          <text
            x={CX}
            y={CY - 46}
            textAnchor="middle"
            fill={palette.ink}
            fontSize={10.4}
            letterSpacing={4.6}
            fontFamily="var(--font-latin), Georgia, serif"
          >
            NAYERI
          </text>
          <text
            x={CX}
            y={CY - 34.5}
            textAnchor="middle"
            fill={palette.accent}
            fontSize={4.1}
            letterSpacing={2.2}
            fontFamily="var(--font-latin), Georgia, serif"
            opacity={0.95}
          >
            AUTOMATIC
          </text>
          <line x1={CX - 15} y1={CY - 29} x2={CX + 15} y2={CY - 29} stroke={palette.ink} strokeOpacity={0.25} strokeWidth={0.5} />
          <text
            x={CX}
            y={CY + 56}
            textAnchor="middle"
            fill={palette.ink}
            fontSize={4}
            letterSpacing={2}
            fontFamily="var(--font-latin), Georgia, serif"
            opacity={0.55}
          >
            TEHRAN · 200m
          </text>
        </g>

        {/* date window */}
        {dialStyle !== "skeleton" && (
          <g>
            <rect x={CX + 34} y={CY - 10} width={21} height={17} rx={3} fill="#eef1f6" />
            <rect x={CX + 34} y={CY - 10} width={21} height={17} rx={3} fill="none" stroke="#8d97a8" strokeWidth={0.8} />
            <rect x={CX + 35} y={CY - 9} width={19} height={15} rx={2.2} fill="none" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={0.5} />
            <text
              x={CX + 44.5}
              y={CY + 2}
              textAnchor="middle"
              fontSize={9}
              fill="#12161f"
              fontFamily="var(--font-sans)"
              fontWeight={600}
            >
              {today ?? 12}
            </text>
          </g>
        )}

        {/* ---------------- hands ---------------- */}
        {/* hour */}
        <g ref={hourRef} style={staticHand(pose.h * 30 + pose.m * 0.5)}>
          <g filter="url(#indexShadow)">
            <path
              d={`M${CX} ${CY - 54} l5.6 42 -2.4 18 -3.2 5 -3.2 -5 -2.4 -18Z`}
              fill={`url(#${id("handLight")})`}
            />
            <path
              d={`M${CX} ${CY - 54} l0 65 -3.2 5 -3.2 -5 -2.4 -18Z`}
              fill={`url(#${id("handDark")})`}
              opacity={0.85}
            />
            <rect x={CX - 1.5} y={CY - 44} width={3} height={26} rx={1.5} fill={palette.accent} fillOpacity={0.9} />
          </g>
        </g>

        {/* minute */}
        <g ref={minuteRef} style={staticHand(pose.m * 6 + pose.s * 0.1)}>
          <g filter="url(#indexShadow)">
            <path
              d={`M${CX} ${CY - 80} l4.2 66 -1.8 22 -2.4 4 -2.4 -4 -1.8 -22Z`}
              fill={`url(#${id("handLight")})`}
            />
            <path
              d={`M${CX} ${CY - 80} l0 92 -2.4 4 -2.4 -4 -1.8 -22Z`}
              fill={`url(#${id("handDark")})`}
              opacity={0.85}
            />
            <rect x={CX - 1.1} y={CY - 72} width={2.2} height={46} rx={1.1} fill={palette.accent} fillOpacity={0.95} />
          </g>
        </g>

        {/* second */}
        <g ref={secondRef} style={staticHand(pose.s * 6)}>
          <line x1={CX} y1={CY + 26} x2={CX} y2={CY - 84} stroke={palette.accent} strokeWidth={1.15} strokeLinecap="round" />
          <circle cx={CX} cy={CY - 72} r={3.4} fill={palette.accent} />
          <circle cx={CX} cy={CY - 72} r={1.6} fill="#0b0d12" opacity={0.35} />
          <circle cx={CX} cy={CY + 22} r={4.6} fill={palette.accent} />
        </g>

        {/* centre cap */}
        <circle cx={CX} cy={CY} r={6.2} fill={`url(#${id("handLight")})`} />
        <circle cx={CX} cy={CY} r={3.2} fill="#2a3040" />
        <circle cx={CX} cy={CY} r={1.4} fill={palette.accent} />
      </g>

      {/* ---------------- crystal ---------------- */}
      <g>
        <path
          d={`M74 214a92 92 0 0 1 122-52c-34-6-84 6-112 52-10 16-16 14-10 0Z`}
          fill={`url(#${id("glare")})`}
        />
        <ellipse
          cx={CX - 34}
          cy={CY - 44}
          rx={42}
          ry={22}
          fill="#ffffff"
          opacity={0.07}
          transform={`rotate(-22 ${CX - 34} ${CY - 44})`}
        />
        <path
          d={`M${CX - 74} ${CY + 26}a92 92 0 0 0 148 4`}
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.12}
          strokeWidth={1.4}
        />
        <circle cx={CX} cy={CY} r={92} fill="none" stroke="#ffffff" strokeOpacity={0.18} strokeWidth={1.1} />
      </g>
    </svg>
  );
}
