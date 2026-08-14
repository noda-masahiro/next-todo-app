import { Box, HStack, Skeleton, Stack } from '@chakra-ui/react';

export default function Loading() {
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
        {/* タイトル */}
        <Skeleton height="32px" width="120px" />

        {/* タブ */}
        <HStack gap={2}>
          <Skeleton height="32px" width="60px" />
          <Skeleton height="32px" width="60px" />
          <Skeleton height="32px" width="60px" />
          <Skeleton height="32px" width="60px" />
          <Skeleton height="32px" width="60px" />
        </HStack>

        {/* 件数表示 */}
        <Skeleton height="16px" width="140px" />

        {/* Card一覧（5枚分） */}
        <Stack gap={3}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Box
              key={i}
              p={4}
              borderWidth="1px"
              borderColor="gray.200"
              borderRadius="md"
            >
              <Stack gap={2}>
                <HStack justifyContent={'space-between'}>
                  <Skeleton height="18px" width="60%" />
                  <Skeleton height="20px" width="60px" />
                </HStack>
                <Skeleton height="14px" width="90%" />
                <Skeleton height="14px" width="70%" />
                <Skeleton height="12px" width="80px" />
              </Stack>
            </Box>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
