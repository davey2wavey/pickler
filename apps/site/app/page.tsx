import { AppTiles } from "@/components/landing/app-tiles";
import { BetaCards } from "@/components/landing/beta-cards";
import { GlassBar } from "@/components/landing/glass-bar";
import { Hero } from "@/components/landing/hero";
import { RegimentBand } from "@/components/landing/regiment-band";
import tokens from "@/components/landing/tokens.module.css";
import { Websites } from "@/components/landing/websites";
import { WorkTogether } from "@/components/landing/work-together";
import { projects } from "@/data/projects";
import { showcaseApps } from "@/lib/showcase";

/** Home. Who I am, what I'm open to, one real app, two in beta, and how to reach me. */
export default function Home() {
  const apps = showcaseApps(projects);
  const [regiment, ...rest] = apps;
  if (!regiment || regiment.slug !== "regiment") throw new Error("Regiment leads the showcase");
  const betaApps = rest.filter(
    (app): app is typeof app & { slug: "divot" | "dekk" } => app.slug !== "regiment",
  );
  return (
    <div className={tokens.page}>
      <GlassBar />
      <main id="top">
        <Hero />
        <AppTiles apps={apps} />
        <RegimentBand app={regiment} />
        <BetaCards apps={betaApps} />
        <Websites />
      </main>
      <WorkTogether />
    </div>
  );
}
