
import {
    createJournal as saveJournal,
    getAllJournals,
    getJournalsByCategory,
    getJournalById,
    updateJournal as editJournal,
    deleteJournal as removeJournal,
    searchJournals
} from "../models/journalModel.js";

// Generate HATEOAS links
function journalLinks(id, categoryId) {
    return {
        self: { href: `/api/v1/journals/${id}` },
        collection: { href: "/api/v1/journals" },
        category: { href: `/api/v1/categories/${categoryId}` },
        update: { href: `/api/v1/journals/${id}`, method: "PUT" },
        delete: { href: `/api/v1/journals/${id}`, method: "DELETE" }
    };
}

function findJournal(id, res) {
    const journal = getJournalById(id);

    if (!journal) {
        res.status(404).json({ message: "Journal not found" });
        return null;
    }

    return journal;
}

// Create journal
export function createJournal(req, res) {
    try {
        const { title, created_date, category_id, paragraph } = req.body;

        const result = saveJournal(title, created_date, category_id, paragraph);
        const id = Number(result.lastInsertRowid);

        res.status(201).json({
            message: "Journal saved successfully",
            id,
            _links: journalLinks(id, category_id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not save journal" });
    }
}

// Retrieve all journals or filter by category
export function getAllJournalsController(req, res) {
    try {
        const { category_id } = req.query;

        const journals = category_id !== undefined
            ? getJournalsByCategory(Number(category_id))
            : getAllJournals();

        res.status(200).json({
            data: journals.map(journal => ({
                ...journal,
                _links: journalLinks(journal.id, journal.category_id)
            })),
            _links: {
                self: { href: "/api/v1/journals" }
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not retrieve journals" });
    }
}

// Search journals
export function searchJournalsController(req, res) {
    try {
        const { search } = req.query;

        if (!search || !search.trim()) {
            return res.status(200).json({
                data: []
            });
        }

        const journals = searchJournals(search.trim());

        res.status(200).json({
            data: journals.map(journal => ({
                ...journal,
                _links: journalLinks(journal.id, journal.category_id)
            }))
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Could not search journals"
        });
    }
}

// Retrieve one journal
export function getJournalByIdController(req, res) {
    try {
        const journal = findJournal(Number(req.params.id), res);
        if (!journal) return;

        res.status(200).json({
            data: journal,
            _links: journalLinks(journal.id, journal.category_id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not retrieve journal" });
    }
}

// Update Journal
export function updateJournal(req, res) {
    try {
        const id = Number(req.params.id);
        const journal = findJournal(id, res);
        if (!journal) return;

        const { title, created_date, category_id, paragraph } = req.body;

        editJournal(id, title, created_date, category_id, paragraph);

        res.status(200).json({
            message: "Journal updated successfully",
            _links: journalLinks(id, category_id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not update journal" });
    }
}

// Delete journal
export function deleteJournal(req, res) {
    try {
        const id = Number(req.params.id);
        const journal = findJournal(id, res);
        if (!journal) return;

        removeJournal(id);

        res.status(200).json({
            message: "Journal deleted successfully",
            _links: {
                collection: { href: "/api/v1/journals" }
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not delete journal" });
    }
}
