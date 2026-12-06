import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import "./lightbox.css";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const ease = [0.22, 1, 0.36, 1];

const Lightbox = ({ images, startIndex, title, onClose }) => {
  const [[index, dir], setState] = useState([startIndex, 0]);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const go = (delta) => setState(([i]) => [(i + delta + images.length) % images.length, delta]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "ArrowLeft") setState(([i]) => [(i - 1 + images.length) % images.length, -1]);
      if (e.key === "ArrowRight") setState(([i]) => [(i + 1) % images.length, 1]);
      // Keep Tab focus inside the dialog.
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      previousActive?.focus?.();
    };
  }, [images.length]);

  const current = images[index];

  return (
    <m.div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title || "Project"} screenshots`}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="lightbox-top" onClick={(e) => e.stopPropagation()}>
        <p className="lightbox-title">
          {title} <span className="lightbox-counter">{index + 1} of {images.length}</span>
        </p>
        <button ref={closeBtnRef} type="button" className="lightbox-btn" onClick={onClose} aria-label="Close">
          <FiX size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox-stage">
        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-btn lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous screenshot"
          >
            <FiChevronLeft size={22} aria-hidden="true" />
          </button>
        )}

        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <m.figure
            key={index}
            className="lightbox-figure"
            onClick={(e) => e.stopPropagation()}
            custom={dir}
            initial={{ opacity: 0, x: dir * 80, scale: dir === 0 ? 0.94 : 1 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.45, ease }}
            drag={images.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <img src={current.src} alt={current.caption} draggable="false" />
            {current.caption && <figcaption>{current.caption}</figcaption>}
          </m.figure>
        </AnimatePresence>

        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-btn lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next screenshot"
          >
            <FiChevronRight size={22} aria-hidden="true" />
          </button>
        )}
      </div>
    </m.div>
  );
};

export default Lightbox;
