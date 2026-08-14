type Props = {
  params: Promise<{ id: string }>
};

export default async function TodoDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <main>
      <h1>Todo 詳細</h1>
      <p>ID: {id}</p>
      <p>
        <a href="/">一覧に戻る</a>
      </p>
    </main>
  )

}
