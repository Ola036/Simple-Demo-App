// main.tsx — Entry point for the CircleCI Demo App
// This file mounts the React app into the HTML page.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Find the root <div id="root"> in index.html and render the App into it
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
