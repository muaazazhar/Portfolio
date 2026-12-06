import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

const TIERS = [
  { id: "interface", label: "Interface", items: ["React", "React Native", "TypeScript", "Redux Toolkit"] },
  { id: "services", label: "Services", items: ["Node.js", "NestJS", "FastAPI", "REST", "Socket.IO"] },
  { id: "data", label: "Data and infra", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker"] },
];

// Down through the stack and back up: request, then response.
const CYCLE = [0, 1, 2, 1];
const STEP_MS = 1300;
const ease = [0.65, 0, 0.35, 1];

const RequestPath = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(null);

  useEffect(() => {
    if (!inView || reduceMotion || pinned !== null) return undefined;
    const timer = setInterval(() => setStep((s) => (s + 1) % CYCLE.length), STEP_MS);
    return () => clearInterval(timer);
  }, [inView, reduceMotion, pinned]);

  const activeTier = pinned ?? CYCLE[step];
  const direction = pinned !== null ? null : step <= 1 ? "down" : "up";

  return (
    <div ref={ref} className="request-path" aria-label="Technology stack by layer" role="group">
      <div className="request-path-track" aria-hidden="true">
        <m.span
          className="request-path-packet"
          animate={{ top: `${(activeTier * 2 + 1) * (100 / 6)}%` }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease }}
        />
      </div>

      <ol className="request-path-tiers">
        {TIERS.map((tier, i) => (
          <li
            key={tier.id}
            className={`request-path-tier ${activeTier === i ? "is-active" : ""}`}
            onMouseEnter={() => setPinned(i)}
            onMouseLeave={() => setPinned(null)}
            onFocus={() => setPinned(i)}
            onBlur={() => setPinned(null)}
            tabIndex={0}
          >
            <span className="request-path-label">{tier.label}</span>
            <ul className="request-path-items">
              {tier.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <p className="request-path-caption" aria-hidden="true">
        <span className={`request-path-arrow ${direction === "up" ? "is-up" : ""}`}>↓</span>
        {direction === null ? "Layer in focus" : direction === "up" ? "Response" : "Request"}
      </p>
    </div>
  );
};

export default RequestPath;
