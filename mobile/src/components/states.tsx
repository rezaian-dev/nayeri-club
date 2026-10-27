type ErrorProps = { message: string; onRetry?: () => void };

export function ErrorCard({ message, onRetry }: ErrorProps) {
  return (
    <div className="glass notice stack" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="button button--ghost" onClick={onRetry}>
          تلاش دوباره
        </button>
      )}
    </div>
  );
}

export function LoadingList({ rows = 3 }: { rows?: number }) {
  return (
    <div className="stack" aria-busy="true" aria-label="در حال بارگذاری">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="skeleton" />
      ))}
    </div>
  );
}
