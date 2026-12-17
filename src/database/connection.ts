import knex from "knex";
import { dbConfig } from "./config.js";

const environment = process.env.NODE_ENV === "test" ? "test" : "development";

export const db = knex(dbConfig[environment]);