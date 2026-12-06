import React from "react";
import * as m from "motion/react-m";
import "./skills.css";
import SectionHeader from "../Shared/SectionHeader/SectionHeader";
import { capabilityGroups } from "./constants";

const ease = [0.22, 1, 0.36, 1];

const Skills = () => (
  <section id="skills" className="section skills" aria-labelledby="skills-title">
    <div className="container">
      <SectionHeader id="skills-title" title="The stack I use">
        Tools I have shipped production work with, grouped by layer, with the
        core of each group set large.
      </SectionHeader>

      <div className="stack-groups">
        {capabilityGroups.map((group) => (
          <m.article
            key={group.id}
            className="stack-group"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          >
            <div className="stack-group-head">
              <h3 className="stack-group-title">{group.title}</h3>
              <p className="stack-group-desc">{group.description}</p>
            </div>
            <div>
              <ul className="stack-primary">
                {group.primary.map((item, i) => (
                  <m.li
                    key={item}
                    variants={{
                      hidden: { x: -60, opacity: 0 },
                      shown: { x: 0, opacity: 1, transition: { duration: 0.8, ease, delay: i * 0.06 } },
                    }}
                  >
                    {item}
                  </m.li>
                ))}
              </ul>
              <m.ul
                className="stack-supporting"
                variants={{
                  hidden: { opacity: 0 },
                  shown: { opacity: 1, transition: { duration: 0.8, delay: 0.35 } },
                }}
              >
                {group.supporting.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </m.ul>
            </div>
          </m.article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
