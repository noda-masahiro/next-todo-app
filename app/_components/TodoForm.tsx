import { useState, type FormEvent } from 'react';
import { Button, HStack, Input } from "@chakra-ui/react";

type Props = {
  onAdd: (title: string) => void;
};

export function TodoForm({ onAdd }: Props) {
  const [input, setInput] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setInput('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <HStack gap={2}>
        <Input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="新しい Todo を入力..."
        />
        <Button type="submit" colorPalette="brand">
          追加
        </Button>
      </HStack >
    </form>
  );
}
