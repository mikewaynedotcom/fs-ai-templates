// Static preview entry (no TanStack Start server). Uses hash URLs: #/about, #/episodes,
// #/work-with-me, #/contact and #/dashboard.
import { StrictMode, type ComponentType } from "react";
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
import { Route as Home } from "../src/routes/index";
import { Route as About } from "../src/routes/about";
import { Route as Episodes } from "../src/routes/episodes";
import { Route as WorkWithMe } from "../src/routes/work-with-me";
import { Route as Contact } from "../src/routes/contact";

const root = createRootRoute({ component: () => <Outlet /> });
const page = (path: string, component: ComponentType) =>
  createRoute({ getParentRoute: () => root, path, component });
const router = createRouter({
  history: createHashHistory(),
  routeTree: root.addChildren([
    page("/", Home.options.component as ComponentType),
    page("/about", About.options.component as ComponentType),
    page("/episodes", Episodes.options.component as ComponentType),
    page("/work-with-me", WorkWithMe.options.component as ComponentType),
    page("/contact", Contact.options.component as ComponentType),
    page("/dashboard", Dashboard),
  ]),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
