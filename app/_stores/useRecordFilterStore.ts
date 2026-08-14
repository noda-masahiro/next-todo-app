import { create } from 'zustand';
import type { RecordFilter } from '@/app/_lib/types/record';

type RecordFilterStore = {
  filter: RecordFilter;
  setFilter: (filter: RecordFilter) => void;
  reset: () => void;
};

export const useRecordFilterStore = create<RecordFilterStore>((set) => ({
  filter: 'all',
  setFilter: (filter) => set({ filter }),
  reset: () => set({ filter: 'all' }),
}));
