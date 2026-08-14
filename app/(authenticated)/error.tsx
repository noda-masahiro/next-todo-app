'use client';

type Props = {
  error: Error;
  reset: () => void;
};

export default function ErrorBoundary({ error, reset }: Props) {
  return (
    <main>
      <h1>エラーが発生しました</h1>
      <p style={{ color: '#d33' }}>{error.message}</p>
      <button className="btn" onClick={reset}>
        再試行
      </button>
    </main>
  );
} 
