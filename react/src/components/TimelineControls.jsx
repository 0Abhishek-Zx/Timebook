
import { useState, useEffect } from "react";
import { formatDate, parseDate } from "./dateUtils";

const CATEGORIES = [
  ["all", "All Categories"],
  ["1", "Fiction"],
  ["2", "Personal"],
  ["3", "Future Messages"],
  ["4", "Past Memories"]
];

function TimelineControls({
  selectedCategory,
  onCategoryChange,
  onToday,
  onAddPage,
  onSelectJournal
}) {
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  // Search journals through the backend.
  useEffect(() => {
    const query = search.trim();

    if (!query) {
      setSearchResults([]);
      return;
    }

    const controller = new AbortController();

    async function fetchSearchResults() {
      try {
        const response = await fetch(
          `/api/v1/journals/search?search=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));

          throw new Error(
            errorData.message || `Search failed: ${response.status}`
          );
        }

        const data = await response.json();

        setSearchResults(data.data || []);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Search error:", error);
          setSearchResults([]);
        }
      }
    }

    fetchSearchResults();

    return () => controller.abort();

  }, [search]);

  function openSearchResult(entry) {
    setSearch("");
    setSearchResults([]);
    setShowResults(false);
    onSelectJournal(entry.id);
  }

  return (
    <div className="navigation-controls">

      {/* Search */}
      <div className="timeline-search">
        <input
          type="search"
          placeholder="Search journals by title or date..."
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setShowResults(true);
          }}
          onFocus={() => setShowResults(true)}
          onBlur={() =>
            setTimeout(() => setShowResults(false), 150)
          }
          aria-label="Search journals"
        />

        {showResults && search.trim() && (
          <div className="search-results">
            {searchResults.length > 0 ? (
              searchResults.map(entry => (
                <button
                  type="button"
                  className="search-result"
                  key={entry.id}
                  onMouseDown={() => openSearchResult(entry)}
                >
                  <strong>
                    {entry.title || "Untitled Journal"}
                  </strong>

                  <span>
                    {formatDate(parseDate(entry.created_date))}
                  </span>
                </button>
              ))
            ) : (
              <p className="no-search-results">
                No journals found.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={e => onCategoryChange(e.target.value)}
        aria-label="Filter journals by category"
      >
        {CATEGORIES.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      {/* Today */}
      <button type="button" onClick={onToday}>
        Today
      </button>

      {/* Add Page */}
      <button
        type="button"
        className="primary-button"
        onClick={onAddPage}
      >
        + Add Page
      </button>

    </div>
  );
}

export default TimelineControls;
