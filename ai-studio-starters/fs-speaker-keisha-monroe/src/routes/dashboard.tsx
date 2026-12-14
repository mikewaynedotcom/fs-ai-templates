import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/dashboard/Dashboard";
import { BRAND } from "@/brand";

// The booking-inquiries dashboard. Set STAFF_PASSCODE in AI Studio secrets before going live.
export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [{ title: `Bookings · ${BRAND.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: Dashboard,
});
