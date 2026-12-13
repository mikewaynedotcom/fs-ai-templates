import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import body from "../template/body.html?raw";
import { initSite } from "../template/init";

export const Route = createFileRoute("/")({
  component: Index,
});

// The template's markup is rendered as-is, then its interactions start in the browser.
function Index() {
  useEffect(() => {
    const controller = new AbortController();
    const stop = initSite(controller.signal);
    return () => {
      controller.abort();
      stop();
    };
  }, []);

  return <div className="template-root" dangerouslySetInnerHTML={{ __html: body }} />;
}
