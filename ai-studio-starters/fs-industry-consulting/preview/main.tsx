// Static preview entry (no TanStack Start server). /#/dashboard shows the dashboard.
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles.css";
import Site from "@/site/Site";
import Dashboard from "@/dashboard/Dashboard";
import { BRAND } from "@/brand";

function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  const dash = hash.startsWith("#/dashboard") || hash === "#dashboard";
  useEffect(() => {
    document.title = dash ? `Dashboard · ${BRAND.name}` : BRAND.title;
  }, [dash]);
  return dash ? <Dashboard /> : <Site />;
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
