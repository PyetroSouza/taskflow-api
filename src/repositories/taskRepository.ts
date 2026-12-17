import crypto from "node:crypto";
import { db } from "../database/connection.js";
import type { CreateTaskDTO, Task, UpdateTaskDTO } from "../types/task.js";

interface TaskRow {
    id: string;
    title: string;
    description: string | null;
    status: Task["status"];
    created_at: Date;
}

function mapRowToTask(row: TaskRow): Task {
    return {
        id: row.id,
        title: row.title,
        description: row.description ?? undefined,
        status: row.status,
        createdAt: row.created_at,
    };
}

export async function getAllTasks(): Promise<Task[]> {
    const rows = await db<TaskRow>("tasks").select("*");
    return rows.map(mapRowToTask);
}

export async function getTaskById(id: string): Promise<Task | undefined> {
    const row = await db<TaskRow>("tasks").where({ id }).first();
    return row ? mapRowToTask(row) : undefined;
}

export async function createTask(data: CreateTaskDTO): Promise<Task> {
    const id = crypto.randomUUID();

    await db("tasks").insert({
        id,
        title: data.title,
        description: data.description ?? null,
        status: data.status ?? "pending",
    });

    const created = await getTaskById(id);
    if (!created) {
        throw new Error("Erro ao recuperar tarefa após criação.");
    }

    return created;
}

export async function updateTask(
    id: string,
    data: UpdateTaskDTO
): Promise<Task | undefined> {
    const affectedRows = await db("tasks").where({ id }).update(data);

    if (affectedRows === 0) {
        return undefined;
    }

    return getTaskById(id);
}

export async function deleteTask(id: string): Promise<boolean> {
    const affectedRows = await db("tasks").where({ id }).del();
    return affectedRows > 0;
}