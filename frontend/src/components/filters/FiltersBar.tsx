import { SearchIcon, XIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  clearFilter,
  changePriorityFilter,
  changeQuery,
  changeSortMode,
  changeStatusFilter,
} from '@/redux/features/filters/filters.slice';
import {
  selectIsFiltering,
  selectPriorityFilter,
  selectQuery,
  selectSortMode,
  selectStatusFilter,
} from '@/redux/features/filters/filters.selectors';
import type { TPriorityFilter, TSortMode, TStatusFilter } from '@/redux/features/filters/filters.types';
import {
  PRIORITY_LABEL,
  STATUS_LABEL,
  TASK_PRIORITIES,
  TASK_STATUS,
} from '@/redux/features/tasks';

const SORT_LABEL: Record<TSortMode, string> = {
  newest: 'Newest first',
  oldest: 'Oldest first',
  priority: 'By priority',
};

export function FiltersBar() {
  const dispatch = useAppDispatch();
  const query = useAppSelector(selectQuery);
  const status = useAppSelector(selectStatusFilter);
  const priority = useAppSelector(selectPriorityFilter);
  const sort = useAppSelector(selectSortMode);
  const isFiltering = useAppSelector(selectIsFiltering);

  return (
    <Card className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:p-4">
      <div className="relative flex-1">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => dispatch(changeQuery(e.target.value))}
          placeholder="Search tasks…"
          className="pl-9"
        />
      </div>

      <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
        <Select
          value={status}
          onValueChange={(v) => dispatch(changeStatusFilter(v as TStatusFilter))}
        >
          <SelectTrigger className="h-9 min-w-[7.5rem] bg-slate-950/25">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {TASK_STATUS.map((s) => (
              <SelectItem key={s} value={s}>
                {STATUS_LABEL[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={priority}
          onValueChange={(v) => dispatch(changePriorityFilter(v as TPriorityFilter))}
        >
          <SelectTrigger className="h-9 min-w-[7.5rem] bg-slate-950/25">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            {TASK_PRIORITIES.map((p) => (
              <SelectItem key={p} value={p}>
                {PRIORITY_LABEL[p]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(v) => dispatch(changeSortMode(v as TSortMode))}>
          <SelectTrigger className="h-9 min-w-[7.5rem] bg-slate-950/25">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(SORT_LABEL) as TSortMode[]).map((s) => (
              <SelectItem key={s} value={s}>
                {SORT_LABEL[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="ghost"
        size="sm"
        disabled={!isFiltering && sort === 'newest'}
        onClick={() => dispatch(clearFilter())}
      >
        <XIcon className="size-4" /> Clear
      </Button>
    </Card>
  );
}
