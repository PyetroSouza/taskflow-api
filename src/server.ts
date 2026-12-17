import "dotenv/config";
import crypto from "node:crypto";
import express from "express";
import type { Request, Response } from "express";
import type { CreateTaskInput, Task } from "./types/task.js";
import { createTaskSchema } from "./schemas/taskSchema.js"; 

const app = express();

app.use(express.json());

// Armazenamento temporário em memória (substituiremos por MySQL depois)
const tasks: Task[] = [];

app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({
        status: "ok",
        message: "TaskFlow API is running",
    });
});

app.get("/tasks", (_req: Request, res: Response) => {
    res.status(200).json(tasks);
});

app.post("/tasks", (req: Request<unknown, unknown, CreateTaskInput>, res: Response) => {
    const result = createTaskSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json( result.error.flatten() );
        return;
    }

    const {title, description, status} = result.data;

    const newTask: Task = {
        id: crypto.randomUUID(),
        title: title,
        description: description,
        status: status ?? "pending",
        createdAt: new Date(),
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

app.get("/tasks/:id", (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const task = tasks.find((item) => item.id === id);

    if (!task) {
        res.status(404).json({ error: "Tarefa não encontrada." });
        return;
    }
    res.status(200).json(task);
});

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
    console.log(`API running at http://localhost:${port}`);
});