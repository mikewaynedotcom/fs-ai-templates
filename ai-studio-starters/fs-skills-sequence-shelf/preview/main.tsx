// Static preview entry (no TanStack Start server).
// Hash routes: #/, #/thanks, #/terms, #/privacy, #/refund, #/dashboard
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  RouterProvider,
  createRouter,
  createRootRoute,
  createRoute,
  createHashHistory,
  Outlet,
} from "@tanstack/react-router";
import "../src/styles.css";
import SalesPage from "@/site/SalesPage";
import { Privacy, Refund, Terms, Thanks } from "@/site/Plain";
import Dashboard from "@/dashboard/Dashboard";
import { BRAND } from "@/brand";

document.title = BRAND.title;
const root = createRootRoute({ component: () => <Outlet /> });
const mk = (path: string, component: () => React.ReactNode) =>
  createRoute({ getParentRoute: () => root, path, component });
const tree = root.addChildren([
  mk("/", SalesPage),
  mk("/thanks", Thanks),
  mk("/terms", Terms),
  mk("/privacy", Privacy),
  mk("/refund", Refund),
  mk("/dashboard", Dashboard),
]);
const router = createRouter({
  routeTree: tree,
  history: createHashHistory(),
  scrollRestoration: true,
});
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
