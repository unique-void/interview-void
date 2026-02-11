import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.jsx";   // main App component
import "./index.css";          // optional — your global styles

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
