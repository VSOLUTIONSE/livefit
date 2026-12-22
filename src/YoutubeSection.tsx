import { useState } from "react";
import type { CSSProperties } from "react";

const VIDEO = {
  id: "KJVQwu932Jc",
  title: "Dietitians in Bengaluru | Best Nutritionists in Bengaluru - Rajshree Sharma (LivFit)",
  href: "https://www.youtube.com/watch?v=KJVQwu932Jc",
  poster: "https://i.ytimg.com/vi/KJVQwu932Jc/maxresdefault.jpg",
};

const ArrowRight = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={(size * 10) / 14} viewBox="0 0 14 10" aria-hidden="true">
    <path
      d="M1 5h11M8 1l4 4-4 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function YoutubeSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="film" id="video" aria-labelledby="film-title">
      <div className="wrap film-grid">
        <div className="film-copy" data-reveal>
          <p className="film-kicker">Watch</p>
          <h2 className="h2 h2--light" id="film-title">
            Meet the dietitian behind LivFit
          </h2>
          <p className="film-lede">
            Rajshree Sharma on how LivFit helps people in Bengaluru build healthier habits, eat
            better, and stay consistent — without restrictive diets.
          </p>
          <a className="film-link" href={VIDEO.href} target="_blank" rel="noreferrer">
            Watch on YouTube
            <ArrowRight />
          </a>
        </div>

        <div className="film-frame" data-reveal style={{ "--d": "120ms" } as CSSProperties}>
          {playing ? (
            <iframe
              className="film-iframe"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO.id}?autoplay=1&rel=0&playsinline=1`}
              title={VIDEO.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="film-poster"
              onClick={() => setPlaying(true)}
              aria-label={`Play video: ${VIDEO.title}`}
            >
              <img src={VIDEO.poster} alt="" loading="lazy" />
              <span className="film-poster__scrim" aria-hidden="true" />
              <span className="film-poster__play">
                <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
                  <path d="M1.5 1.25 10.5 7l-9 5.75V1.25Z" fill="currentColor" />
                </svg>
                Play video
              </span>
              <span className="film-poster__tag">LivFit on YouTube</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
