import "dotenv/config";
import type { Knex } from "knex";

export const dbConfig: Record<string, Knex.Config> = {
    development: {
        client: "mysql2",
        connection: {
            host: process.env.DB_HOST ?? "127.0.0.1",
            port: Number(process.env.DB_PORT ?? 3306),
            user: process.env.DB_USER ?? "root",
            password: process.env.DB_PASSWORD ?? "",
            database: process.env.DB_NAME ?? "taskflow_dev",
            charset: "utf8mb4",
        },
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            directory: "./src/database/migrations",
            extension: "ts",
        },
        seeds: {
            directory: "./src/database/seeds",
            extension: "ts",
        },
    },

    test: {
        client: "mysql2",
        connection: {
            host: process.env.DB_HOST ?? "127.0.0.1",
            port: Number(process.env.DB_PORT ?? 3306),
            user: process.env.DB_USER ?? "root",
            password: process.env.DB_PASSWORD ?? "",
            database: process.env.DB_TEST_NAME ?? "taskflow_test",
            charset: "utf8mb4",
        },
        pool: {
            min: 1,
            max: 5,
        },
        migrations: {
            directory: "./src/database/migrations",
            extension: "ts",
        },
    },
};