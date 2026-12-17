import { z } from "zod";

export const createTaskSchema = z.object({
    title: z.string().trim().min(3).max(120),
    description: z.string().trim().min(5).max(1000).optional(),
    status: z.enum(["pending", "in_progress", "done"]).optional()
})

export const updateTaskSchema = createTaskSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Informe pelo menos um campo para atualizar.",
    });

