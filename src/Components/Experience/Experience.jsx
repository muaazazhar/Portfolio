import React, { useRef } from "react";
import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import "./experience.css";
import SectionHeader from "../Shared/SectionHeader/SectionHeader";
import { experienceEntries, educationEntry } from "./experienceData";
import { formatExperienceDuration } from "../About/getExperience";

const ease = [0.22, 1, 0.36, 1];

const Experience = () => {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader id="experience-title" title="Where I've worked">
          {formatExperienceDuration()} building production software, since
          November 2022, across analytics, enterprise and inventory platforms.
        </SectionHeader>

        <div className="timeline" ref={listRef}>
          <span className="timeline-rail" aria-hidden="true">
            <m.span className="timeline-rail-fill" style={{ scaleY: lineScale }} />
          </span>

          <ol className="timeline-list">
            {experienceEntries.map((item) => (
              <m.li
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ duration: 0.9, ease }}
              >
                <m.span
                  className={`timeline-marker ${item.current ? "is-current" : ""}`}
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                  transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.2 }}
                />
                <div className="timeline-when">
                  <p className="timeline-period">{item.period.replace(" — ", " to ")}</p>
                  <p className="timeline-company">{item.company}</p>
                  <p className="timeline-location">{item.location}</p>
                </div>
                <div className="timeline-what">
                  <h3 className="timeline-role">
                    {item.role}
                    {item.current && <span className="timeline-now">Now</span>}
                  </h3>
                  <p className="timeline-summary">{item.summary}</p>
                  <ul className="timeline-highlights">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="timeline-stack">{item.stack.join(", ")}</p>
                </div>
              </m.li>
            ))}

            <m.li
              className="timeline-item is-education"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="timeline-marker is-education" aria-hidden="true" />
              <div className="timeline-when">
                <p className="timeline-period">Graduated {educationEntry.graduated}</p>
                <p className="timeline-company">Education</p>
              </div>
              <div className="timeline-what">
                <h3 className="timeline-role">{educationEntry.degree}</h3>
                <p className="timeline-summary">{educationEntry.institution}</p>
              </div>
            </m.li>
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
