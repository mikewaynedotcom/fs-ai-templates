import { createFileRoute } from "@tanstack/react-router";
import { Thanks } from "@/site/Plain";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/thanks")({
  head: () => ({
    meta: [{ title: `Welcome · ${BRAND.product}` }, { name: "robots", content: "noindex" }],
  }),
  component: Thanks,
});
