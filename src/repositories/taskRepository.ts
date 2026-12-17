import crypto from "node:crypto";
import type { CreateTaskInput, Task, UpdateTaskInput } from "../types/task.js";

// Armazenamento temporário em memória (substituiremos por MySQL depois)
const tasks: Task[] = [];

export function findAllTasks(): Task[] {
    return tasks;
}

export function findTaskById(id: string): Task | undefined {
    return tasks.find((item) => item.id === id);
}

export function createTask(data: CreateTaskInput): Task {
    const newTask: Task = {
        id: crypto.randomUUID(),
        title: data.title,
        description: data.description,
        status: data.status ?? "pending",
        createdAt: new Date(),
    };

    tasks.push(newTask);
    return newTask;
}

export function updateTask(id: string, data: UpdateTaskInput): Task | undefined {
    const task = findTaskById(id);

    if (!task) {
        return undefined;
    }

    if (data.title !== undefined) task.title = data.title;
    if (data.description !== undefined) task.description = data.description;
    if (data.status !== undefined) task.status = data.status;

    return task;
}

export function deleteTask(id: string): boolean {
    const index = tasks.findIndex((item) => item.id === id);

    if (index === -1) {
        return false;
    }

    tasks.splice(index, 1);
    return true;
}