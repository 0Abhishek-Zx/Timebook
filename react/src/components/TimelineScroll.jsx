
import { useRef, useEffect } from "react";

function TimelineScroll({
  children,
  width,
  onExpandLeft,
  onExpandRight,
  resetKey,
  anchorIndex,
  px
}) {
  const wrapperRef = useRef(null);

  // Centre the selected date when the timeline resets.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    wrapper.scrollLeft =
      anchorIndex * px - wrapper.clientWidth / 2;

  }, [resetKey, anchorIndex, px]);

  // Load more days when reaching either edge.
  function handleScroll() {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (wrapper.scrollLeft < 300) {
      const oldWidth = wrapper.scrollWidth;

      onExpandLeft();

      requestAnimationFrame(() => {
        wrapper.scrollLeft += wrapper.scrollWidth - oldWidth;
      });

    } else if (
      wrapper.scrollLeft + wrapper.clientWidth >
      wrapper.scrollWidth - 300
    ) {
      onExpandRight();
    }
  }

  return (
    <div
      className="timeline-wrapper"
      ref={wrapperRef}
      onScroll={handleScroll}
    >
      <div className="timeline-content" style={{ width }}>
        {children}
      </div>
    </div>
  );
}

export default TimelineScroll;
