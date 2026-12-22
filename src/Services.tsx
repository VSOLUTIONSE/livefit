import { useEffect, useRef, useState } from "react";
import type { FocusEvent, PointerEvent } from "react";
import { services } from "./data";

const CYCLE_MS = 3600;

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

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const paused = hovering || focusPaused || userPaused;
  const activeService = services[active];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || reduceMotion || services.length < 2) return;
    const bar = progressRef.current;
    if (bar) bar.style.transform = "scaleX(0)";

    let frame = 0;
    let startedAt: number | null = null;

    const step = (now: number) => {
      if (startedAt === null) startedAt = now;
      const progress = Math.min(1, (now - startedAt) / CYCLE_MS);
      if (bar) bar.style.transform = `scaleX(${progress})`;
      if (progress >= 1) {
        setActive((current) => (current + 1) % services.length);
        return;
      }
      frame = window.requestAnimationFrame(step);
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [active, inView, paused, reduceMotion]);

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") setHovering(true);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") setHovering(false);
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest(".services-cine__toggle")) return;
    if (typeof target.matches === "function" && target.matches(":focus-visible")) {
      setFocusPaused(true);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusPaused(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="services-cine"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="services-cine__stage" aria-hidden="true">
        {services.map((service, i) => (
          <div
            key={service.name}
            className={`services-cine__slide${i === active ? " is-active" : ""}`}
          >
            <img
              src={service.image}
              alt=""
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              style={service.focus ? { objectPosition: service.focus } : undefined}
            />
          </div>
        ))}
        <div className="services-cine__scrim" />
      </div>

      <div className="wrap services-cine__inner">
        <div className="services-cine__intro" data-reveal>
          <h2 className="h2 h2--light" id="services-title">
            What Services do LivFit offer
          </h2>
          <p className="body-copy body-copy--light">
            LivFit isn’t just a nutrition clinic; it’s a lifestyle transformation hub in Bangalore.
            Our experienced dietitians and nutritionists specialise in weight management, diet
            consultation, and offering personalised meal plans that cater to your nutritional needs.
            LivFit experts stands out among dietitians in Bangalore, providing instant appointment
            booking and a range of services, including sports nutrition and medical nutrition therapy.
          </p>
          <a className="text-link services-cine__link" href="#appointment">
            Book A Consultation
            <ArrowRight />
          </a>
        </div>

        <div
          className="services-cine__showcase"
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <div className="services-cine__hero">
            <div className="services-cine__meta">
              <span className="services-cine__count">
                {String(active + 1).padStart(2, "0")}
                <span> / {String(services.length).padStart(2, "0")}</span>
              </span>
              <span className="services-cine__rule" aria-hidden="true" />
            </div>

            <a
              key={active}
              className="services-cine__title"
              href={activeService.href}
              target="_blank"
              rel="noreferrer"
            >
              {activeService.name}
            </a>

            <div className="services-cine__controls">
              <div className="services-cine__progress" aria-hidden="true">
                <span ref={progressRef} />
              </div>
              {!reduceMotion && (
                <button
                  type="button"
                  className="services-cine__toggle"
                  onClick={() => setUserPaused((value) => !value)}
                  aria-pressed={userPaused}
                >
                  {userPaused ? "Play" : "Pause"}
                </button>
              )}
            </div>
          </div>

          <ol className="services-cine__rail" aria-label="Choose a service to preview">
            {services.map((service, i) => {
              const isActive = i === active;
              return (
                <li
                  key={service.name}
                  className={`services-cine__row${isActive ? " is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="services-cine__pick"
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "touch") setActive(i);
                    }}
                    aria-pressed={isActive}
                  >
                    <span className="services-cine__index" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="services-cine__name">{service.name}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
