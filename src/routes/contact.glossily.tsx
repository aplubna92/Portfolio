import { createFileRoute } from "@tanstack/react-router";
import { ProjectContact, projectContactHead } from "@/components/portfolio/project-contact";

export const Route = createFileRoute("/contact/glossily")({
  head: () => projectContactHead("Glossily"),
  component: () => <ProjectContact name="Glossily" intro="Interested in my work on premium memberships, group pricing or subscription lifecycles? Let’s talk." />,
});