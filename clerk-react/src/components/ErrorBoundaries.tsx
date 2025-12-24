interface FallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export default function Fallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div>
      {/* <p>Something went wrong</p> */}
      <pre>{error.message}</pre>
      <button type="button" onClick={resetErrorBoundary}>
        Try again!
      </button>
    </div>
  );
}
