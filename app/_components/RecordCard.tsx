import { Badge, Box, Heading, HStack, Stack, Text } from '@chakra-ui/react';
import Link from 'next/link';
import type { RecordItem, RecordStatus } from '@/app/_lib/types/record';

type Props = {
  record: RecordItem;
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

export function RecordCard({ record }: Props) {
  return (
    <Link href={`/records/${record.id}`}>
      <Box
        p={4}
        borderWidth="1px"
        borderColor="gray.200"
        borderRadius="md"
        _hover={{ borderColor: 'brand.400', boxShadow: 'sm' }}
        transition="all 0.15s"
      >
        <Stack gap={2}>
          <HStack justify="space-between">
            <Heading as="h3" size="sm">
              {record.title}
            </Heading>
          </HStack>
          <Badge colorPalette={STATUS_PALETTE[record.status]}>
            {STATUS_LABEL[record.status]}
          </Badge>
          <Text fontSize="sm" color="gray.600" lineClamp={2}>
            {new Date(record.createdAt).toLocaleDateString('ja-JP')}
          </Text>
        </Stack>
      </Box>
    </Link >
  );
}
