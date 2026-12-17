import crypto from "node:crypto";
import type { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    await knex("tasks").del();

    await knex("tasks").insert([
        {
            id: crypto.randomUUID(),
            title: "Estudar migrations no Knex",
            description: "Entender up, down, migrate:latest e rollback",
            status: "done",
        },
        {
            id: crypto.randomUUID(),
            title: "Integrar taskRepository com MySQL",
            description: "Trocar o array em memória por queries assíncronas",
            status: "in_progress",
        },
        {
            id: crypto.randomUUID(),
            title: "Rodar testes no taskflow_test",
            description: null,
            status: "pending",
        },
    ]);
}

