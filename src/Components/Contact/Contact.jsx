import React, { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import "./contact.css";
import emailjs from "emailjs-com";
import SectionHeader from "../Shared/SectionHeader/SectionHeader";
import { contactOptions } from "./contactData";
import { buildPortfolioEmailPayload } from "./emailTemplate";
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from "react-icons/fi";

const ease = [0.22, 1, 0.36, 1];

const BUTTON_STATES = {
  idle: { label: "Send message", Icon: FiSend },
  sending: { label: "Sending…", Icon: null },
  sent: { label: "Sent", Icon: FiCheck },
};

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState(null);
  const [phase, setPhase] = useState("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API unavailable; the address stays visible to copy by hand.
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phase === "sending") return;

    const formElement = form.current;
    const formData = new FormData(formElement);
    const payload = buildPortfolioEmailPayload({
      name: formData.get("name")?.toString().trim(),
      email: formData.get("email")?.toString().trim(),
      message: formData.get("message")?.toString().trim(),
    });

    setPhase("sending");
    setStatus(null);

    try {
      // EmailJS public key: designed to ship in client code; abuse is limited by the EmailJS dashboard allow-list.
      await emailjs.send("service_fc2c6a6", "template_vdtewlt", payload, "xrpZ-SvW5_nyOWus5");
      setStatus({ type: "success", text: "Message sent. I'll reply to the email you gave." });
      formElement?.reset();
      setPhase("sent");
      setTimeout(() => setPhase("idle"), 2600);
    } catch (error) {
      console.error("Email submission failed:", error);
      setStatus({
        type: "error",
        text: "The message didn't send. Email me directly at the address on the left, or use WhatsApp.",
      });
      setPhase("idle");
    }
  };

  const { label, Icon } = BUTTON_STATES[phase];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader id="contact-title" title="Let's build something">
          Have a product to build or a full-stack role to discuss? Send a note
          here or reach me directly.
        </SectionHeader>

        <div className="contact-layout">
          <ul className="contact-channels">
            {contactOptions.map(({ icon: ChannelIcon, title, value, note, link, linkLabel }) => (
              <li className="contact-channel" key={title}>
                <ChannelIcon size={20} aria-hidden="true" className="contact-channel-icon" />
                <div>
                  <h3 className="contact-channel-title">{title}</h3>
                  <p className="contact-channel-value">{value}</p>
                  {note ? (
                    <div className="contact-channel-actions">
                      <button type="button" className="text-link" onClick={() => handleCopyEmail(value)}>
                        {copiedEmail ? <FiCheck size={14} aria-hidden="true" /> : <FiCopy size={14} aria-hidden="true" />}
                        {copiedEmail ? "Copied" : "Copy address"}
                      </button>
                      <a href={`mailto:${value}`} className="text-link">
                        Open mail app
                        <FiArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <a href={link} target="_blank" rel="noreferrer" className="text-link">
                      {linkLabel}
                      <FiArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <form ref={form} onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-row">
              <div className="field">
                <input id="contact-name" type="text" name="name" placeholder=" " required autoComplete="name" />
                <label htmlFor="contact-name">Your name</label>
                <span className="field-line" aria-hidden="true" />
              </div>
              <div className="field">
                <input id="contact-email" type="email" name="email" placeholder=" " required autoComplete="email" />
                <label htmlFor="contact-email">Email address</label>
                <span className="field-line" aria-hidden="true" />
              </div>
            </div>
            <div className="field">
              <textarea id="contact-message" name="message" rows="5" placeholder=" " required />
              <label htmlFor="contact-message">What are you working on?</label>
              <span className="field-line" aria-hidden="true" />
            </div>

            <div className="contact-form-footer">
              <button
                type="submit"
                className={`btn btn-primary contact-submit is-${phase}`}
                disabled={phase === "sending"}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={phase}
                    className="contact-submit-inner"
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.25, ease }}
                  >
                    {phase === "sending" && <span className="contact-spinner" aria-hidden="true" />}
                    {label}
                    {Icon && <Icon size={15} aria-hidden="true" />}
                  </m.span>
                </AnimatePresence>
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`contact-status ${status ? `is-${status.type}` : ""}`}
            >
              {status?.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
