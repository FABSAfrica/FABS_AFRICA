import { useState, useEffect, useCallback, useRef } from "react";
import { img, poster } from "../data/media";

export default function MediaGallery({ items }) {
  const [active, setActive] = useState(null); // index of the open item
  const touchStartX = useRef(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length]
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length]
  );

  // Keyboard controls and scroll lock while open
  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, next, prev]);

  // Swipe left/right
  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
  };

  if (!items.length) {
    return <p className="text-stone-500">Nothing to show yet.</p>;
  }

  const current = active !== null ? items[active] : null;

  return (
    <>
      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <button
            key={item.src}
            onClick={() => setActive(i)}
            className="group relative aspect-square overflow-hidden bg-stone-100"
            aria-label={`Open ${item.alt || "media"}`}
          >
            <img
              src={item.type === "video" ? poster(item.src, 600) : img(item.src, 600)}
              alt={item.alt || ""}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {item.type === "video" && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white">
                  ▶
                </span>
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox: one item at a time */}
      {current && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={close}
            className="absolute right-4 top-4 text-4xl leading-none text-white"
            aria-label="Close"
          >
            ×
          </button>

          {items.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-2 text-3xl text-white hover:bg-white/20"
                aria-label="Previous"
              >
                ‹
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-2 text-3xl text-white hover:bg-white/20"
                aria-label="Next"
              >
                ›
              </button>
            </>
          )}

          <div className="max-h-[90vh] max-w-[92vw]" onClick={(e) => e.stopPropagation()}>
            {current.type === "video" ? (
              <video
                key={current.src}
                src={current.src}
                controls
                autoPlay
                playsInline
                className="max-h-[90vh] max-w-[92vw]"
              />
            ) : (
              <img
                key={current.src}
                src={img(current.src, 1600)}
                alt={current.alt || ""}
                className="max-h-[90vh] max-w-[92vw] object-contain"
              />
            )}
          </div>

          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70">
            {active + 1} / {items.length}
          </span>
        </div>
      )}
    </>
  );
}