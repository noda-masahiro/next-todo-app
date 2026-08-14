import { Button, Checkbox, HStack, Text } from '@chakra-ui/react';
import type { Todo } from '@/app/_lib/types/todo';
import Link from 'next/link';

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <HStack
      as="li"
      justify="space-between"
      py={2}
      borderBottomWidth="1px"
      borderColor="gray.200"
    >
      <Checkbox.Root
        checked={todo.done}
        onCheckedChange={() => onToggle(todo.id)}
      >
        <Checkbox.HiddenInput />
        <Checkbox.Control />
        <Checkbox.Label>
          <Link href={`/todos/${todo.id}`}>
            <Text
              as="span"
              color={todo.done ? 'gray.400' : 'inherit'}
              textDecoration={todo.done ? 'line-through' : 'none'}
            >
              {todo.title}
            </Text>
          </Link>
        </Checkbox.Label>
      </Checkbox.Root>
      <Button
        size="xs"
        variant="outline"
        colorPalette="red"
        onClick={() => onDelete(todo.id)}
      >
        削除
      </Button>
    </HStack>
  );
}
