import React, { useEffect, useState } from "react";
import { AnimatePresence, useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";
import "./projects.css";
import ProjectCard from "../Shared/ProjectCard/ProjectCard";
import SectionHeader from "../Shared/SectionHeader/SectionHeader";
import { projects } from "./constants";
import { FiArrowDownRight } from "react-icons/fi";

const useFinePointer = () => {
  const query = "(hover: hover) and (pointer: fine)";
  const [fine, setFine] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (e) => setFine(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return fine;
};

const ProjectIndex = () => {
  const finePointer = useFinePointer();
  const [hovered, setHovered] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });

  const handleMove = (e) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  const preview = hovered !== null ? projects[hovered] : null;

  return (
    <div className="project-index" onMouseMove={finePointer ? handleMove : undefined}>
      <ul className="project-index-list">
        {projects.map((project, i) => (
          <m.li
            key={project.id}
            initial={{ x: "-18vw", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.09 }}
          >
            <a
              href={`#project-${project.id}`}
              className={`project-index-row ${hovered !== null && hovered !== i ? "is-dimmed" : ""}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="project-index-name">{project.name}</span>
              <span className="project-index-tagline">{project.tagline}</span>
              <span className="project-index-kind">
                {project.deviceType === "mobile" ? "Mobile app" : "Web platform"}
              </span>
              <FiArrowDownRight className="project-index-arrow" size={22} aria-hidden="true" />
            </a>
          </m.li>
        ))}
      </ul>

      {finePointer && (
        <m.div className="project-index-preview" style={{ x: springX, y: springY }} aria-hidden="true">
          <AnimatePresence>
            {preview && (
              <m.img
                key={preview.id}
                src={preview.screenshots[0].src}
                alt=""
                className={`project-index-preview-img ${preview.deviceType === "mobile" ? "is-mobile" : ""}`}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 3 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </AnimatePresence>
        </m.div>
      )}
    </div>
  );
};

const Projects = () => (
  <section id="projects" className="section projects" aria-labelledby="projects-title">
    <div className="container">
      <SectionHeader id="projects-title" title="Selected work">
        Four products I designed and built end to end, from the database schema
        to the last screen. Each one is live or has its source public.
      </SectionHeader>

      <ProjectIndex />

      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
