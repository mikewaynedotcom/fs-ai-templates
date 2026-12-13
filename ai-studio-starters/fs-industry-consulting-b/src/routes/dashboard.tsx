import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/dashboard/Dashboard";
import { BRAND } from "@/brand";

// The staff dashboard. Set STAFF_PASSCODE in AI Studio secrets before going live.
export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [{ title: `Dashboard · ${BRAND.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: Dashboard,
});
