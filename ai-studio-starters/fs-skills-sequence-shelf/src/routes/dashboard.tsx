import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/dashboard/Dashboard";
import { BRAND } from "@/brand";

// The buyers dashboard. Set STAFF_PASSCODE in AI Studio secrets before going live.
export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [{ title: `Buyers · ${BRAND.product}` }, { name: "robots", content: "noindex" }],
  }),
  component: Dashboard,
});
