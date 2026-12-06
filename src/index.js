import React from "react";
import ReactDOM from "react-dom/client";
import { LazyMotion, MotionConfig } from "motion/react";
import "@fontsource-variable/archivo/wdth.css";
import "./index.css";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";

const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      {/* reducedMotion="user": transforms are skipped when the OS asks for reduced motion. */}
      <MotionConfig reducedMotion="user">
        <LazyMotion features={loadFeatures} strict>
          <App />
        </LazyMotion>
      </MotionConfig>
    </ThemeProvider>
  </React.StrictMode>
);
