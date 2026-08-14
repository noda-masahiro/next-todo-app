import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import type { RecordItem } from '@/app/_lib/types/record';
import { recordsApi } from '@/app/_lib/api/records';
import { useRecordFilterStore } from '@/app/_stores/useRecordFilterStore';

export const useRecordsPage = () => {
  const queryClient = useQueryClient();
  const filter = useRecordFilterStore((state) => state.filter);
  const setFilter = useRecordFilterStore((state) => state.setFilter);

  const { data: records, isLoading, error } = useQuery({
    queryKey: ['records'],
    queryFn: recordsApi.list
  });

  const createMutation = useMutation({
    mutationFn: (newRecord: Omit<RecordItem, 'id' | 'createdAt'>) =>
      recordsApi.create(newRecord),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<RecordItem> }) =>
      recordsApi.update(id, patch),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => recordsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
    },
  });

  const list = records ?? [];
  const filteredRecords = list.filter((record) => {
    if (filter === 'all') return true;
    return record.status === filter;
  });
  const totalCount = list.length;
  const filteredCount = filteredRecords.length;

  const handleCreate = (record: Omit<RecordItem, 'id' | 'createdAt'>) => {
    createMutation.mutate(record);
  };

  const handleUpdate = (id: string, patch: Partial<RecordItem>) => {
    updateMutation.mutate({ id, patch });
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  return {
    filter,
    setFilter,
    filteredRecords,
    totalCount,
    filteredCount,
    isLoading,
    error,
    handleCreate,
    handleUpdate,
    handleDelete,
  } as const;
};
