import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ITask, ITaskInput } from "./features/tasks";
import type { IFilterStatus } from "./features/filters";

// Interface create for pagination
interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
interface ITaskResponse {
  data: ITask[];
  pagination: IPagination;
}
interface ITaskParams extends IFilterStatus {
  limit: number;
}

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ["Tasks"],
  endpoints: (build) => ({
    getTasks: build.query<ITaskResponse, ITaskParams>({
      query: (params) => ({ url: "/tasks", params }),
      providesTags: ["Tasks"],
    }),
    getTaskById: build.query<ITask, string | null>({
      query: (id) => ({ url: `/tasks/${id}` }),
    }),
    createTask: build.mutation<ITask, ITaskInput>({
      query: (body) => ({ url: "/tasks", method: "POST", body }),
      invalidatesTags: ["Tasks"],
    }),
    updateTask: build.mutation<
      ITask,
      { id: string; change: Partial<ITaskInput> }
    >({
      query: ({ id, change }) => ({
        url: `/tasks/${id}`,
        method: "PATCH",
        body: change,
      }),
      invalidatesTags: ["Tasks"],
    }),
    deleteTask: build.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tasks"],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useCreateTaskMutation,
  useGetTaskByIdQuery,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = baseApi;
