"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 8,
    suffix: "+",
    title: "Years of Experience",
    description: "Engineering experience refined through years of making.",
  },
  {
    value: 42,
    suffix: "+",
    title: "Projects Launched",
    description: "From first idea to launch, building products for real needs.",
  },
  {
    value: 12,
    suffix: "+",
    title: "Countries Reached",
    description: "Collaborating with teams and customers around the world.",
  },
];

export function AboutStats() {
  const [values, setValues] = useState([0, 0, 0]);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = statsRef.current;
    if (!element) return;

    let animationFrame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setValues(stats.map((stat) => stat.value));
          return;
        }

        const duration = 1400;
        let startTime: number | undefined;

        const animate = (timestamp: number) => {
          if (startTime === undefined) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          const easedProgress = 1 - (1 - progress) ** 3;

          setValues(stats.map((stat) => Math.floor(stat.value * easedProgress)));

          if (progress < 1) {
            animationFrame = window.requestAnimationFrame(animate);
          }
        };

        animationFrame = window.requestAnimationFrame(animate);
      },
      { threshold: 0.35 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="stats" ref={statsRef}>
      {stats.map((stat, index) => (
        <div className="stat" key={stat.title}>
          <strong aria-label={`${stat.value}${stat.suffix}`}>
            {values[index]}
            {stat.suffix}
          </strong>
          <div className="stat__copy">
            <span className="stat__title">{stat.title}</span>
            <p className="stat__description">{stat.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
