import { createFileRoute } from "@tanstack/react-router";
import Login from "@/admin/Login";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

function AdminLogin() {
  return <Login />;
}
