import { Router } from "express";
import {
    getTaskById,
    getTasks,
    postTask,
    putTask,
    removeTask
} from "../controllers/task/taskController.js"

export const taskRoutes = Router();

taskRoutes.get("/tasks", getTasks);
taskRoutes.post("/tasks", postTask);
taskRoutes.get("/tasks/:id", getTaskById);
taskRoutes.put("/tasks/:id", putTask);
taskRoutes.delete("/tasks/:id", removeTask);