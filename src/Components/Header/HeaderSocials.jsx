import React from "react";

const LINKS = [
  { href: "https://github.com/muaazazhar/", label: "GitHub", external: true },
  { href: "https://www.linkedin.com/in/muaaz-azhar-664a771a2/", label: "LinkedIn", external: true },
  { href: "mailto:muaazazharbscs18@gmail.com", label: "Email" },
];

const HeaderSocials = () => (
  <ul className="hero-socials" aria-label="Elsewhere">
    {LINKS.map(({ href, label, external }) => (
      <li key={label}>
        <a
          href={href}
          className="text-link"
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {label}
        </a>
      </li>
    ))}
  </ul>
);

export default HeaderSocials;
