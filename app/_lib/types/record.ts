export type RecordStatus = 'pending' | 'in_progress' | 'done' | 'archived';

export type RecordItem = {
  id: string;
  title: string;
  description: string;
  status: RecordStatus;
  createdAt: string;
}

export type RecordFilter = RecordStatus | 'all';
