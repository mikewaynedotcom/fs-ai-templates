import { createFileRoute } from "@tanstack/react-router";
import Site from "@/site/Site";

// The public website. Title and description come from src/brand.ts via __root.tsx.
export const Route = createFileRoute("/")({
  component: Site,
});
