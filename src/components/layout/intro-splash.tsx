/**
 * ✨ First-visit intro (server component, pure CSS animation).
 *
 * - Rendered in the HTML, so the intro paints immediately (no blank flash).
 * - Hidden by default; an inline script enables it once per browser session.
 * - Respects `prefers-reduced-motion` (see globals.css).
 */

// 🧭 Runs before first paint: arms the intro only on the first visit of a session.
const armIntro = `try{if(!sessionStorage.getItem("nayeri-intro")){sessionStorage.setItem("nayeri-intro","1");document.documentElement.dataset.intro="play";}}catch(e){}`;

const LETTERS = "NAYERI".split("");

export function IntroSplash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: armIntro }} />
      <div className="intro" aria-hidden="true">
        <div className="intro__glow" />
        <div className="intro__stack">
          <svg className="intro__mark" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="intro-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" style={{ stopColor: "var(--iris)" }} />
                <stop offset="1" style={{ stopColor: "var(--aqua)" }} />
              </linearGradient>
            </defs>
            {/* 🔵 Ring draws itself, then the hands sweep */}
            <circle className="intro__ring" cx="50" cy="50" r="44" pathLength={100} />
            <line className="intro__hand intro__hand--hour" x1="50" y1="50" x2="50" y2="28" />
            <line className="intro__hand intro__hand--minute" x1="50" y1="50" x2="66" y2="58" />
            <circle className="intro__pin" cx="50" cy="50" r="3" />
          </svg>
          <p className="intro__word" dir="ltr">
            {LETTERS.map((letter, index) => (
              <span key={`${letter}-${index}`} style={{ animationDelay: `${0.35 + index * 0.07}s` }}>
                {letter}
              </span>
            ))}
          </p>
          <p className="intro__tag">زمان، ساخته‌ی دست</p>
          <div className="intro__bar">
            <span />
          </div>
        </div>
      </div>
    </>
  );
}
