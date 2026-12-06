import React, { useEffect, useState } from "react";
import { AnimatePresence, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import "./navbar.css";
import { FiArrowUpRight } from "react-icons/fi";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import CV from "../../../assets/Resume.pdf";

const NAV_ITEMS = [
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1];

const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const media = window.matchMedia("(min-width: 901px)");
    const onResize = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
      <m.span className="site-nav-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="container site-nav-inner">
        <a href="#home" className="site-nav-brand" onClick={() => handleLinkClick("home")}>
          <span className="site-nav-mark" aria-hidden="true" />
          Muaaz Azhar
        </a>

        <nav className="site-nav-links" aria-label="Primary">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => handleLinkClick(id)}
                className={`site-nav-link ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {isActive && (
                  <m.span
                    layoutId="nav-indicator"
                    className="site-nav-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="site-nav-link-label">{label}</span>
              </a>
            );
          })}
        </nav>

        <div className="site-nav-actions">
          <ThemeToggle />
          <a href={CV} target="_blank" rel="noreferrer" className="btn btn-secondary site-nav-resume">
            Resume
            <FiArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="site-nav-burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="site-nav-burger-line" />
            <span className="site-nav-burger-line" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
          >
            <nav aria-label="Mobile" className="container mobile-menu-links">
              {NAV_ITEMS.map(({ id, label }, i) => (
                <m.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => handleLinkClick(id)}
                  className={`mobile-menu-link ${activeId === id ? "is-active" : ""}`}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { delay: 0.18 + i * 0.06, duration: 0.6, ease } }}
                  exit={{ y: 20, opacity: 0, transition: { duration: 0.2 } }}
                >
                  {label}
                </m.a>
              ))}
              <m.div
                className="mobile-menu-footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.5 } }}
                exit={{ opacity: 0 }}
              >
                <ThemeToggle />
                <a
                  href={CV}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  Resume
                  <FiArrowUpRight size={16} aria-hidden="true" />
                </a>
              </m.div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
