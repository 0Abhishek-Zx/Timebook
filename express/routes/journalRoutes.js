
import express from "express";

import {
    createJournal,
    getAllJournalsController,
    getJournalByIdController,
    updateJournal,
    deleteJournal,
    searchJournalsController
} from "../controllers/journalController.js";

import {
    validateJournal,
    validateJournalId,
    validateCategoryQuery,
    validateJournalSearch
} from "../middleware/validateJournal.js";

const router = express.Router();

router.post("/", validateJournal, createJournal);
router.get("/", validateCategoryQuery, getAllJournalsController);

// Search journals
router.get("/search", validateJournalSearch, searchJournalsController);

router.get("/:id", validateJournalId, getJournalByIdController);
router.put("/:id", validateJournalId, validateJournal, updateJournal);
router.delete("/:id", validateJournalId, deleteJournal);

export default router;
