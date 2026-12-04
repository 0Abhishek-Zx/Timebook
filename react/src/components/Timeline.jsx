
import { useEffect, useState } from "react";
import TimelineHeader from "./TimelineHeader";
import JournalCard from "./JournalCard";
import TimelineScroll from "./TimelineScroll";
import { addDays, formatDate, parseDate, dayNumber } from "./dateUtils";

const PX = 150;
const BUFFER = 60;
const CARD_HEIGHT = 120;

function makeWindow(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  return {
    start: addDays(start, -BUFFER),
    end: addDays(start, BUFFER + 1)
  };
}

function Timeline({
  entries,
  anchorDate,
  todayTrigger,
  selectedCategory,
  onSelectJournal,
  onDeleteJournal
}) {
  const [today, setToday] = useState(new Date());
  const [win, setWin] = useState(() => makeWindow(anchorDate));

  // Reset the timeline when the anchor date or Today trigger changes.
  const key = `${formatDate(anchorDate)}|${todayTrigger}`;
  const [loadedKey, setLoadedKey] = useState(key);

  if (loadedKey !== key) {
    setLoadedKey(key);
    setWin(makeWindow(anchorDate));
  }

  useEffect(() => {
    const timer = setInterval(() => setToday(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const days = dayNumber(win.end) - dayNumber(win.start);
  const range = { ...win, days };
  const width = days * PX;

  const anchorIndex =
    dayNumber(anchorDate) - dayNumber(win.start);

  const todayIndex =
    dayNumber(today) - dayNumber(win.start);

  const filtered = entries
    .filter(entry => {
      const date = parseDate(entry.created_date);

      return (
        date >= win.start &&
        date < win.end &&
        (selectedCategory === "all" ||
          String(entry.category_id) === selectedCategory)
      );
    })
    .sort((a, b) =>
      a.created_date.localeCompare(b.created_date)
    );

  const counts = {};

  const positioned = filtered.map(entry => {
    const date = formatDate(parseDate(entry.created_date));
    counts[date] = (counts[date] || 0) + 1;

    return {
      entry,
      index: counts[date] - 1
    };
  });

  const maxStack = Math.max(0, ...Object.values(counts));
  const bodyHeight = Math.max(450, 40 + maxStack * CARD_HEIGHT);

  function expandLeft() {
    setWin(current => ({
      ...current,
      start: addDays(current.start, -BUFFER)
    }));

    return BUFFER * PX;
  }

  function expandRight() {
    setWin(current => ({
      ...current,
      end: addDays(current.end, BUFFER)
    }));
  }

  return (
    <section>
      <TimelineScroll
        width={width}
        resetKey={loadedKey}
        anchorIndex={anchorIndex}
        px={PX}
        onExpandLeft={expandLeft}
        onExpandRight={expandRight}
      >
        <TimelineHeader
          range={range}
          view="month"
          px={PX}
          today={today}
        />

        <div
          className="timeline-body"
          style={{
            width,
            height: bodyHeight,
            backgroundSize: `${PX}px 100%`
          }}
        >
          {todayIndex >= 0 && todayIndex < days && (
            <div
              className="current-day-column"
              style={{
                left: todayIndex * PX,
                width: PX
              }}
            />
          )}

          <div
            className="entries-layer"
            style={{ height: bodyHeight }}
          >
            {positioned.map(({ entry, index }) => (
              <JournalCard
                key={entry.id}
                entry={entry}
                range={range}
                px={PX}
                view="month"
                index={index}
                onSelect={onSelectJournal}
                onDelete={onDeleteJournal}
              />
            ))}
          </div>

          {positioned.length === 0 && (
            <div className="empty-timeline">
              No journal entries in this period.
            </div>
          )}
        </div>
      </TimelineScroll>

      <p className="entry-count">
        {positioned.length} entries in this view
      </p>
    </section>
  );
}

export default Timeline;
