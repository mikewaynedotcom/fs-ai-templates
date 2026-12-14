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
  type RouteComponent,
} from "@tanstack/react-router";
import "../src/styles.css";
import Dashboard from "@/dashboard/Dashboard";
import { Route as Home } from "../src/routes/index";
import { Route as About } from "../src/routes/about";
import { Route as Episodes } from "../src/routes/episodes";
import { Route as Sponsors } from "../src/routes/sponsors";
import { Route as Contact } from "../src/routes/contact";

const root = createRootRoute({ component: () => <Outlet /> });
const page = (path: string, component: RouteComponent) =>
  createRoute({ getParentRoute: () => root, path, component });
const router = createRouter({
  history: createHashHistory(),
  routeTree: root.addChildren([
    page("/", Home.options.component as RouteComponent),
    page("/about", About.options.component as RouteComponent),
    page("/episodes", Episodes.options.component as RouteComponent),
    page("/sponsors", Sponsors.options.component as RouteComponent),
    page("/contact", Contact.options.component as RouteComponent),
    page("/dashboard", Dashboard),
  ]),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
