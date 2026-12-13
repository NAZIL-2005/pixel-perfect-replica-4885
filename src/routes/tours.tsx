import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/tours")({
  beforeLoad: () => { throw redirect({ to: "/companies", statusCode: 301 }); },
});
