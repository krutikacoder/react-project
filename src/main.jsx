/* import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import UserProvider from "./context/UserContext";
import "./Page.css";

const rootElement = document.getElementById("root");

createRoot(rootElement).render(
  <StrictMode>
    <UserProvider>
      <App />
    </UserProvider>
  </StrictMode>
); */


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import UserProvider from "./context/UserContext";
import "./Page.css";

// 👉 React Query imports
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const rootElement = document.getElementById("root");

createRoot(rootElement).render(
  <StrictMode>
    {/* Here React Query is enabled for whole app */}
    <QueryClientProvider client={queryClient}>
      {/* Here User context is provided globally */}
      <UserProvider>
        <App />
      </UserProvider>
    </QueryClientProvider>
  </StrictMode>
);
