import { Router } from "express";
import {
    listTasks,
    findTaskById,
    storeTask,
    editTask,
    removeTask
} from "../controllers/task/taskController.js"

export const taskRoutes = Router();

taskRoutes.get("/tasks", listTasks);
taskRoutes.post("/tasks", storeTask);
taskRoutes.get("/tasks/:id", findTaskById);
taskRoutes.put("/tasks/:id", editTask);
taskRoutes.delete("/tasks/:id", removeTask);