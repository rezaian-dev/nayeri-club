// 🧯 Error boundary: a crash shows a calm recovery card instead of a blank screen.
import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { failed: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // 🪵 Log for diagnostics; nothing sensitive is shown to the user.
    console.error("[app] render failed", error, info.componentStack);
  }

  private retry = () => this.setState({ failed: false });

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <section className="screen" role="alert">
        <div className="glass stack">
          <h2>مشکلی پیش آمد</h2>
          <p className="muted">بخش‌ی از برنامه بارگذاری نشد. دوباره تلاش کنید.</p>
          <button type="button" className="button" onClick={this.retry}>
            تلاش دوباره
          </button>
        </div>
      </section>
    );
  }
}
