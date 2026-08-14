import { apiClient } from './client';
import type { RecordItem } from '@/app/_lib/types/record';

export const recordsApi = {
  list: () =>
    apiClient.get<RecordItem[]>(`/records`).then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<RecordItem>(`/records/${id}`).then((r) => r.data),

  create: (record: Omit<RecordItem, 'id' | 'createdAt'>) =>
    apiClient.post<RecordItem>('/records', {
      ...record,
      createdAt: new Date().toISOString(),
    }).then((r) => r.data),

  update: (id: string, patch: Partial<RecordItem>) =>
    apiClient.patch<RecordItem>(`/records/${id}`, patch).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/records/${id}`).then((r) => r.data),
};
