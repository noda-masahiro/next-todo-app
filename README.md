# Next-Todo App

Next.js + TypeScript でフルスタック開発の学習用に構築した Todo アプリ + Records 管理アプリ。

段階的なリファクタリングを通じて、モダンな React / Next.js の設計パターンを体系的に学んだ成果物。

## 📚 学習ロードマップ

| Phase | テーマ | 主な学び |
| --- | --- | --- |
| **Phase 1** | React 基礎 (Vite) | JSX / useState / useEffect / 派生 state / Immutable update |
| **Phase 2** | Next.js App Router | `use client`、動的ルート、Route Group、`loading.tsx` / `error.tsx` |
| **Phase 3** | Chakra UI v3 | Style Props、Compound Component、レスポンシブ、テーマトークン |
| **Phase 4** | TanStack Query + Zustand | `useQuery` / `useMutation` / `invalidateQueries`、サーバー vs UI 状態 |
| **Phase 5** | Page Hook パターン | Container / Presentational、`useHomePage` にロジック集約 |
| **Phase 6** | 実践 (CRUD 画面) | 詳細ページ、編集モーダル、楽観的更新、Toaster 通知 |

## 🛠 技術スタック

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **UI**: Chakra UI v3
- **Server State**: TanStack Query (React Query) v5
- **Client State**: Zustand
- **HTTP Client**: Axios
- **Form**: 制御コンポーネント (React 標準)

### Backend (Mock)
- **API**: json-server (REST モック)

### Dev Tools
- **Package Manager**: npm
- **Linter**: ESLint

## ✨ 機能

### Todos アプリ
- Todo の追加 / 編集 / 削除 / 完了トグル
- ステータスフィルタ (すべて / 未完了 / 完了)
- LocalStorage による永続化 (Phase 1〜3)

### Records アプリ
- Record の一覧 / 詳細表示
- ステータスフィルタ (未着手 / 進行中 / 完了 / アーカイブ)
- **モーダル形式の編集画面**
- **楽観的更新** (API 完了を待たずに UI 即反映)
- **Toaster 通知** (成功 / エラー)
- **スケルトン Loading UI**
- ネストしたルート `/records/[id]` による詳細表示
- キャッシュ管理 (TanStack Query)

## 🏗 アーキテクチャの特徴

### Page Hook パターン

各ページのロジックを **カスタムフック** (`useXxxPage.ts`) に完全に切り出し、`page.tsx` は表示のみに専念する Container/Presentational 分離を徹底。

```
app/(authenticated)/records/
├── page.tsx                    # 表示層 (JSX のみ)
├── useRecordsPage.ts           # ロジック層 (Query / Mutation / 派生値 / ハンドラ)
├── loading.tsx                 # Skeleton UI
└── [id]/
    ├── page.tsx
    └── useRecordDetailPage.ts  # 詳細用 Page Hook
```

### ドメイン別型定義

```
app/_lib/
├── api/
│   ├── client.ts               # Axios インスタンス
│   ├── todos.ts                # Todo ドメイン API
│   └── records.ts              # Record ドメイン API
└── types/
    ├── todo.ts                 # Todo ドメイン型
    └── record.ts               # Record ドメイン型
```

### 楽観的更新 (Optimistic Update)

`onMutate` でキャッシュを先行更新し、`onError` でロールバック、`onSettled` で最終同期する完全実装。

```typescript
useMutation({
  mutationFn: (patch) => recordsApi.update(id, patch),
  onMutate: async (patch) => { /* キャッシュ先行更新 + スナップショット */ },
  onError: (err, patch, context) => { /* ロールバック + エラートースト */ },
  onSuccess: () => { /* 成功トースト */ },
  onSettled: () => { /* invalidateQueries でサーバー再同期 */ },
});
```

## 🚀 セットアップ

### 1. 依存関係のインストール
