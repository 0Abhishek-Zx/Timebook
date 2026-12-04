
import express from "express";

import {
    fetchCategories,
    fetchCategoryById
} from "../controllers/categoriesController.js";

import { validateCategoryId } from "../middleware/validateJournal.js";

const router = express.Router();

router.get("/", fetchCategories);
router.get("/:id", validateCategoryId, fetchCategoryById);

export default router;
