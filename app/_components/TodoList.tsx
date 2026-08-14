import { Stack, Text } from '@chakra-ui/react';
import type { Todo } from '@/app/_lib/types/todo';
import { TodoItem } from '@/app/_components/TodoItem';

type Props = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoList({ todos, onToggle, onDelete }: Props) {
  if (todos.length === 0) {

    return (
      <Text textAlign="center" color="gray.500" py={6}>
        Todo がありません
      </Text>
    );
  }
  return (
    <Stack as="ul" gap={0} listStyleType="none" p={0} m={0}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </Stack>
  );
}
