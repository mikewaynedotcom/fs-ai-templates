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
import Dashboard from "@/dashboard/Dashboard";
import { Route as Home } from "@/routes/index";
import { Route as About } from "@/routes/about";
import { Route as Episodes } from "@/routes/episodes";
import { Route as Sponsors } from "@/routes/sponsors";
import { Route as Contact } from "@/routes/contact";

const root = createRootRoute({ component: Outlet });
const page = (path: string, component: unknown) =>
  createRoute({ getParentRoute: () => root, path, component: component as () => JSX.Element });
const tree = root.addChildren([
  page("/", Home.options.component),
  page("/about", About.options.component),
  page("/episodes", Episodes.options.component),
  page("/sponsors", Sponsors.options.component),
  page("/contact", Contact.options.component),
  page("/dashboard", Dashboard),
]);
const router = createRouter({ routeTree: tree, history: createHashHistory() });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
