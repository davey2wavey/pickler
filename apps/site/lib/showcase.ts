import type { Project } from "@/data/project";
import { showcase, type ShowcaseSlug } from "@/content/site";

export type ShowcaseApp = Project & { slug: ShowcaseSlug };

/** The home page's apps, in showcase order. A missing or unbranded one fails the build. */
export function showcaseApps(projects: readonly Project[]): ShowcaseApp[] {
  return showcase.map((slug) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project?.brand) throw new Error(`showcase app "${slug}" is missing or has no brand`);
    return { ...project, slug };
  });
}

export function isShowcased(slug: string): slug is ShowcaseSlug {
  return (showcase as readonly string[]).includes(slug);
}
