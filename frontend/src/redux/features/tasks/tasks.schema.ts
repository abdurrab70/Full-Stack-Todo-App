import type { ITaskInput } from "./tasks.types";

export const defaultTaskFormValues: ITaskInput = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
};
