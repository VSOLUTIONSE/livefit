import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 10, suffix: "+", label: "Years of experience" },
  { value: 9, suffix: "", label: "Specialised nutrition services" },
];

const DURATION_MS = 1400;
const STAGGER_MS = 140;

type CounterProps = {
  value: number;
  run: boolean;
  instant: boolean;
  delay: number;
};

function Counter({ value, run, instant, delay }: CounterProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (instant) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let startedAt: number | null = null;

    const step = (now: number) => {
      if (startedAt === null) startedAt = now;
      const elapsed = now - startedAt;
      if (elapsed < delay) {
        frame = window.requestAnimationFrame(step);
        return;
      }

      const progress = Math.min(1, (elapsed - delay) / DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));

      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      }
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [delay, instant, run, value]);

  return <>{display}</>;
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      setRun(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div className="stats" ref={ref}>
      {STATS.map((stat, index) => (
        <div className="stat" key={stat.label}>
          <span className="stat-num">
            <span aria-hidden="true">
              <Counter
                value={stat.value}
                run={run}
                instant={reduceMotion}
                delay={index * STAGGER_MS}
              />
              {stat.suffix}
            </span>
            <span className="sr-only">
              {stat.value}
              {stat.suffix}
            </span>
          </span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
