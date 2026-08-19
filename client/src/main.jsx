import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { AppProvider } from "./context/AppContext";
import { ServicesProvider } from "./context/ServicesContext";
import { ErrorBoundary } from "./components/AppUtilities";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <ServicesProvider>
          <AppProvider>
            <App />
          </AppProvider>
        </ServicesProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
);
