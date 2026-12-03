import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { PRIORITY_LABEL, type TTaskPriority } from '@/redux/features/tasks';

const STYLES: Record<TTaskPriority, string> = {
  low: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  medium: 'border-amber-200 bg-amber-50 text-amber-700',
  high: 'border-rose-200 bg-rose-50 text-rose-700',
};

export function PriorityBadge({ priority }: { priority: TTaskPriority }) {
  return (
    <Badge variant="outline" className={cn('font-medium', STYLES[priority])}>
      {PRIORITY_LABEL[priority]}
    </Badge>
  );
}
