import { useCallback, useEffect, useState, type DependencyList } from "react";

type State<T> = { data: T | null; error: string | null; loading: boolean };

/**
 * Runs an async loader and tracks its state. Stale responses are ignored when
 * the inputs change or the component unmounts.
 */
export function useAsync<T>(loader: () => Promise<T>, deps: DependencyList) {
  const [state, setState] = useState<State<T>>({ data: null, error: null, loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    loader()
      .then((data) => active && setState({ data, error: null, loading: false }))
      .catch((error: unknown) => {
        if (!active) return;
        const message = error instanceof Error ? error.message : "خطای نامشخص";
        setState({ data: null, error: message, loading: false });
      });
    return () => {
      active = false;
    };
    // The caller controls dependencies explicitly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return { ...state, reload };
}
