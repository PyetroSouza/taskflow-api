import type { Request, Response } from "express";
import type { CreateTaskInput, UpdateTaskInput } from "../../types/task.js";
import { createTaskSchema, updateTaskSchema } from "../../schemas/taskSchema.js";
import {
    createTask,
    findAllTasks,
    findTaskById,
    updateTask,
    deleteTask
} from "../../repositories/taskRepository.js";

export function getTasks(_req: Request, res: Response): void {
    const tasks = findAllTasks();
    res.status(200).json(tasks);
}

export function postTask(
    req: Request<unknown, unknown, CreateTaskInput>,
    res: Response
): void {
    const result = createTaskSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json(result.error.flatten());
        return;
    }

    const newTask = createTask(result.data);
    res.status(201).json(newTask);
}

export function getTaskById(
    req: Request<{ id: string }>,
    res: Response
): void {
    const { id } = req.params;
    const task = findTaskById(id);

    if (!task) {
        res.status(404).json({ error: "Tarefa não encontrada." });
        return;
    }

    res.status(200).json(task);
}

export function putTask(
    req: Request<{ id: string }, unknown, UpdateTaskInput>,
    res: Response
): void {
    try {
        const { id } = req.params;
        const result = updateTaskSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json(result.error.flatten());
            return;
        }

        const updatedTask = updateTask(id, result.data);

        if (!updatedTask) {
            res.status(404).json({ error: "Tarefa não encontrada." });
            return;
        }

        res.status(200).json(updatedTask);
    } catch {
        res.status(500).json({ error: "Erro interno ao atualizar tarefa." });
    }
}

export function removeTask(
    req: Request<{ id: string }>,
    res: Response
): void {
    try {
        const { id } = req.params;
        const deleted = deleteTask(id);

        if (!deleted) {
            res.status(404).json({ error: "Tarefa não encontrada." });
            return;
        }

        res.status(204).send();
    } catch {
        res.status(500).json({ error: "Erro interno ao excluir tarefa." });
    }
}