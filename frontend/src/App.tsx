import { useCallback, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { TaskList } from "@/components/tasks/TaskList";
import {
  TaskFormDialog,
  type DialogMode,
} from "@/components/tasks/TaskFormDialog";
import { TaskStats } from "@/components/tasks/TaskStats";
import { FiltersBar } from "@/components/filters/FiltersBar";
import { TaskDetailPage } from "@/pages/TaskDetailPage";

interface DialogState {
  open: boolean;
  mode: DialogMode;
  editingId: string | null;
}

const CLOSED_DIALOG: DialogState = {
  open: false,
  mode: "create",
  editingId: null,
};

function HomePage() {
  const [dialog, setDialog] = useState<DialogState>(CLOSED_DIALOG);

  const openCreate = useCallback(() => {
    setDialog({ open: true, mode: "create", editingId: null });
  }, []);

  const openEdit = useCallback((id: string) => {
    setDialog({ open: true, mode: "edit", editingId: id });
  }, []);

  const closeDialog = useCallback(() => {
    setDialog((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-3xl space-y-5 px-4 py-8 sm:py-10">
        <header className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
              Redux Todo
            </h1>
            <p className="text-sm text-muted-foreground">
              RTK Query + MongoDB backend
            </p>
          </div>
          <Button size="sm" onClick={openCreate} className="bg-primary text-primary-foreground hover:bg-primary/90">
            <PlusIcon className="size-4" />
            New Task
          </Button>
        </header>

        <TaskStats />
        <FiltersBar />
        <TaskList onEdit={openEdit} />
      </main>

      <TaskFormDialog
        open={dialog.open}
        mode={dialog.mode}
        editingId={dialog.editingId}
        onClose={closeDialog}
      />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/tasks/:id" element={<TaskDetailPage />} />
    </Routes>
  );
}

export default App;
