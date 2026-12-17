import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("tasks", (table) => {
        table.uuid("id").primary();
        table.string("title", 120).notNullable();
        table.text("description").nullable();
        table.string("status", 20).notNullable().defaultTo("pending");
        table.dateTime("created_at").notNullable().defaultTo(knex.fn.now());
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTableIfExists("tasks");
}