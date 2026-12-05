import { createFileRoute } from "@tanstack/react-router";
import { ProjectContact, projectContactHead } from "@/components/portfolio/project-contact";

export const Route = createFileRoute("/contact/teloyouth")({
  head: () => projectContactHead("TeloYouth"),
  component: () => <ProjectContact name="TeloYouth" intro="Interested in my work on checkout, shipping, payments or membership workflows? Let’s talk." />,
});