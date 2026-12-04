
import { getCategoryById } from "../models/categoriesModel.js";

// Validate and sanitize journal body (POST and PUT)
export function validateJournal(req, res, next) {
    const { title, created_date, category_id, paragraph } = req.body;
    const errors = {};

    // Title validation and sanitization
    if (typeof title !== "string" || !title.trim()) {
        errors.title = "Title is required.";
    } else if (title.trim().length > 100) {
        errors.title = "Title cannot exceed 100 characters.";
    } else {
        req.body.title = title.trim();
    }

    // Date validation
    if (
        typeof created_date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(created_date)
    ) {
        errors.created_date = "Invalid date format.";
    } else {
        const date = new Date(created_date + "T00:00:00Z");

        if (
            Number.isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== created_date
        ) {
            errors.created_date = "Invalid calendar date.";
        }
    }

    // Category validation
    if (!Number.isInteger(category_id) || category_id <= 0) {
        errors.category_id = "Select a valid category.";
    } else if (!getCategoryById(category_id)) {
        errors.category_id = "The selected category does not exist.";
    }

    // Paragraph validation and sanitization
    if (typeof paragraph !== "string" || !paragraph.trim()) {
        errors.paragraph = "Journal content is required.";
    } else {
        req.body.paragraph = paragraph.trim();
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    next();
}

// Validate journal ID from URL
export function validateJournalId(req, res, next) {
    const id = req.params.id;

    if (!/^\d+$/.test(id) || Number(id) <= 0) {
        return res.status(400).json({
            message: "Invalid journal ID"
        });
    }

    next();
}
// validate jorunal search 
export function validateJournalSearch(req, res, next) {
    const { search } = req.query;

    if (typeof search !== "string" || !search.trim()) {
        return res.status(400).json({
            success: false,
            message: "Search query is required."
        });
    }

    if (search.trim().length > 100) {
        return res.status(400).json({
            success: false,
            message: "Search query cannot exceed 100 characters."
        });
    }

    req.query.search = search.trim();

    next();
}
// Validate category ID from URL
export function validateCategoryId(req, res, next) {
    const id = req.params.id;

    if (!/^\d+$/.test(id) || Number(id) <= 0) {
        return res.status(400).json({
            message: "Invalid category ID"
        });
    }

    next();
}

// Validate category ID from query string
export function validateCategoryQuery(req, res, next) {
    const category_id = req.query.category_id;

    if (category_id === undefined) {
        return next();
    }

    if (!/^\d+$/.test(category_id) || Number(category_id) <= 0) {
        return res.status(400).json({
            message: "Invalid category ID"
        });
    }

    if (!getCategoryById(Number(category_id))) {
        return res.status(400).json({
            message: "Category does not exist"
        });
    }

    next();
}
