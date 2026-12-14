import { createFileRoute } from "@tanstack/react-router";
import MediaKit from "@/site/pages/MediaKit";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/media")({
  head: () => ({ meta: [{ title: `Media kit · ${BRAND.name}` }] }),
  component: MediaKit,
});
