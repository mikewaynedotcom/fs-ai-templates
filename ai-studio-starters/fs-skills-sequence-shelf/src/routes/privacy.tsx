import { createFileRoute } from "@tanstack/react-router";
import { Privacy } from "@/site/Plain";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: `Privacy · ${BRAND.product}` }] }),
  component: Privacy,
});
