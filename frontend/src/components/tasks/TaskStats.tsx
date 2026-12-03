import { Card } from "@/components/ui/card";
import { useGetTasksQuery } from "@/redux/baseApi";

const countQuery = {
  query: "",
  status: "all" as const,
  priority: "all" as const,
  sort: "newest" as const,
  page: 1,
  limit: 1,
};

export function TaskStats() {
  const { data: allData, isLoading: allLoading } = useGetTasksQuery(countQuery);
  const { data: pendingData, isLoading: pendingLoading } = useGetTasksQuery({
    ...countQuery,
    status: "pending",
  });
  const { data: progressData, isLoading: progressLoading } = useGetTasksQuery({
    ...countQuery,
    status: "in-progress",
  });
  const { data: doneData, isLoading: doneLoading } = useGetTasksQuery({
    ...countQuery,
    status: "done",
  });
  const { data: highData, isLoading: highLoading } = useGetTasksQuery({
    ...countQuery,
    priority: "high",
  });
  const { data: mediumData, isLoading: mediumLoading } = useGetTasksQuery({
    ...countQuery,
    priority: "medium",
  });
  const { data: lowData, isLoading: lowLoading } = useGetTasksQuery({
    ...countQuery,
    priority: "low",
  });

  const items = [
    { key: "total", label: "Total", value: allData?.pagination?.total, loading: allLoading, tone: "text-emerald-300" },
    { key: "pending", label: "Pending", value: pendingData?.pagination?.total, loading: pendingLoading, tone: "text-amber-300" },
    { key: "in-progress", label: "In Progress", value: progressData?.pagination?.total, loading: progressLoading, tone: "text-sky-300" },
    { key: "done", label: "Completed", value: doneData?.pagination?.total, loading: doneLoading, tone: "text-emerald-300" },
    { key: "high", label: "High Priority", value: highData?.pagination?.total, loading: highLoading, tone: "text-rose-300" },
    { key: "medium", label: "Medium Priority", value: mediumData?.pagination?.total, loading: mediumLoading, tone: "text-amber-300" },
    { key: "low", label: "Low Priority", value: lowData?.pagination?.total, loading: lowLoading, tone: "text-lime-300" },
  ];

  return (
    <Card className="stats-overview grid grid-cols-7 gap-1.5 p-2 sm:gap-2 sm:p-2.5">
      {items.map((item) => (
        <div
          key={item.key}
          data-stat={item.key}
          className="stats-tile group relative flex min-h-[70px] min-w-0 flex-col justify-between overflow-hidden rounded-lg px-1.5 py-2 sm:min-h-[82px] sm:rounded-xl sm:px-2.5 sm:py-2.5"
        >
          <div className="flex min-w-0 items-center gap-1">
            <span aria-hidden className="stats-indicator size-1.5 shrink-0 rounded-full" />
            <span className="truncate text-[7px] font-bold uppercase leading-tight tracking-[0.035em] text-muted-foreground sm:text-[9px] sm:tracking-[0.055em]">
              {item.label}
            </span>
          </div>
          <span className={`text-lg font-bold leading-none tracking-tight tabular-nums sm:text-2xl ${item.tone}`}>
            {item.loading && item.value === undefined ? "—" : (item.value ?? 0)}
          </span>
          <span className="stats-tile-shine pointer-events-none absolute inset-x-2 top-0 h-px" />
        </div>
      ))}
    </Card>
  );
}
