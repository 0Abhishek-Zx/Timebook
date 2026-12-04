
import { db } from "../database/database.js";

// Retrieve all categories
export function getAllCategories() {
    const statement = db.prepare(`
        SELECT id, name
        FROM categories
        ORDER BY id ASC
    `);

    return statement.all();
}

// Retrieve one category
export function getCategoryById(id) {
    const statement = db.prepare(`
        SELECT id, name
        FROM categories
        WHERE id = ?
    `);

    return statement.get(id);
}
