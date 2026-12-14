// Static preview entry (no TanStack Start server). Uses hash routing: /#/about, /#/dashboard, etc.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  Outlet,
  RouterProvider,
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import "../src/styles.css";
import { Route as Home } from "@/routes/index";
import { Route as About } from "@/routes/about";
import { Route as Episodes } from "@/routes/episodes";
import { Route as Sponsors } from "@/routes/sponsors";
import { Route as Contact } from "@/routes/contact";
import Dashboard from "@/dashboard/Dashboard";

const root = createRootRoute({ component: () => <Outlet /> });
const page = (path: string, component: React.ComponentType) =>
  createRoute({ getParentRoute: () => root, path, component });
const tree = root.addChildren([
  page("/", Home.options.component as React.ComponentType),
  page("/about", About.options.component as React.ComponentType),
  page("/episodes", Episodes.options.component as React.ComponentType),
  page("/sponsors", Sponsors.options.component as React.ComponentType),
  page("/contact", Contact.options.component as React.ComponentType),
  page("/dashboard", Dashboard),
]);
const router = createRouter({ routeTree: tree, history: createHashHistory() });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
