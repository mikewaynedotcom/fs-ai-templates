import { createFileRoute } from "@tanstack/react-router";
import Talks from "@/site/pages/Talks";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/talks")({
  head: () => ({ meta: [{ title: `Talks · ${BRAND.name}` }] }),
  component: Talks,
});
