// Static preview entry (no TanStack Start server). Hash routes: #/, #/about, #/talks, #/media, #/book, #/dashboard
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
import Home from "@/site/pages/Home";
import About from "@/site/pages/About";
import Talks from "@/site/pages/Talks";
import MediaKit from "@/site/pages/MediaKit";
import Book from "@/site/pages/Book";
import Dashboard from "@/dashboard/Dashboard";
import { BRAND } from "@/brand";

document.title = BRAND.title;
const root = createRootRoute({ component: () => <Outlet /> });
const mk = (path: string, component: () => React.ReactNode) =>
  createRoute({ getParentRoute: () => root, path, component });
const tree = root.addChildren([
  mk("/", Home),
  mk("/about", About),
  mk("/talks", Talks),
  mk("/media", MediaKit),
  mk("/book", Book),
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
