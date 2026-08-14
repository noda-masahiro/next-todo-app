import { create } from 'zustand';
import type { Filter } from '@/app/_lib/types/todo';

type FilterStore = {
  filter: Filter;
  setFilter: (filter: Filter) => void;
  reset: () => void;
};

export const useFilterStore = create<FilterStore>((set) => ({
  filter: 'all',
  setFilter: (filter) => set({ filter }),
  reset: () => set({ filter: 'all' }),
}));
