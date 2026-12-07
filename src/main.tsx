import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { FavoritesProvider } from "./lib/favorites";
import { ContactProvider } from "./lib/contact";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <ContactProvider>
          <App />
        </ContactProvider>
      </FavoritesProvider>
    </BrowserRouter>
  </React.StrictMode>
);
