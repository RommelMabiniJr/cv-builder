import React from "react";
import ReactDOM from "react-dom/client";

import App from "./app/App";

// Foundation
import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/globals.css";

// Application styles
import "./styles/layout.css";
import "./styles/editor.css";
import "./styles/preview.css";

// Resume templates
import "./features/resume-preview/templates/modern.css";
import "./features/resume-preview/templates/classic.css";
import "./features/resume-preview/templates/minimal.css";

// PDF print style
import "./styles/print.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
