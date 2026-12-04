
import express from "express";
import path from "path";

import journalRoutes from "./routes/journalRoutes.js";
import categoriesRoutes from "./routes/categoriesRoutes.js";

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve React frontend
app.use(express.static(path.resolve(process.cwd(), "public")));

// Version 1 API routes
app.use("/api/v1/journals", journalRoutes);
app.use("/api/v1/categories", categoriesRoutes);

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.resolve(process.cwd(), "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
