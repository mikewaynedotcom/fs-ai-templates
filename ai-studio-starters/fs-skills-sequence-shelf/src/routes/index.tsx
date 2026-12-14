import { createFileRoute } from "@tanstack/react-router";
import SalesPage from "@/site/SalesPage";

// The sales page. Title and description come from src/brand.ts via __root.tsx.
export const Route = createFileRoute("/")({
  component: SalesPage,
});
