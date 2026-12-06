import React from "react";
import * as m from "motion/react-m";
import "./sectionHeader.css";

const ease = [0.22, 1, 0.36, 1];

const SectionHeader = ({ id, title, children }) => {
  const words = title.split(" ");
  return (
    <m.div
      className="section-header"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      <h2 id={id} className="section-title">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {words.map((word, i) => (
            <span key={i} className="section-title-mask">
              <m.span
                className="section-title-word"
                variants={{
                  hidden: { y: "105%" },
                  shown: { y: "0%", transition: { duration: 0.9, ease, delay: i * 0.07 } },
                }}
              >
                {word}
              </m.span>
            </span>
          ))}
        </span>
      </h2>
      {children && (
        <m.p
          className="section-lead"
          variants={{
            hidden: { opacity: 0 },
            shown: { opacity: 1, transition: { duration: 0.8, delay: 0.3 } },
          }}
        >
          {children}
        </m.p>
      )}
      <m.span
        className="section-header-rule"
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          shown: { scaleX: 1, transition: { duration: 1.2, ease } },
        }}
      />
    </m.div>
  );
};

export default SectionHeader;
