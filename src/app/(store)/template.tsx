/**
 * 🎞️ Page transition wrapper.
 *
 * Pure CSS (`.page-enter` in globals.css): the content is visible in the HTML,
 * so there is no blank flash before hydration and no JS needed for the entrance.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
