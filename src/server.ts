import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import { taskRoutes } from "./routes/taskRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({
        status: "ok",
        message: "TaskFlow API is running",
    });
});

app.use(taskRoutes);

app.use(errorHandler);

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
    console.log(`API running at http://localhost:${port}`);
});