import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

// HashRouter: refreshing any page (e.g. /#/8) always works on Render static hosting, no server rewrite needed.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><HashRouter><App /></HashRouter></React.StrictMode>
);
