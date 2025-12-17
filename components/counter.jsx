import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "./counter.css";

const counters = [
  { id: 1, end: 250, suffix: "+", label: "Happy Clients" },
  { id: 2, end: 580, suffix: "+", label: "Projects Completed" },
  { id: 3, end: 12, suffix: "+", label: "Years Experience" },
  { id: 4, end: 48, suffix: "", label: "Awards Won" },
];

const CounterItem = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000; // 2 seconds
          const increment = end / (duration / 16); // ~60fps

          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [end]);

  return (
    <div className="counter-item" ref={ref}>
      <h3 className="counter-number">
        {count}
        <span className="counter-suffix">{suffix}</span>
      </h3>
      <p className="counter-label">{label}</p>
    </div>
  );
};

const ReviewsCounter = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <section className="counter-section">
      <div className="counter-container">
        <div className="counter-grid">
          {counters.map((counter) => (
            <CounterItem
              key={counter.id}
              end={counter.end}
              suffix={counter.suffix}
              label={counter.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsCounter;