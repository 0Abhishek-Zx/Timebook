import React from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App.jsx";

import "./styles/global.css";
import "./styles/layout.css";
import "./styles/timeline.css";
import "./styles/editor.css";

const root = createRoot(document.getElementById("react-container"));

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);