
import { db } from "../database/database.js";

// Create journal
export function createJournal(title, created_date, category_id, paragraph) {
    const statement = db.prepare(`
        INSERT INTO journals
        (title, created_date, category_id, paragraph)
        VALUES (?, ?, ?, ?)
    `);

    return statement.run(title, created_date, category_id, paragraph);
}

// Get all journals
export function getAllJournals() {
    const statement = db.prepare(`
        SELECT
            journals.id,
            journals.title,
            journals.created_date,
            journals.category_id,
            categories.name AS category,
            journals.paragraph
        FROM journals
        JOIN categories
            ON journals.category_id = categories.id
    `);

    return statement.all();
}

// Retrieve one journal
export function getJournalById(id) {
    const statement = db.prepare(`
        SELECT
            journals.id,
            journals.title,
            journals.created_date,
            journals.category_id,
            categories.name AS category,
            journals.paragraph
        FROM journals
        JOIN categories
            ON journals.category_id = categories.id
        WHERE journals.id = ?
    `);

    return statement.get(id);
}

// Update journal
export function updateJournal(id, title, created_date, category_id, paragraph) {
    const statement = db.prepare(`
        UPDATE journals
        SET
            title = ?,
            created_date = ?,
            category_id = ?,
            paragraph = ?
        WHERE id = ?
    `);

    return statement.run(title, created_date, category_id, paragraph, id);
}

// Delete journal
export function deleteJournal(id) {
    const statement = db.prepare(`
        DELETE FROM journals
        WHERE id = ?
    `);

    return statement.run(id);
}

// Get journals by category
export function getJournalsByCategory(category_id) {
    const statement = db.prepare(`
        SELECT
            journals.id,
            journals.title,
            journals.created_date,
            journals.category_id,
            categories.name AS category,
            journals.paragraph
        FROM journals
        JOIN categories
            ON journals.category_id = categories.id
        WHERE journals.category_id = ?
    `);

    return statement.all(category_id);
}

// Search journals by title or date
export function searchJournals(query) {
    const statement = db.prepare(`
        SELECT
            journals.id,
            journals.title,
            journals.created_date,
            journals.category_id,
            categories.name AS category,
            journals.paragraph
        FROM journals
        JOIN categories
            ON journals.category_id = categories.id
        WHERE
            LOWER(journals.title) LIKE ?
            OR LOWER(journals.created_date) LIKE ?
        ORDER BY journals.created_date DESC
        LIMIT 10
    `);

    const searchTerm = `%${query.toLowerCase()}%`;

    return statement.all(searchTerm, searchTerm);
}
