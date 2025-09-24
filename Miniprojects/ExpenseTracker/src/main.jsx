// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ExpenseProvider } from "./context/ExpenseContext";
import ErrorBoundary from "./components/ErrorBoundary";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ExpenseProvider>
        <App />
      </ExpenseProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
