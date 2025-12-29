import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "react-query";
import queryClient from "./utils/queryClient";

// importing the router-driven app now instead of a single page
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
