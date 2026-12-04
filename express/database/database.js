import path from "path";
import { DatabaseSync } from "node:sqlite";

const dbPath = path.resolve(process.cwd(), "database/timebook.db");

export const db = new DatabaseSync(dbPath);