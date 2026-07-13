import { createFileRoute } from "@tanstack/react-router";
import Testimonials from "@/admin/Testimonials";


export const Route = createFileRoute("/admin/testimonials")({
  component: Testimonials,
});