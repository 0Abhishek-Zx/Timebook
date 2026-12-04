
import { useEffect, useState } from "react";
import { formatDate } from "./dateUtils";

export default function JournalEditor({ journalId, onClose, onSaved }) {
  const [title, setTitle] = useState("");
  const [createdDate, setCreatedDate] = useState(formatDate(new Date()));
  const [categoryId, setCategoryId] = useState("");
  const [paragraph, setParagraph] = useState("");

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch("/api/v1/categories");

        if (!response.ok) throw new Error();

        const result = await response.json();
        setCategories(result.data || []);
      } catch {
        setError("Could not load categories.");
      }
    }

    loadCategories();
  }, []);

  useEffect(() => {
    setTitle("");
    setCreatedDate(formatDate(new Date()));
    setCategoryId("");
    setParagraph("");
    setError("");

    if (journalId === null) return;

    async function loadJournal() {
      setLoading(true);

      try {
        const response = await fetch(`/api/v1/journals/${journalId}`);

        if (!response.ok) throw new Error();

        const result = await response.json();
        const journal = result.data || result;

        setTitle(journal.title || "");
        setCreatedDate(journal.created_date || "");
        setCategoryId(String(journal.category_id || ""));
        setParagraph(journal.paragraph || "");
      } catch {
        setError("Could not load journal.");
      } finally {
        setLoading(false);
      }
    }

    loadJournal();
  }, [journalId]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const journal = {
      title,
      created_date: createdDate,
      category_id: Number(categoryId),
      paragraph
    };

    const isEditing = journalId !== null;

    try {
      const response = await fetch(
        isEditing
          ? `/api/v1/journals/${journalId}`
          : "/api/v1/journals",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(journal)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        const messages = result.errors
          ? Object.values(result.errors).join(" ")
          : result.message;

        throw new Error(messages || "Could not save journal.");
      }

      await onSaved();
      onClose();
    } catch (err) {
      setError(err.message || "Could not save journal.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <aside className="journal-editor">
      <div className="editor-header">
        <h2>{journalId !== null ? "Edit Journal" : "New Journal"}</h2>

        <button type="button" onClick={onClose} aria-label="Close editor">
          ✕
        </button>
      </div>

      {loading ? (
        <p>Loading journal...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label htmlFor="journal-title">Title</label>
          <input
            id="journal-title"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            maxLength={100}
            required
          />

          <label htmlFor="journal-created-date">Created date</label>
          <input
            id="journal-created-date"
            type="date"
            value={createdDate}
            onChange={e => setCreatedDate(e.target.value)}
            required
          />

          <label htmlFor="journal-category">Category</label>
          <select
            id="journal-category"
            value={categoryId}
            onChange={e => setCategoryId(e.target.value)}
            required
          >
            <option value="">Select a category</option>

            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <label htmlFor="journal-paragraph">Your thoughts</label>
          <textarea
            id="journal-paragraph"
            value={paragraph}
            onChange={e => setParagraph(e.target.value)}
            rows={12}
            required
          />

          {error && <p className="editor-error">{error}</p>}

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Journal"}
          </button>
        </form>
      )}
    </aside>
  );
}
