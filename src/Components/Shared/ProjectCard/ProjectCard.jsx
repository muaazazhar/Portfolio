import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import "./projectCard.css";
import { FiCheck, FiCopy, FiExternalLink, FiGithub, FiMaximize2, FiPause, FiPlay } from "react-icons/fi";
import Lightbox from "../Lightbox/Lightbox";

const ease = [0.22, 1, 0.36, 1];
const SLIDE_MS = 5000;

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? "100%" : "-100%" }),
  center: { x: "0%" },
  exit: (dir) => ({ x: dir > 0 ? "-100%" : "100%" }),
};

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "demo", label: "Demo accounts" },
];

const splitFeature = (feature) => {
  const [prefix, ...rest] = feature.split(" — ");
  return rest.length ? { prefix, rest: rest.join(" — ") } : { prefix: null, rest: feature };
};

const ProjectCard = ({ project }) => {
  const [[activeShotIdx, slideDir], setShot] = useState([0, 1]);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const stageRef = useRef(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const tabRefs = useRef([]);
  const articleRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Scroll-scrubbed entrance from the left: progress 0 when the case's top meets the
  // viewport bottom, 1 when it reaches 35% from the top. Header leads, stage trails.
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ["start end", "start 0.35"] });
  const travel = typeof window !== "undefined" && window.innerWidth < 700 ? -45 : -28;
  const headerX = useTransform(scrollYProgress, [0, 0.65], [`${travel}vw`, "0vw"]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const stageX = useTransform(scrollYProgress, [0.15, 1], [`${travel * 1.4}vw`, "0vw"]);
  const stageRotate = useTransform(scrollYProgress, [0.15, 1], [-3, 0]);
  const stageOpacity = useTransform(scrollYProgress, [0.15, 0.7], [0, 1]);
  const enter = (style) => (reduceMotion ? undefined : style);
  const stageInView = useInView(stageRef, { amount: 0.4 });

  const {
    id,
    category,
    deviceType,
    previewHost,
    name,
    tagline,
    stack,
    description,
    features,
    techStack,
    links,
    demoNote,
    demoAccounts,
    screenshots,
    liveNote,
  } = project;

  const isMobile = deviceType === "mobile";
  const activeShot = screenshots[activeShotIdx] || screenshots[0];

  const showShot = (next) =>
    setShot(([current]) => [(next + screenshots.length) % screenshots.length, next >= current ? 1 : -1]);

  // Autoplay: only while visible, not hovered/focused, not paused, no lightbox, motion allowed.
  const autoplay =
    !reduceMotion && stageInView && !hoverPaused && !userPaused && lightboxIndex === null && screenshots.length > 1;

  useEffect(() => {
    if (!autoplay) return undefined;
    const timer = setTimeout(
      () => setShot(([current]) => [(current + 1) % screenshots.length, 1]),
      SLIDE_MS
    );
    return () => clearTimeout(timer);
  }, [autoplay, activeShotIdx, screenshots.length]);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1600);
    } catch {
      // Clipboard API unavailable (insecure context or permission denied); the value stays visible to copy by hand.
    }
  };

  const handleTabKey = (e, index) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + TABS.length) % TABS.length;
    setActiveTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  const shotImage = (
    <AnimatePresence initial={false} custom={slideDir}>
      <m.img
        key={activeShot.src}
        src={activeShot.src}
        alt={activeShot.caption}
        className="case-shot-img"
        loading="lazy"
        decoding="async"
        custom={slideDir}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
    </AnimatePresence>
  );

  return (
    <article
      ref={articleRef}
      id={`project-${id}`}
      className={`case ${isMobile ? "is-mobile" : ""}`}
      aria-labelledby={`${id}-name`}
    >
      <m.header className="case-header" style={enter({ x: headerX, opacity: headerOpacity })}>
        <div>
          <p className="case-category">{category}</p>
          <h3 id={`${id}-name`} className="case-name">{name}</h3>
          <p className="case-tagline">{tagline}</p>
        </div>
        <div className="case-actions">
          {links.liveDemo && (
            <a href={links.liveDemo} target="_blank" rel="noreferrer" className="btn btn-primary">
              Open live demo
              <FiExternalLink size={15} aria-hidden="true" />
            </a>
          )}
          {links.frontendRepo && (
            <a href={links.frontendRepo} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <FiGithub size={15} aria-hidden="true" />
              Frontend code
            </a>
          )}
          {links.backendRepo && (
            <a href={links.backendRepo} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <FiGithub size={15} aria-hidden="true" />
              Backend code
            </a>
          )}
        </div>
      </m.header>

      <m.div
        ref={stageRef}
        className="case-stage"
        style={enter({ x: stageX, rotate: stageRotate, opacity: stageOpacity })}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHoverPaused(false);
        }}
      >
        <div className="case-frame-wrap">
          {isMobile ? (
            <div className="phone-frame">
              <button
                type="button"
                className="case-shot-btn"
                onClick={() => setLightboxIndex(activeShotIdx)}
                aria-label={`Enlarge screenshot: ${activeShot.caption}`}
              >
                {shotImage}
              </button>
            </div>
          ) : (
            <div className="browser-frame">
              <div className="browser-chrome" aria-hidden="true">
                <span className="browser-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="browser-url">{previewHost}</span>
              </div>
              <button
                type="button"
                className="case-shot-btn"
                onClick={() => setLightboxIndex(activeShotIdx)}
                aria-label={`Enlarge screenshot: ${activeShot.caption}`}
              >
                {shotImage}
              </button>
            </div>
          )}
        </div>

        <div className="case-gallery">
          <div className="case-caption-row">
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={activeShot.caption}
                className="case-caption"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {activeShot.caption}
              </m.p>
            </AnimatePresence>
            <div className="case-gallery-controls">
              <button type="button" className="case-expand" onClick={() => setLightboxIndex(activeShotIdx)}>
                <FiMaximize2 size={14} aria-hidden="true" />
                Enlarge
              </button>
              {!reduceMotion && screenshots.length > 1 && (
                <button
                  type="button"
                  className="case-expand"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-pressed={userPaused}
                >
                  {userPaused ? <FiPlay size={14} aria-hidden="true" /> : <FiPause size={14} aria-hidden="true" />}
                  {userPaused ? "Play slideshow" : "Pause slideshow"}
                </button>
              )}
            </div>
          </div>

          <ul className="case-thumbs" aria-label={`${name} screenshots`}>
            {screenshots.map((shot, i) => (
              <li key={shot.caption}>
                <button
                  type="button"
                  aria-pressed={i === activeShotIdx}
                  aria-label={`Show screenshot: ${shot.caption}`}
                  className={`case-thumb ${i === activeShotIdx ? "is-active" : ""}`}
                  onClick={() => showShot(i)}
                >
                  <img src={shot.src} alt="" loading="lazy" decoding="async" />
                  {i === activeShotIdx && autoplay && (
                    <span
                      className="case-thumb-progress"
                      style={{ animationDuration: `${SLIDE_MS}ms` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <p className="case-stack">
            <span className="case-stack-label">Built with</span> {stack}
          </p>
        </div>
      </m.div>

      <div className="case-details">
        <div className="case-tablist" role="tablist" aria-label={`${name} details`}>
          {TABS.map((tab, i) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => (tabRefs.current[i] = el)}
                id={`${id}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${id}-tabpanel`}
                tabIndex={selected ? 0 : -1}
                className={`case-tab ${selected ? "is-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKey(e, i)}
              >
                {tab.id === "demo" ? `${tab.label} (${demoAccounts.length})` : tab.label}
                {selected && <m.span layoutId={`${id}-tab-line`} className="case-tab-line" />}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={activeTab}
            id={`${id}-tabpanel`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${activeTab}`}
            tabIndex={0}
            className="case-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease }}
          >
            {activeTab === "overview" && (
              <div className="case-overview">
                <div className="case-narrative">
                  {description.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                  {liveNote && <p className="case-note">{liveNote}</p>}
                </div>
                <ul className="case-features">
                  {features.map((feature) => {
                    const { prefix, rest } = splitFeature(feature);
                    return (
                      <li key={feature}>
                        {prefix && <strong>{prefix}</strong>}
                        <span>{rest}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {activeTab === "architecture" && (
              <dl className="case-tech">
                {techStack.map((row) => (
                  <div key={row.label} className="case-tech-row">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {activeTab === "demo" && (
              <div className="case-demo">
                {demoNote && <p className="case-note">{demoNote}</p>}
                <div className="demo-table-wrap">
                  <table className="demo-table">
                    <thead>
                      <tr>
                        <th scope="col">Role</th>
                        <th scope="col">Email</th>
                        <th scope="col">Password</th>
                        <th scope="col">Opens</th>
                      </tr>
                    </thead>
                    <tbody>
                      {demoAccounts.map((account) => {
                        const emailKey = `${id}-${account.email}-email`;
                        const passKey = `${id}-${account.email}-pass`;
                        return (
                          <tr key={account.email}>
                            <th scope="row">{account.role}</th>
                            <td>
                              <span className="demo-copy">
                                <code>{account.email}</code>
                                <button
                                  type="button"
                                  className="copy-btn"
                                  onClick={() => handleCopy(account.email, emailKey)}
                                  aria-label={`Copy email for ${account.role}`}
                                >
                                  {copiedKey === emailKey ? <FiCheck size={13} aria-hidden="true" /> : <FiCopy size={13} aria-hidden="true" />}
                                </button>
                              </span>
                            </td>
                            <td>
                              <span className="demo-copy">
                                <code>{account.password}</code>
                                <button
                                  type="button"
                                  className="copy-btn"
                                  onClick={() => handleCopy(account.password, passKey)}
                                  aria-label={`Copy password for ${account.role}`}
                                >
                                  {copiedKey === passKey ? <FiCheck size={13} aria-hidden="true" /> : <FiCopy size={13} aria-hidden="true" />}
                                </button>
                              </span>
                            </td>
                            <td className="demo-access">{account.access}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="sr-only" aria-live="polite">
                  {copiedKey ? "Copied to clipboard" : ""}
                </p>
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={screenshots}
          startIndex={lightboxIndex}
          title={name}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </article>
  );
};

export default ProjectCard;
