import type { NextFunction, Request, Response } from "express";
import {
    createTask,
    deleteTask,
    getAllTasks,
    getTaskById,
    updateTask,
} from "../../repositories/taskRepository.js";
import {
    createTaskSchema,
    updateTaskSchema,
} from "../../schemas/taskSchema.js";

export async function listTasks(
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const tasks = await getAllTasks();
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
}

export async function findTaskById(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const task = await getTaskById(req.params.id);

        if (!task) {
            res.status(404).json({ error: "Tarefa não encontrada." });
            return;
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

export async function storeTask(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    const parsed = createTaskSchema.safeParse(req.body as unknown);

    if (!parsed.success) {
        res.status(400).json(parsed.error.flatten());
        return;
    }

    try {
        const task = await createTask(parsed.data);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
}

export async function editTask(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): Promise<void> {
    const parsed = updateTaskSchema.safeParse(req.body as unknown);

    if (!parsed.success) {
        res.status(400).json(parsed.error.flatten());
        return;
    }

    try {
        const task = await updateTask(req.params.id, parsed.data);

        if (!task) {
            res.status(404).json({ error: "Tarefa não encontrada." });
            return;
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

export async function removeTask(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const deleted = await deleteTask(req.params.id);

        if (!deleted) {
            res.status(404).json({ error: "Tarefa não encontrada." });
            return;
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}