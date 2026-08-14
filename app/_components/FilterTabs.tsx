import { Tabs } from '@chakra-ui/react';
import type { Filter } from '@/app/_lib/types/todo';

type Props = {
  current: Filter;
  onChange: (filter: Filter) => void;
}

const TABS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'active', label: '未完了' },
  { key: 'done', label: '完了' },
];

export function FilterTabs({ current, onChange }: Props) {
  return (
    <Tabs.Root
      value={current}
      onValueChange={(e) => onChange(e.value as Filter)}
    >
      <Tabs.List>
        {TABS.map((tab) => (
          <Tabs.Trigger key={tab.key} value={tab.key}>
            {tab.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}
