
-- Enable foreign key enforcement
PRAGMA foreign_keys = ON;

-- Drop existing tables
DROP TABLE IF EXISTS journals;
DROP TABLE IF EXISTS categories;

-- Create categories table
CREATE TABLE categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    name TEXT NOT NULL UNIQUE
        CHECK (length(name) BETWEEN 1 AND 30)
);

-- Create journals table
CREATE TABLE journals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    title TEXT NOT NULL
        CHECK (length(title) BETWEEN 1 AND 100),

    created_date TEXT NOT NULL,

    category_id INTEGER NOT NULL,

    paragraph TEXT NOT NULL,

    FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE RESTRICT
);

-- Insert starter categories
INSERT INTO categories (name)
VALUES
    ('Fiction'),
    ('Personal'),
    ('Future Messages'),
    ('Past Memories');
