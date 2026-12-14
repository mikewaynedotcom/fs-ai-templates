import { createFileRoute } from "@tanstack/react-router";
import Home from "@/site/pages/Home";

// Page 1 of 5: Home. Title and description come from src/brand.ts via __root.tsx.
export const Route = createFileRoute("/")({
  component: Home,
});
