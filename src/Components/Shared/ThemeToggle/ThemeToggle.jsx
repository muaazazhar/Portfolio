import React from "react";
import "./themeToggle.css";
import { FiSun, FiMoon, FiMonitor } from "react-icons/fi";
import { useTheme } from "../../../context/ThemeContext";

const options = [
  { value: "light", label: "Light", Icon: FiSun },
  { value: "dark", label: "Dark", Icon: FiMoon },
  { value: "system", label: "System", Icon: FiMonitor },
];

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const activeIndex = Math.max(0, options.findIndex((o) => o.value === theme));

  return (
    <div
      className="theme-toggle"
      role="radiogroup"
      aria-label="Color theme"
      style={{ "--active": activeIndex }}
    >
      <span className="theme-toggle-thumb" aria-hidden="true" />
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          aria-label={`${label} theme`}
          title={`${label} theme`}
          className={`theme-toggle-btn ${theme === value ? "is-active" : ""}`}
          onClick={() => setTheme(value)}
        >
          <Icon size={14} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;
