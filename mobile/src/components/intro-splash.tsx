// ✨ In-app intro: continues the native splash with the animated brand mark.
import { useEffect, useState } from "react";
import { SplashScreen } from "@capacitor/splash-screen";

const LETTERS = "NAYERI".split("");

type Props = { onDone: () => void };

export function IntroSplash({ onDone }: Props) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // 🎯 React is mounted, so hand over from the native splash.
    void SplashScreen.hide({ fadeOutDuration: 250 }).catch(() => undefined);

    const leaveTimer = window.setTimeout(() => setLeaving(true), 1900);
    const doneTimer = window.setTimeout(onDone, 2450);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      className={leaving ? "m-intro m-intro--leave" : "m-intro"}
      role="status"
      aria-label="در حال بارگذاری نیر‌ی کلاب"
    >
      <div className="m-intro__glow" aria-hidden="true" />
      <div className="m-intro__stack">
        <svg className="m-intro__mark" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id="m-intro-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style={{ stopColor: "var(--iris)" }} />
              <stop offset="1" style={{ stopColor: "var(--aqua)" }} />
            </linearGradient>
          </defs>
          {/* 🔵 The ring draws itself, then the hands sweep into place */}
          <circle className="m-intro__ring" cx="50" cy="50" r="44" pathLength={100} />
          <line className="m-intro__hand m-intro__hand--hour" x1="50" y1="50" x2="50" y2="28" />
          <line className="m-intro__hand m-intro__hand--minute" x1="50" y1="50" x2="66" y2="58" />
          <circle className="m-intro__pin" cx="50" cy="50" r="3" />
        </svg>
        <p className="m-intro__word" dir="ltr">
          {LETTERS.map((letter, index) => (
            <span key={`${letter}-${index}`} style={{ animationDelay: `${0.35 + index * 0.07}s` }}>
              {letter}
            </span>
          ))}
        </p>
        <p className="m-intro__tag">زمان، ساخته‌ی دست</p>
        <div className="m-intro__bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
