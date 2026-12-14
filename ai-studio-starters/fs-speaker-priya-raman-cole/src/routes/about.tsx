import { createFileRoute } from "@tanstack/react-router";
import About from "@/site/pages/About";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});
