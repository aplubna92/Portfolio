import { createFileRoute } from "@tanstack/react-router";
import { ProjectContact, projectContactHead } from "@/components/portfolio/project-contact";

export const Route = createFileRoute("/contact/vcx")({
  head: () => projectContactHead("VCX"),
  component: () => <ProjectContact name="VCX" intro="Interested in my work on sales statistics, SQL reporting or cross-system reconciliation? Let’s talk." />,
});