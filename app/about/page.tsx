export const metadata = {
  title: 'About | My Todos',
};

export default function AboutPage() {
  return (
    <main>
      <h1>このアプリについて</h1>
      <p>Phase 2 学習用に作った Todo アプリです。</p>
      <p>
        このページは <strong>Server Component</strong>(`'use client'` なし) で動いています。
      </p>
      <p>
        <a href="/">トップへ戻る</a>
      </p>
    </main>
  )
}
