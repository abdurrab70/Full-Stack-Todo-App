import { TaskItem } from "./TaskItem";
import { Card } from "@/components/ui/card";
import { useGetTasksQuery } from "@/redux/baseApi";
import { pageChanged, selectFilters } from "@/redux/features/filters";
import type { ITask } from "@/redux/features/tasks";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { ClipboardListIcon, FilterIcon } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";

export interface TaskListProps {
  onEdit: (id: string) => void;
}

const getPageNembers = (current: number, totalPages: number) => {
  const pages: ("*" | number)[] = [1];
  if (current > 3) {
    pages.push("*");
  }
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  if (current < totalPages - 2) {
    pages.push("*");
  }
  pages.push(totalPages);
  return pages;
};

export function TaskList({ onEdit }: TaskListProps) {
  // const status = useAppSelector(selectStatusFilter);
  const dispatch = useAppDispatch();
  const filter = useAppSelector(selectFilters);
  const { data, isLoading, isFetching } = useGetTasksQuery(
    { ...filter, limit: 10 },
    {
      //individual time por por aita fetch korbe
      // pollingInterval: 5000,
      // refetchOnMountOrArgChange: true,
      // refetchOnFocus: true,
    },
  );

  const tasks = data?.data ?? [];
  const pagination = data?.pagination;

  const current = pagination?.page || 1;
  const totalPages = pagination?.totalPages || 1;

  if (isLoading) {
    return (
      <Card className="flex flex-col items-center gap-3 px-6 py-14 text-center text-muted-foreground">
        <p className="text-sm">Loading tasks…</p>
      </Card>
    );
  }

  if (!isLoading && pagination?.total === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 px-6 py-14 text-center text-muted-foreground">
        <div className="mb-1 flex size-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/15"><ClipboardListIcon className="size-7" /></div>
        <p className="font-medium text-foreground">No tasks yet</p>
        <p className="text-sm">Click "New Task" to get started.</p>
      </Card>
    );
  }

  if (!isLoading && tasks.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 px-6 py-14 text-center text-muted-foreground">
        <div className="mb-1 flex size-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/15"><FilterIcon className="size-7" /></div>
        <p className="font-medium text-foreground">No matches</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        className={`flex flex-col gap-3 transition-opacity ${isFetching ? "opacity-60" : ""}`}
      >
        {tasks.map((task: ITask) => (
          <TaskItem key={task?.id} task={task} onEdit={onEdit} />
        ))}
      </div>
      {pagination && totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => {
                  if (pagination.hasPrev) {
                    dispatch(pageChanged(current - 1));
                  }
                }}
              />
            </PaginationItem>

            {getPageNembers(current, totalPages).map((page) =>
              page === "*" ? (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem>
                  <PaginationLink
                    isActive={page === current}
                    onClick={() => dispatch(pageChanged(page))}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <PaginationNext
                onClick={() => {
                  if (pagination.hasNext) {
                    dispatch(pageChanged(current + 1));
                  }
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
