import { useNavigate, useParams } from "react-router-dom";
import { formatDistanceToNow, format } from "date-fns";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PriorityBadge } from "@/components/tasks/PriorityBadge";
import { STATUS_LABEL, type ITask } from "@/redux/features/tasks";
import { useGetTaskByIdQuery } from "@/redux/baseApi";

export function TaskDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {data: task, isLoading, isError} = useGetTaskByIdQuery(id || null);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (isError || !task) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Task not found.</p>
        <Button variant="outline" onClick={() => navigate("/")}>
          <ArrowLeftIcon className="size-4" /> Back to tasks
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-3xl space-y-5 px-4 py-8 sm:py-10">
        <header className="flex items-center gap-3 text-muted-foreground">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
            <ArrowLeftIcon className="size-4" /> Back
          </Button>
        </header>

        <Card className="space-y-5 p-6 sm:p-8">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{task.title}</h1>
            {task.description && (
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {task.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Status
              </span>
              <span>{STATUS_LABEL[(task as ITask).status]}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Priority
              </span>
              <PriorityBadge priority={task.priority} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Created
              </span>
              <span title={format(task.createdAt, "PPpp")}>
                {formatDistanceToNow(task.createdAt, { addSuffix: true })}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Updated
              </span>
              <span title={format(task.updatedAt, "PPpp")}>
                {formatDistanceToNow(task.updatedAt, { addSuffix: true })}
              </span>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
