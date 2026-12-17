import { z } from "zod";

export const createTaskSchema = z.object({
    title: z.string().trim().min(3).max(30),
    description: z.string().trim().min(5).max(100).optional(),
    status: z.enum(["pending", "in_progress", "done"]).optional()
})

export const updateTaskSchema = createTaskSchema.partial()

