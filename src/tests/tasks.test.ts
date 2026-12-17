import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { db } from "../database/connection.js";
import { app } from "../app.js";


beforeEach(async () => {
    await db("tasks").del();
});

afterAll(async () => {
    await db.destroy();
});


describe("TaskFlow API - Rotas básicas", () => {
    it("GET /health deve retornar status 200 e mensagem ok", async () => {
        const response = await request(app).get("/health");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            status: "ok",
            message: "TaskFlow API is running",
        });

    });

    it("GET /tasks deve retornar status 200 e uma lista (array)", async () => {
        const response = await request(app).get("/tasks");

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

    });
});

describe("TaskFlow API - Criação de tarefas (POST /tasks)", () => {
    it("deve criar uma tarefa válida e retornar status 201", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({
                title: "Estudar Vitest",
                description: "Escrever testes de integração",
                status: "pending",
            });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body.title).toBe("Estudar Vitest");
        expect(response.body.status).toBe("pending");
    });

    it("deve retornar status 400 quando o title for inválido ou vazio", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({
                title: "   ",
            });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("fieldErrors");
    });

    it("deve retornar status 400 quando o body estiver vazio", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({});

        expect(response.status).toBe(400);
    });
});

describe("TaskFlow API - Busca, atualização, exclusão e 404", () => {
    it("GET /tasks/:id deve retornar 200 e a tarefa correta", async () => {
        const created = await request(app)
            .post("/tasks")
            .send({ title: "Ler documentação" });

        const response = await request(app).get(`/tasks/${created.body.id}`);

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(created.body.id);
        expect(response.body.title).toBe("Ler documentação");
    });

    it("PUT /tasks/:id deve atualizar a tarefa e retornar 200", async () => {
        const created = await request(app)
            .post("/tasks")
            .send({ title: "Estudar Express", status: "pending" });

        const response = await request(app)
            .put(`/tasks/${created.body.id}`)
            .send({ status: "done" });

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(created.body.id);
        expect(response.body.title).toBe("Estudar Express");
        expect(response.body.status).toBe("done");

    });

    it("PUT /tasks/:id deve retornar 400 para dados inválidos", async () => {
        const created = await request(app)
            .post("/tasks")
            .send({ title: "Tarefa válida" });

        const response = await request(app)
            .put(`/tasks/${created.body.id}`)
            .send({ status: "qualquer-coisa" });

        expect(response.status).toBe(400);
    });

    it("DELETE /tasks/:id deve excluir a tarefa e retornar 204", async () => {
        const created = await request(app)
            .post("/tasks")
            .send({ title: "Tarefa temporária" });

        const deleteResponse = await request(app).delete(
            `/tasks/${created.body.id}`
        );

        expect(deleteResponse.status).toBe(204);

        const getResponse = await request(app).get(`/tasks/${created.body.id}`);
        expect(getResponse.status).toBe(404);
    });

    it("deve retornar 404 ao buscar, atualizar ou excluir um id inexistente", async () => {
        const fakeId = "id-que-nao-existe";

        const getRes = await request(app).get(`/tasks/${fakeId}`);
        const putRes = await request(app)
            .put(`/tasks/${fakeId}`)
            .send({ title: "Novo título" });
        const deleteRes = await request(app).delete(`/tasks/${fakeId}`);

        expect(getRes.status).toBe(404);
        expect(putRes.status).toBe(404);
        expect(deleteRes.status).toBe(404);
    });
});

describe("TaskFlow API - Middleware global de erros", () => {
    it("deve retornar 400 quando o cliente enviar JSON malformado", async () => {
        const response = await request(app)
            .post("/tasks")
            .set("Content-Type", "application/json")
            .send('{ "title": "Quebrado", }');

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: "JSON inválido no corpo da requisição.",
        });

    });
});