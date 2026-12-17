import React from "react";
import * as m from "motion/react-m";
import "./footer.css";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";

const LINKS = [
  { href: "https://sparquill.com/", label: "Sparquill" },
  { href: "https://github.com/muaazazhar/", label: "GitHub" },
  { href: "https://www.linkedin.com/in/muaaz-azhar-664a771a2/", label: "LinkedIn" },
  { href: "https://www.facebook.com/Mianmuaaz.azhar", label: "Facebook" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <a href="mailto:muaazazharbscs18@gmail.com" className="site-footer-mail">
          <m.span
            initial={{ x: "-12%", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="site-footer-mail-text"
          >
            muaazazharbscs18@gmail.com
          </m.span>
          <FiArrowUpRight className="site-footer-mail-icon" aria-hidden="true" />
        </a>

        <div className="site-footer-bottom">
          <p>&copy; {year} Muaaz Azhar, Lahore</p>
          <ul className="site-footer-links">
            {LINKS.map(({ href, label }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="text-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#home" className="text-link">
            Back to top
            <FiArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
