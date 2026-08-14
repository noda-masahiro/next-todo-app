import Link from 'next/link';

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav style={{ padding: '12px 24px', background: '#eee', display: 'flex', gap: '16px' }}>
        <span>🔒 認証済みエリア</span>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>
      {children}
    </div>
  )
}
