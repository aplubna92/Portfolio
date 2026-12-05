import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { NAV, ROLES } from "@/routes/index";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches the resume page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/resume").at(-1)?.routeId).toBe("/resume");
  });
  it("matches the dedicated TeloYouth contact page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/contact/teloyouth").at(-1)?.routeId).toBe("/contact/teloyouth");
  });

  it.each(["glossily", "vcx", "figma-to-web"])("matches the dedicated %s contact page", (slug) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(`/contact/${slug}`).at(-1)?.routeId).toBe(`/contact/${slug}`);
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("types the hero phrases Lubna asked for, in order", () => {
    expect(ROLES).toEqual(["Backend Engineer", "Django & Node.js", "React"]);
  });

  it("lists Projects before Experience in the nav", () => {
    expect(NAV.indexOf("projects")).toBeLessThan(NAV.indexOf("experience"));
  });
});
