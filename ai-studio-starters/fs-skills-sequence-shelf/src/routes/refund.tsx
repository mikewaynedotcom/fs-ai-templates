import { createFileRoute } from "@tanstack/react-router";
import { Refund } from "@/site/Plain";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/refund")({
  head: () => ({ meta: [{ title: `Refunds · ${BRAND.product}` }] }),
  component: Refund,
});
