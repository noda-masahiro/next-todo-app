'use client';
import { Box, Heading, Spinner, Stack, Text } from '@chakra-ui/react';
import { useHomePage } from './useHomePage';
import { TodoForm } from '@/app/_components/TodoForm';
import { TodoList } from '@/app/_components/TodoList';
import { FilterTabs } from '@/app/_components/FilterTabs';
import { Footer } from '@/app/_components/Footer';

export default function HomePage() {

  const {
    filter,
    setFilter,
    filteredTodos,
    totalCount,
    doneCount,
    isLoading,
    error,
    handleAdd,
    handleToggle,
    handleDelete,
  } = useHomePage();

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
      maxW={{ base: '100%', md: '480px' }}
      mx="auto"
      my={{ base: 4, md: 6 }}
      p={{ base: 4, md: 6 }}
      bg="white"
      borderRadius={{ base: 'none', md: 'lg' }}
      boxShadow={{ base: 'none', md: 'sm' }}
    >
      <Stack gap={4}>
        <Heading as="h1" size="lg">
          My Todos (Next.js)
        </Heading>
        <FilterTabs current={filter} onChange={setFilter} />
        <TodoForm onAdd={handleAdd} />
        <TodoList
          todos={filteredTodos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
        <Footer total={totalCount} done={doneCount} />
      </Stack>
    </Box>
  );
}
