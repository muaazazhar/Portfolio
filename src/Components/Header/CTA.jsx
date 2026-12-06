import React from "react";
import CV from "../../assets/Resume.pdf";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";

function CTA() {
  return (
    <div className="hero-cta">
      <a href="#projects" className="btn btn-primary">
        See the work
        <FiArrowDownRight size={17} aria-hidden="true" />
      </a>
      <a href={CV} className="btn btn-secondary" target="_blank" rel="noreferrer">
        Open resume
        <FiArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}

export default CTA;
