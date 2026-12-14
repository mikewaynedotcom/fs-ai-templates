import { createFileRoute } from "@tanstack/react-router";
import { Terms } from "@/site/Plain";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: `Terms · ${BRAND.product}` }] }),
  component: Terms,
});
