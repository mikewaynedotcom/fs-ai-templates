import { createFileRoute } from "@tanstack/react-router";
import Book from "@/site/pages/Book";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/book")({
  head: () => ({ meta: [{ title: `Book · ${BRAND.name}` }] }),
  component: Book,
});
