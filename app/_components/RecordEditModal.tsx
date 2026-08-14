'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  Button,
  Dialog,
  Field,
  Input,
  NativeSelect,
  Portal,
  Stack,
  Textarea,
} from '@chakra-ui/react';
import type { RecordItem, RecordStatus } from '@/app/_lib/types/record';

type Props = {
  record: RecordItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (patch: Partial<RecordItem>) => void;
  isSubmitting?: boolean;
};

const STATUS_OPTION: { value: RecordStatus; label: string }[] = [
  { value: 'pending', label: '未着手' },
  { value: 'in_progress', label: '進行中' },
  { value: 'done', label: '完了' },
  { value: 'archived', label: 'アーカイブ' },
];

export function RecordEditModal({
  record,
  open,
  onOpenChange,
  onSubmit,
  isSubmitting,
}: Props) {
  const [title, setTitle] = useState(record.title);
  const [description, setDescription] = useState(record.description);
  const [status, setStatus] = useState<RecordStatus>(record.status);

  //record　が変わったらフォーム値をリセット
  useEffect(() => {
    setTitle(record.title);
    setDescription(record.description);
    setStatus(record.status);
  }, [record]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ title, description, status });
    onOpenChange(false);
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(e) => onOpenChange(e.open)}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <form onSubmit={handleSubmit}>
              <Dialog.Header>
                <Dialog.Title>レコード編集</Dialog.Title>
              </Dialog.Header>

              <Dialog.Body>
                <Stack gap={4}>
                  <Field.Root>
                    <Field.Label>タイトル</Field.Label>
                    <Input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </Field.Root>

                  <Field.Root>
                    <Field.Label>説明</Field.Label>
                    <Textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                  </Field.Root>

                  <Field.Root>
                    <Field.Label>ステータス</Field.Label>
                    <NativeSelect.Root>
                      <NativeSelect.Field
                        value={status}
                        onChange={(e) =>
                          setStatus(e.target.value as RecordStatus)
                        }
                      >
                        {STATUS_OPTION.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </NativeSelect.Field>
                      <NativeSelect.Indicator />
                    </NativeSelect.Root>
                  </Field.Root>
                </Stack>
              </Dialog.Body>

              <Dialog.Footer>
                <Dialog.CloseTrigger asChild>
                  <Button variant="ghost">キャンセル</Button>
                </Dialog.CloseTrigger>
                <Button
                  type="submit"
                  colorPalette="brand"
                  loading={isSubmitting}
                >
                  保存
                </Button>
              </Dialog.Footer>
            </form>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root >
  );
}
