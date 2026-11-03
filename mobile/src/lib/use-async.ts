import { useCallback, useEffect, useState, type DependencyList } from "react";

type State<T> = { data: T | null; error: string | null; loading: boolean };

/**
 * Runs an async loader and tracks its state. Stale responses are ignored when
 * the inputs change or the component unmounts.
 */
/** 🔍 Shallow comparison of two dependency lists. */
function sameDeps(a: DependencyList, b: DependencyList) {
  return a.length === b.length && a.every((value, i) => Object.is(value, b[i]));
}

export function useAsync<T>(loader: () => Promise<T>, deps: DependencyList) {
  // 🔑 Each request has its own id; results are tied to it, so loading is derived, not set in the effect.
  const [request, setRequest] = useState(() => ({ id: {} as object, deps: [...deps] }));
  const [result, setResult] = useState<{ id: object; data: T | null; error: string | null } | null>(null);

  // 🔄 Start a new request during render when the inputs change (React docs: storing information from previous renders).
  if (!sameDeps(request.deps, deps)) {
    setRequest({ id: {}, deps: [...deps] });
  }

  useEffect(() => {
    let active = true;
    loader()
      .then((data) => active && setResult({ id: request.id, data, error: null }))
      .catch((error: unknown) => {
        if (!active) return;
        const message = error instanceof Error ? error.message : "خطای نامشخص";
        setResult({ id: request.id, data: null, error: message });
      });
    return () => {
      active = false;
    };
    // The caller controls dependencies explicitly through the request id.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request.id]);

  const state: State<T> = {
    // Keep the previous data visible while a reload is in flight.
    data: result?.data ?? null,
    error: result?.id === request.id ? result.error : null,
    loading: result?.id !== request.id,
  };

  const reload = useCallback(() => setRequest((r) => ({ id: {}, deps: r.deps })), []);

  return { ...state, reload };
}
