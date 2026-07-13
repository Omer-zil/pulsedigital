import { createFileRoute } from "@tanstack/react-router";
import Services from "@/admin/Services";


export const Route = createFileRoute("/admin/services")({
  component: Services,
});