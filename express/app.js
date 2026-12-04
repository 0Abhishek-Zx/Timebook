
import express from "express";
import path from "path";

import journalRoutes from "./routes/journalRoutes.js";
import categoriesRoutes from "./routes/categoriesRoutes.js";

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.resolve(process.cwd(), "public")));

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to TimeBook API",
        version: "1.0",
        _links: {
            journals: { href: "/api/v1/journals" },
            categories: { href: "/api/v1/categories" }
        }
    });
});

// Version 1 API routes
app.use("/api/v1/journals", journalRoutes);
app.use("/api/v1/categories", categoriesRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
