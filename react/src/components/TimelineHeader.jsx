
import { addDays, formatDate, dayNumber } from "./dateUtils";

function TimelineHeader({ range, px, today }) {
  const months = [];
  let offset = 0;

  // Create month labels and calculate their widths.
  while (offset < range.days) {
    const date = addDays(range.start, offset);

    const nextMonth = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      1
    );

    const days = Math.min(
      range.days - offset,
      dayNumber(nextMonth) - dayNumber(date)
    );

    months.push({
      label: date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
      }),
      width: days * px
    });

    offset += days;
  }

  const todayKey = formatDate(today);

  return (
    <div className="timeline-header">
      <div className="timeline-row month-row">
        {months.map((month, index) => (
          <div
            className="timeline-cell month-cell"
            style={{ width: month.width }}
            key={index}
          >
            {month.label}
          </div>
        ))}
      </div>

      <div className="timeline-row day-row">
        {Array.from({ length: range.days }, (_, index) => {
          const date = addDays(range.start, index);
          const isToday = formatDate(date) === todayKey;

          return (
            <div
              className={`timeline-cell day-cell ${
                isToday ? "current-day" : ""
              }`}
              style={{ width: px }}
              key={formatDate(date)}
              title={date.toLocaleDateString()}
            >
              {date.toLocaleDateString("en-US", {
                weekday: "short"
              })}{" "}
              {date.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TimelineHeader;
