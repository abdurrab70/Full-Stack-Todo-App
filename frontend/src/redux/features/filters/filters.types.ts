import type { TTaskPriority, TTaskStatus } from '@/redux/features/tasks/tasks.types';

export type TStatusFilter = 'all' | TTaskStatus;
export type TPriorityFilter = 'all' | TTaskPriority;
export type TSortMode = 'newest' | 'oldest' | 'priority';

export interface IFilterStatus {
  query: string;
  status: TStatusFilter;
  priority: TPriorityFilter;
  sort: TSortMode;
  page: number;
}
