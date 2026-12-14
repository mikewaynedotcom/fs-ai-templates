// Static preview entry (no TanStack Start server). Uses hash routing: /#/about, /#/dashboard.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  Outlet,
  RouterProvider,
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  type RouteComponent,
} from "@tanstack/react-router";
import "../src/styles.css";
import Dashboard from "@/dashboard/Dashboard";
import { Route as Home } from "../src/routes/index";
import { Route as About } from "../src/routes/about";
import { Route as Episodes } from "../src/routes/episodes";
import { Route as Community } from "../src/routes/community";
import { Route as Contact } from "../src/routes/contact";

const root = createRootRoute({ component: () => <Outlet /> });
const page = (path: string, c: unknown) =>
  createRoute({ getParentRoute: () => root, path, component: c as RouteComponent });
const tree = root.addChildren([
  page("/", Home.options.component),
  page("/about", About.options.component),
  page("/episodes", Episodes.options.component),
  page("/community", Community.options.component),
  page("/contact", Contact.options.component),
  page("/dashboard", Dashboard),
]);
const router = createRouter({ routeTree: tree, history: createHashHistory() });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
