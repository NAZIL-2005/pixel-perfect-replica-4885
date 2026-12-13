import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/travel-services")({
  beforeLoad: () => { throw redirect({ to: "/companies", statusCode: 301 }); },
});
