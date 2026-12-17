import type { NextFunction, Request, Response } from "express";

interface HttpError extends Error {
    status?: number;
    type?: string;
}

export function errorHandler(
    err: HttpError,
    _req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next: NextFunction,
): void {
    // Quando o cliente manda um JSON malformado (ex: faltando aspas ou vírgula sobrando)
    if (err instanceof SyntaxError && err.status === 400) {
        res.status(400).json({ error: "JSON inválido no corpo da requisição." });
        return;
    }

    console.error("Erro inesperado:", err);

    res.status(500).json({ error: "Erro interno do servidor." });
}