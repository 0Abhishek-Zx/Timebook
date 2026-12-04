
import { parseDate, dayNumber } from "./dateUtils";

function JournalCard({
  entry,
  range,
  px,
  view,
  index,
  onSelect,
  onDelete
}) {
  const date = parseDate(entry.created_date);

  const left =
    (dayNumber(date) - dayNumber(range.start)) * px;

  return (
    <div
      className={`journal-card ${view}-card`}
      style={{
        left,
        top: 20 + index * 120,
        width: px
      }}
      onClick={() => onSelect(entry.id)}
      title="Open journal"
    >
      {/* Delete icon */}
      <button
        type="button"
        className="delete-icon"
        title="Delete journal"
        aria-label={`Delete ${entry.title}`}
        onClick={event => {
          event.stopPropagation();
          onDelete(entry.id);
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h18" />
          <path d="M8 6V4h8v2" />
          <path d="m19 6-1 14H6L5 6" />
          <path d="M10 11v5" />
          <path d="M14 11v5" />
        </svg>
      </button>

      {/* Journal title */}
      <h3>{entry.title}</h3>

      {/* Journal category */}
      <p className="journal-category">
        {entry.category}
      </p>
    </div>
  );
}

export default JournalCard;
