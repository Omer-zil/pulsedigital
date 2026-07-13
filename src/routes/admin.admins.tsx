import { createFileRoute } from "@tanstack/react-router";
import Admins from "@/admin/Admins";


export const Route = createFileRoute("/admin/admins")({
  component: Admins,
});