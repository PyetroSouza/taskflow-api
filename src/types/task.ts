export type TaskStatus = "pending" | "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: Date;
}

export type CreateTaskInput = Omit<Task, "id" | "createdAt" | "status"> & {
  status?: TaskStatus;
};

export type UpdateTaskInput = Partial<CreateTaskInput>;