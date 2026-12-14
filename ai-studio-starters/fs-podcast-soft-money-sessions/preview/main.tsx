// Static preview entry (no TanStack Start server). Uses hash routing: #/about, #/dashboard, etc.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  RouterProvider,
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import "../src/styles.css";
import { Route as Home } from "@/routes/index";
import { Route as About } from "@/routes/about";
import { Route as Episodes } from "@/routes/episodes";
import { Route as Sponsors } from "@/routes/sponsors";
import { Route as Contact } from "@/routes/contact";
import Dashboard from "@/dashboard/Dashboard";

const root = createRootRoute({ component: () => <Outlet /> });
const page = (path: string, c: unknown) =>
  createRoute({ getParentRoute: () => root, path, component: c as () => JSX.Element });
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
