import React, { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import "./about.css";
import SectionHeader from "../Shared/SectionHeader/SectionHeader";
import { aboutParagraphs, engineeringPrinciples } from "./constants";
import Portrait from "../../assets/portrait.jpg";

const ease = [0.22, 1, 0.36, 1];

const About = () => {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader id="about-title" title="How I work" />

        <div className="about-layout">
          <m.figure
            ref={frameRef}
            className="about-portrait"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.2, ease }}
          >
            <m.img
              src={Portrait}
              alt="Muaaz Azhar"
              width="820"
              height="1230"
              loading="lazy"
              decoding="async"
              style={reduceMotion ? undefined : { y: imageY }}
            />
          </m.figure>

          <div className="about-text">
            {aboutParagraphs.map((paragraph, i) => (
              <p key={paragraph.slice(0, 32)} className={i === 0 ? "about-intro" : "about-paragraph"}>
                {paragraph}
              </p>
            ))}
            <p className="about-paragraph">
              I also build{" "}
              <a href="https://sparquill.com/" className="text-link">Sparquill</a>, software for online
              sellers, starting with free{" "}
              <a href="https://tools.sparquill.com/" className="text-link">marketplace fee calculators</a>.
            </p>

            <ul className="about-principles">
              {engineeringPrinciples.map((item, i) => (
                <m.li
                  key={item.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, ease, delay: i * 0.08 }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </m.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
