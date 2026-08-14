'use client';

import { use, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Heading,
  HStack,
  Spinner,
  Stack,
  Text,
} from '@chakra-ui/react';
import Link from 'next/link';
import type { RecordStatus } from '@/app/_lib/types/record';
import { RecordEditModal } from '@/app/_components/RecordEditModal';
import { useRecordDetailPage } from './useRecordDetailPage';

type Props = {
  params: Promise<{ id: string }>;
};

const STATUS_LABEL: Record<RecordStatus, string> = {
  pending: '未着手',
  in_progress: '進行中',
  done: '完了',
  archived: 'アーカイブ',
};

const STATUS_PALETTE: Record<RecordStatus, string> = {
  pending: 'gray',
  in_progress: 'blue',
  done: 'green',
  archived: 'purple',
};

export default function RecordDetailPage({ params }: Props) {
  const { id } = use(params);
  const { record, isLoading, error, handleUpdate, isUpdating } = useRecordDetailPage(id);
  const [editOpen, setEditOpen] = useState(false);

  if (isLoading) {
    return (
      <Box textAlign="center" py={10}>
        <Spinner />
      </Box>
    )
  }

  if (error || !record) {
    return (
      <Box textAlign="center" py={10}>
        <Text color="red.500">レコードが見つかりません</Text>
        <Button asChild mt={4} variant="outline">
          <Link href="/records">一覧に戻る</Link>
        </Button>
      </Box>
    )
  }

  return (
    <Box
      maxW={{ base: '100%', md: '720px' }}
      mx='auto'
      my={{ base: 4, md: 6 }}
      p={{ base: 4, md: 6 }}
      bg="white"
      borderRadius={{ base: 'none', md: 'lg' }}
      boxShadow={{ base: 'none', md: 'sm' }}
    >
      <Stack gap={4}>
        <Button asChild variant="ghost" size='sm' alignSelf="flex-start">
          <Link href="/records">一覧に戻る</Link>
        </Button>
        <HStack justify="space-between">
          <Heading as="h1" size="lg">
            {record.title}
          </Heading>
          <HStack gap={2}>
            <Badge colorPalette={STATUS_PALETTE[record.status]}>
              {STATUS_LABEL[record.status]}
            </Badge>
            <Button
              size="sm"
              colorPalette="brand"
              onClick={() => setEditOpen(true)}
            >
              編集
            </Button>
          </HStack>
        </HStack>

        <Text color="gray.700" whiteSpace="pre-wrap">
          {record.description}
        </Text>

        <Text fontSize="xs" color="gray.400">
          作成日: {new Date(record.createdAt).toLocaleString('ja-JP')}
        </Text>

        <RecordEditModal
          record={record}
          open={editOpen}
          onOpenChange={setEditOpen}
          onSubmit={handleUpdate}
          isSubmitting={isUpdating}
        />
      </Stack>
    </Box>
  );
}
