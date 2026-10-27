// 👤 Account: sign-in / sign-up, dashboard and sign-out.
import { useEffect, useState, type FormEvent } from "react";

import { ErrorCard, LoadingList } from "../components/states";
import { api, ApiError, formatPrice } from "../lib/api";
import { useAsync } from "../lib/use-async";

export function AccountScreen() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    api.hasSession().then(setSignedIn);
  }, [refresh]);

  if (signedIn === null) return <LoadingList rows={1} />;

  if (!signedIn) {
    return (
      <AuthForm
        onDone={() => {
          setSignedIn(true);
          setRefresh((v) => v + 1);
        }}
      />
    );
  }

  return (
    <Dashboard
      onSignedOut={() => {
        setSignedIn(false);
        setRefresh((v) => v + 1);
      }}
    />
  );
}

function AuthForm({ onDone }: { onDone: () => void }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (mode === "signin") await api.signIn(email.trim(), password);
      else await api.signUp(name.trim(), email.trim(), password);
      onDone();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "ورود انجام نشد.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="screen" aria-labelledby="account-title">
      <header className="stack">
        <p className="eyebrow">باشگاه نیر‌ی</p>
        <h1 id="account-title">{mode === "signin" ? "ورود به حساب" : "ساخت حساب کاربری"}</h1>
        <p className="muted">سفارش‌ها، گارانتی‌نامه‌ها و علاقه‌مندی‌های خود را یک‌جا ببینید.</p>
      </header>

      <div className="chips" role="tablist" aria-label="نوع ورود">
        <button type="button" role="tab" className="chip" aria-selected={mode === "signin"} aria-pressed={mode === "signin"} onClick={() => setMode("signin")}>
          ورود
        </button>
        <button type="button" role="tab" className="chip" aria-selected={mode === "signup"} aria-pressed={mode === "signup"} onClick={() => setMode("signup")}>
          عضویت
        </button>
      </div>

      <form className="glass stack" onSubmit={submit}>
        {mode === "signup" && (
          <label className="field">
            <span>نام</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
          </label>
        )}
        <label className="field">
          <span>ایمیل</span>
          <input className="input" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </label>
        <label className="field">
          <span>رمز عبور (حداقل ۸ نویسه)</span>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} minLength={8} required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="button" disabled={busy}>
          {busy ? "لطفاً صبر کنید…" : mode === "signin" ? "ورود" : "ساخت حساب"}
        </button>
      </form>
    </section>
  );
}

function Dashboard({ onSignedOut }: { onSignedOut: () => void }) {
  const me = useAsync(() => api.me(), []);
  const orders = useAsync(() => api.orders(), []);

  // An expired token makes the API answer 401. Drop the session and show sign-in.
  const expired = [me.error, orders.error].some((message) => message?.includes("وارد شوید"));
  useEffect(() => {
    if (expired) void api.signOut().then(onSignedOut);
  }, [expired, onSignedOut]);

  async function signOut() {
    await api.signOut();
    onSignedOut();
  }

  return (
    <section className="screen" aria-labelledby="account-title">
      {me.loading && <LoadingList rows={2} />}
      {me.error && !expired && <ErrorCard message={me.error} onRetry={me.reload} />}

      {me.data && (
        <>
          <header className="glass stack">
            <div className="row" style={{ justifyContent: "flex-start", gap: 14 }}>
              <span className="brand__mark" aria-hidden="true">
                {me.data.profile.initials}
              </span>
              <div>
                <h1 style={{ fontSize: 22 }}>{me.data.profile.name}</h1>
                <p className="muted">{me.data.profile.email}</p>
              </div>
            </div>
            <div className="stack" style={{ gap: 8 }}>
              <div className="row">
                <span className="eyebrow" style={{ margin: 0 }}>عضویت {me.data.profile.tier}</span>
                <span className="muted">{formatPrice(me.data.profile.points)} امتیاز</span>
              </div>
              <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={me.data.profile.tierProgress}>
                <span style={{ width: `${me.data.profile.tierProgress}%` }} />
              </div>
              <p className="muted">
                {formatPrice(me.data.profile.nextTierPoints)} امتیاز تا سطح بعدی
              </p>
            </div>
          </header>
        </>
      )}

      <section className="glass stack" aria-labelledby="orders-title">
        <h2 id="orders-title">سفارش‌ها</h2>
        {orders.loading && <LoadingList rows={1} />}
        {orders.error && !expired && <ErrorCard message={orders.error} onRetry={orders.reload} />}
        {orders.data?.orders.map((order) => (
          <div key={order.id} className="order">
            <div className="row">
              <strong>{order.id}</strong>
              <span className="pill">{order.statusLabel}</span>
            </div>
            <span className="muted">
              {order.date} · {formatPrice(order.total)} تومان
            </span>
          </div>
        ))}
      </section>

      <button type="button" className="button button--ghost" onClick={signOut}>
        خروج از حساب
      </button>
    </section>
  );
}
