
import {
    getAllCategories,
    getCategoryById
} from "../models/categoriesModel.js";

// Generate HATEOAS links
function categoryLinks(id) {
    return {
        self: { href: `/api/v1/categories/${id}` },
        collection: { href: "/api/v1/categories" },
        journals: { href: `/api/v1/journals?category_id=${id}` }
    };
}

// GET all categories
export function fetchCategories(req, res) {
    try {
        const categories = getAllCategories();

        res.status(200).json({
            data: categories.map(category => ({
                ...category,
                _links: {
                    self: { href: `/api/v1/categories/${category.id}` },
                    collection: { href: "/api/v1/categories" }
                }
            })),
            _links: {
                self: { href: "/api/v1/categories" }
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve categories"
        });
    }
}

// GET one category
export function fetchCategoryById(req, res) {
    try {
        const id = Number(req.params.id);
        const category = getCategoryById(id);

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json({
            data: category,
            _links: categoryLinks(category.id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve category"
        });
    }
}
