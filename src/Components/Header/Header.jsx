import React, { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import "./header.css";
import CTA from "./CTA";
import HeaderSocials from "./HeaderSocials";
import RequestPath from "./RequestPath";
import { formatExperienceDuration } from "../About/getExperience";

const ease = [0.22, 1, 0.36, 1];
const NAME_LINES = ["Muaaz", "Azhar"];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

const Header = () => {
  const experienceText = formatExperienceDuration();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const reduceMotion = useReducedMotion();

  let letterIndex = 0;

  return (
    <section id="home" ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div className="container hero-container">
        <m.p className="hero-status" {...fadeUp(0.1)}>
          <span className="hero-status-dot" aria-hidden="true" />
          Full-stack developer at Codebricks, Lahore
        </m.p>

        <m.h1 id="hero-title" className="hero-name" style={reduceMotion ? undefined : { y: nameY, opacity: nameOpacity }}>
          <span className="sr-only">Muaaz Azhar</span>
          <span aria-hidden="true" className="hero-name-lines">
            {NAME_LINES.map((line) => (
              <span key={line} className="hero-name-line">
                {line.split("").map((char) => {
                  const delay = 0.15 + letterIndex++ * 0.045;
                  return (
                    <span key={`${line}-${delay}`} className="hero-name-mask">
                      <m.span
                        className="hero-name-char"
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 1.1, ease, delay }}
                      >
                        {char}
                      </m.span>
                    </span>
                  );
                })}
              </span>
            ))}
          </span>
        </m.h1>

        <div className="hero-body">
          <div className="hero-copy">
            <m.p className="hero-statement" {...fadeUp(0.65)}>
              I build web and mobile products end to end: the interface people
              touch, the APIs behind it, and the data underneath.
            </m.p>
            <m.p className="hero-detail" {...fadeUp(0.75)}>
              {experienceText} in production with React, React Native, NestJS,
              Python FastAPI, PostgreSQL and MongoDB.
            </m.p>
            <m.div {...fadeUp(0.85)}>
              <CTA />
            </m.div>
            <m.div {...fadeUp(0.95)}>
              <HeaderSocials />
            </m.div>
          </div>

          <m.div
            className="hero-diagram"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.2, ease, delay: 0.7 }}
          >
            <RequestPath />
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Header;
