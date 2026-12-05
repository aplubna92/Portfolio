import { createFileRoute } from "@tanstack/react-router";
import { ProjectContact, projectContactHead } from "@/components/portfolio/project-contact";

export const Route = createFileRoute("/contact/figma-to-web")({
  head: () => projectContactHead("Figma-to-Web Builds"),
  component: () => <ProjectContact name="Figma-to-Web Builds" intro="Interested in my work translating Figma designs into React and Next.js pages? Let’s talk." />,
});