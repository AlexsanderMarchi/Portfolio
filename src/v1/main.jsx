import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Home from "./pages/home";
import VersionSwitcher from "../shared/VersionSwitcher";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Home />
    <VersionSwitcher current="1.0" />
  </React.StrictMode>
);
