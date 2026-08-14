'use client';

import {
  Box,
  Heading,
  Spinner,
  Stack,
  Tabs,
  Text,
} from '@chakra-ui/react';
import type { RecordFilter } from '@/app/_lib/types/record';
import { RecordCard } from '@/app/_components/RecordCard';
import { useRecordsPage } from './useRecordsPage';
import Loading from './loading';

const FILTER_TABS: { key: RecordFilter; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'pending', label: '未着手' },
  { key: 'in_progress', label: '進行中' },
  { key: 'done', label: '完了' },
  { key: 'archived', label: 'アーカイブ' },
];

export default function RecordsPage() {
  const {
    filter,
    setFilter,
    filteredRecords,
    totalCount,
    filteredCount,
    isLoading,
    error,
  } = useRecordsPage();

  if (isLoading) {
    return (
      <Box textAlign="center" py={10}>
        <Spinner />
      </Box>
    );
  }

  if (error) {
    return (
      <Box textAlign="center" py={10}>
        <Text color="red.500">エラー: {error.message}</Text>
      </Box>
    );
  }

  return (
    <Box
      maxW={{ base: '100%', md: '720px' }}
      mx="auto"
      my={{ base: 4, md: 6 }}
      p={{ base: 4, md: 6 }}
      bg="white"
      borderRadius={{ base: 'none', md: 'lg' }}
      boxShadow={{ base: 'none', md: 'sm' }}
    >
      <Stack gap={4}>
        <Heading as="h1" size="lg">
          Records
        </Heading>

        <Tabs.Root
          value={filter}
          onValueChange={(e) => setFilter(e.value as RecordFilter)}
        >
          <Tabs.List>
            {FILTER_TABS.map((tab) => (
              <Tabs.Trigger key={tab.key} value={tab.key}>
                {tab.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        <Text fontSize="sm" color="gray.600">
          全 {totalCount} 件 / 表示 {filteredCount} 件
        </Text>

        {filteredRecords.length === 0 ? (
          <Text textAlign="center" color="gray.500" py={6}>
            該当レコードがありません
          </Text>
        ) : (
          <Stack gap={3}>
            {filteredRecords.map((record) => (
              <RecordCard key={record.id} record={record} />
            ))}
          </Stack>
        )}
      </Stack>
    </Box >
  );
}
