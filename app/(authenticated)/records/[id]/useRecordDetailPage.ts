import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import type { RecordItem } from '@/app/_lib/types/record';
import { recordsApi } from '@/app/_lib/api/records';
import { toaster } from '@/app/_lib/toaster';

export const useRecordDetailPage = (id: string) => {
  const queryClient = useQueryClient();

  const { data: record, isLoading, error } = useQuery({
    queryKey: ['records', id],
    queryFn: () => recordsApi.getById(id),
    enabled: !!id,
  });

  const updateMutation = useMutation({
    mutationFn: (patch: Partial<RecordItem>) => recordsApi.update(id, patch),

    onMutate: async (patch) => {
      await queryClient.cancelQueries({ queryKey: ['records', id] });
      await queryClient.cancelQueries({ queryKey: ['records'] });

      const previousRecord = queryClient.getQueryData<RecordItem>([
        'records',
        id
      ]);
      const previousList = queryClient.getQueryData<RecordItem[]>(['records']);

      if (previousRecord) {
        queryClient.setQueryData<RecordItem>(['records', id], {
          ...previousRecord,
          ...patch,
        });
      }

      if (previousList) {
        queryClient.setQueryData<RecordItem[]>(
          ['records'],
          previousList.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        );
      }
      return { previousRecord, previousList };
    },

    onError: (_err, _patch, context) => {
      if (context?.previousRecord) {
        queryClient.setQueryData(['records', id], context.previousRecord);
      }
      if (context?.previousList) {
        queryClient.setQueryData(['records'], context.previousList);
      }

      toaster.create({
        title: '更新に失敗しました',
        description: '通信環境を確認してもう一度お試しください',
        type: 'error',
        duration: 5000,
      })
    },

    onSuccess: () => {
      toaster.create({
        title: '更新しました',
        type: 'success',
        duration: 2500,
      })
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['records', id] });
      queryClient.invalidateQueries({ queryKey: ['records'] });
    },
  });

  const handleUpdate = (patch: Partial<RecordItem>) => {
    updateMutation.mutate(patch);
  };

  return {
    record,
    isLoading,
    error,
    handleUpdate,
    isUpdating: updateMutation.isPending,
  } as const;
};
