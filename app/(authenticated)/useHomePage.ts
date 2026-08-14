import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import type { Todo } from '@/app/_lib/types/todo';
import { todosApi } from '@/app/_lib/api/todos';
import { useFilterStore } from '@/app/_stores/useFilterStore';

export const useHomePage = () => {
  const queryClient = useQueryClient();
  const filter = useFilterStore((state) => state.filter);
  const setFilter = useFilterStore((state) => state.setFilter);

  const { data: todos, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: todosApi.list,
  });

  const createMutation = useMutation({
    mutationFn: (newTodo: Omit<Todo, 'id'>) => todosApi.create(newTodo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Todo> }) =>
      todosApi.update(id, patch),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => todosApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const list = todos ?? [];
  const filteredTodos = list.filter((todo) => {
    if (filter === 'active') return !todo.done;
    if (filter === 'done') return todo.done;
    return true;
  });
  const totalCount = list.length;
  const doneCount = list.filter((t) => t.done).length;

  const handleAdd = (title: string) => {
    createMutation.mutate({ title, done: false })
  }

  const handleToggle = (id: string) => {
    const target = list.find((t) => t.id === id);
    if (!target) return;
    updateMutation.mutate({ id, patch: { done: !target.done } });
  }

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  }

  return {
    filter,
    setFilter,
    filteredTodos,
    totalCount,
    doneCount,
    isLoading,
    error,
    handleAdd,
    handleToggle,
    handleDelete,
  } as const;
};
