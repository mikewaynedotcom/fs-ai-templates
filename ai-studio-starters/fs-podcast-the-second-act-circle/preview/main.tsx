// Static preview: the five site pages and the dashboard with hash routing, no server.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import "../src/styles.css";
import { Route as Home } from "../src/routes/index";
import { Route as About } from "../src/routes/about";
import { Route as Episodes } from "../src/routes/episodes";
import { Route as Members } from "../src/routes/members";
import { Route as Contact } from "../src/routes/contact";
import Dashboard from "@/dashboard/Dashboard";

const root = createRootRoute({ component: () => <Outlet /> });
const page = (path: string, r: { options: { component?: unknown } }) =>
  createRoute({
    getParentRoute: () => root,
    path,
    component: r.options.component as () => React.ReactElement,
  });
const tree = root.addChildren([
  page("/", Home),
  page("/about", About),
  page("/episodes", Episodes),
  page("/members", Members),
  page("/contact", Contact),
  createRoute({ getParentRoute: () => root, path: "/dashboard", component: Dashboard }),
]);
const router = createRouter({ routeTree: tree, history: createHashHistory() });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
