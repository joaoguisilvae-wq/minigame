import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import BackgroundParticles from "./components/BackgroundParticles.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BackgroundParticles />
    <div className="site-content">
      <App />
    </div>
  </StrictMode>,
);
