import { createFileRoute } from "@tanstack/react-router";
import Packages from "@/admin/Packages";


function AdminPackages() {
  return <Packages />;
}


export const Route = createFileRoute("/admin/packages")({
  component: AdminPackages,
});