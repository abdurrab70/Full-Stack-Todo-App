import { formatDistanceToNow } from "date-fns";
import {
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
  ExternalLinkIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  STATUS_LABEL,
  TASK_STATUS,
  type ITask,
  type TTaskStatus,
} from "@/redux/features/tasks";
import { PriorityBadge } from "./PriorityBadge";
import { cn } from "@/lib/utils";
import { useUpdateTaskMutation, useDeleteTaskMutation } from "@/redux/baseApi";
import { toast } from "sonner";

const STATUS_DOT: Record<TTaskStatus, string> = {
  pending: "bg-slate-400",
  "in-progress": "bg-blue-500",
  done: "bg-emerald-500",
};

export interface IProps {
  task: ITask;
  onEdit: (id: string) => void;
}

export function TaskItem({ task, onEdit }: IProps) {
  const navigate = useNavigate();

  const [updateTask, { isLoading: isUpdatingStatus }] = useUpdateTaskMutation();

  const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation();

  const handleStatusChange = async (value: string) => {
    if (value === task.status) return;

    try {
      await updateTask({
        id: task.id,
        change: { status: value as TTaskStatus },
      }).unwrap();

      toast.success("Task status updated.");
    } catch {
      toast.error("Could not update task status.", {
        description: "Please try again.",
      });
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(task.id).unwrap();

      toast.success("Task deleted successfully.");
    } catch {
      toast.error("Could not delete task.", {
        description: "Please try again.",
      });
    }
  };

  return (
    <Card className="flex flex-row items-start justify-between gap-3 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/35 hover:shadow-md sm:p-5">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className={cn(
              "inline-block h-2 w-2 rounded-full",
              STATUS_DOT[task.status],
            )}
          />

          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            {STATUS_LABEL[task.status]}
          </span>

          <span className="text-xs text-muted-foreground">·</span>

          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(task.updatedAt, { addSuffix: true })}
          </span>
        </div>

        <h3
          className={cn(
            "font-semibold leading-snug tracking-tight text-foreground",
            task.status === "done" && "line-through text-muted-foreground",
          )}
        >
          {task.title}
        </h3>

        {task.description ? (
          <p className="line-clamp-3 whitespace-pre-wrap text-sm text-muted-foreground">
            {task.description}
          </p>
        ) : null}

        <div className="flex items-center gap-2 pt-1">
          <PriorityBadge priority={task.priority} />
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Task actions">
            <MoreHorizontalIcon className="size-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuLabel>Status</DropdownMenuLabel>

          <DropdownMenuRadioGroup
            value={task.status}
            onValueChange={handleStatusChange}
          >
            {TASK_STATUS.map((s) => (
              <DropdownMenuRadioItem
                key={s}
                value={s}
                disabled={isUpdatingStatus}
              >
                {STATUS_LABEL[s]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem onSelect={() => navigate(`/tasks/${task.id}`)}>
            <ExternalLinkIcon className="size-4" />
            View details
          </DropdownMenuItem>

          <DropdownMenuItem onSelect={() => onEdit(task.id)}>
            <PencilIcon className="size-4" />
            Edit
          </DropdownMenuItem>

          <DropdownMenuItem
            variant="destructive"
            onSelect={handleDelete}
            disabled={isDeleting}
          >
            <Trash2Icon className="size-4" />
            {isDeleting ? "Deleting..." : "Delete"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Card>
  );
}
