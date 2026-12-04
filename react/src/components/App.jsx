
import { useState, useEffect } from "react";
import Timeline from "./Timeline";
import TimelineControls from "./TimelineControls";
import JournalEditor from "./JournalEditor";
import { moveDate } from "./dateUtils";

function App() {
  const [view, setView] = useState("month");
  const [anchorDate, setAnchorDate] = useState(new Date());
  const [todayTrigger, setTodayTrigger] = useState(0);
  const [entries, setEntries] = useState([]);
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedJournalId, setSelectedJournalId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  async function fetchJournals() {
    try {
      const query = new URLSearchParams();

      if (selectedCategory !== "all") {
        query.set("category_id", selectedCategory);
      }

      const url = `/api/v1/journals${query.size ? `?${query}` : ""}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Could not retrieve journals");
      }

      const result = await response.json();
      setEntries(result.data || []);
    } catch (error) {
      console.error("Error loading journals:", error);
    }
  }

  useEffect(() => {
    fetchJournals();
  }, [selectedCategory]);

  function handleCategoryChange(categoryId) {
    setSelectedCategory(categoryId);
  }

  function handleNavigate(direction) {
    setAnchorDate(currentDate =>
      moveDate(currentDate, view, direction)
    );
  }

  function handleToday() {
    setAnchorDate(new Date());
    setTodayTrigger(current => current + 1);
  }

  function handleAddPage() {
    setSelectedJournalId(null);
    setEditorOpen(true);
  }

  function handleSelectJournal(id) {
    setSelectedJournalId(id);
    setEditorOpen(true);
  }

  function handleCloseEditor() {
    setEditorOpen(false);
    setSelectedJournalId(null);
  }

  async function handleDeleteJournal(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this journal? This cannot be undone."
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/v1/journals/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Could not delete journal");
      }

      await fetchJournals();

      if (Number(selectedJournalId) === Number(id)) {
        handleCloseEditor();
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Could not delete journal.");
    }
  }

  return (
    <div className="app">
      <header className="page-header">
        <div id="tagline">
          <h1>My Timeline</h1>
          <p>Your memories, organized through time.</p>
        </div>

        <nav className="navbar">
          <TimelineControls
            entries={entries}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            onToday={handleToday}
            onAddPage={handleAddPage}
            onSelectJournal={handleSelectJournal}
          />
        </nav>
      </header>

      <div className="app-layout">
        <main className="main-content">
          <Timeline
            entries={entries}
            view={view}
            anchorDate={anchorDate}
            todayTrigger={todayTrigger}
            selectedCategory={selectedCategory}
            onSelectJournal={handleSelectJournal}
            onDeleteJournal={handleDeleteJournal}
          />
        </main>

        {editorOpen && (
          <JournalEditor
            journalId={selectedJournalId}
            onClose={handleCloseEditor}
            onSaved={fetchJournals}
          />
        )}
      </div>
    </div>
  );
}

export default App;
