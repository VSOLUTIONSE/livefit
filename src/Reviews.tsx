import { useEffect, useRef, useState } from "react";
import { reviews } from "./data";
import type { Review } from "./data";

/* Official Google "G" mark in its four brand colours */
const GoogleMark = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29A7.19 7.19 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
    />
  </svg>
);

function ReviewCard({ r, i }: { r: Review; i: number }) {
  const [expanded, setExpanded] = useState(false);
  const [clipped, setClipped] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const p = textRef.current;
    if (!p || expanded) return;

    const measure = () => setClipped(p.scrollHeight > p.clientHeight + 1);
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(p);
    return () => ro.disconnect();
  }, [expanded]);

  const tone =
    i % 4 === 2 ? " review-card--lime" : i % 4 === 3 ? " review-card--dark" : "";
  const textId = `review-text-${i}`;

  return (
    <article className={`review-card${tone}`}>
      <div className="review-top">
        <span className="review-source">
          <GoogleMark />
          Posted on Google
        </span>
        <span className="review-stars" aria-label="5 star review">
          ★★★★★
        </span>
      </div>

      <div className="review-body">
        <p
          className={`review-text${expanded ? " is-expanded" : ""}`}
          id={textId}
          ref={textRef}
        >
          {r.text}
        </p>
        {(clipped || expanded) && (
          <button
            type="button"
            className="review-more"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={textId}
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        )}
      </div>

      <div className="review-person">
        <span className="avatar" aria-hidden="true">
          {r.name.charAt(0)}
        </span>
        <div>
          <span className="review-name">{r.name}</span>
          <span className="review-meta">Verified Google review</span>
        </div>
      </div>
    </article>
  );
}

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [max, setMax] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).columnGap || "20") || 20;
      const step = card.getBoundingClientRect().width + gap;
      const visible = Math.max(1, Math.round(track.getBoundingClientRect().width / step));
      const nextMax = Math.max(0, reviews.length - visible);
      setMax(nextMax);
      setIndex((i) => Math.min(i, nextMax));
      track.style.setProperty("--step", `${step}px`);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  const go = (i: number) => setIndex(Math.min(Math.max(i, 0), max));

  return (
    <section className="sec reviews" id="reviews">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2 className="h2">Satisfied Clients</h2>
          </div>
          <div className="carousel-nav">
            <button
              className="round-btn"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Previous reviews"
            >
              <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
                <path
                  d="M15 6H1M5 1L1 6l4 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              className="round-btn"
              onClick={() => go(index + 1)}
              disabled={index >= max}
              aria-label="Next reviews"
            >
              <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
                <path
                  d="M1 6h14M11 1l4 5-4 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="carousel" role="group" aria-roledescription="carousel" aria-label="Client reviews">
          <div
            className="carousel-track"
            ref={trackRef}
            style={{ transform: `translate3d(calc(${-index} * var(--step, 0px)), 0, 0)` }}
          >
            {reviews.map((r, i) => (
              <ReviewCard key={r.name} r={r} i={i} />
            ))}
          </div>
        </div>

        <div className="dots" aria-label="Review pages">
          {Array.from({ length: max + 1 }).map((_, i) => (
            <button
              key={i}
              className={`dot${i === index ? " is-active" : ""}`}
              onClick={() => go(i)}
              aria-current={i === index ? "true" : undefined}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
