import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/car-rentals")({
  beforeLoad: () => { throw redirect({ to: "/companies", statusCode: 301 }); },
});
