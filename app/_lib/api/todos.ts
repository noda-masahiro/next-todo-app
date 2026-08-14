import { apiClient } from './client';
import type { Todo } from '@/app/_lib/types/todo';

export const todosApi = {
  list: () =>
    apiClient.get<Todo[]>('/todos').then((r) => r.data),

  create: (todo: Omit<Todo, 'id'>) =>
    apiClient.post<Todo>(`/todos`, todo).then((r) => r.data),

  update: (id: string, patch: Partial<Todo>) =>
    apiClient.patch<Todo>(`/todos/${id}`, patch).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/todos/${id}`).then((r) => r.data),
};
