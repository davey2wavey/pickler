import type { Project } from "@/data/project";
import { tileTarget, type ShowcaseSlug } from "@/content/site";
import { AppGlyph } from "@/components/rooms/app-art";
import { brandVars } from "./brand";
import tokens from "./tokens.module.css";
import styles from "./app-tiles.module.css";

/** One tile per app, in its own colors. Regiment jumps to its band, the rest to the beta cards. */
export function AppTiles({ apps }: { apps: ReadonlyArray<Project & { slug: ShowcaseSlug }> }) {
  return (
    <nav aria-label="Apps" className={`${tokens.column} ${styles.tiles}`}>
      {apps.map((app) => (
        <a
          key={app.slug}
          href={tileTarget[app.slug]}
          className={styles.tile}
          style={brandVars(app)}
          data-testid="app-tile"
        >
          <AppGlyph slug={app.slug} className={styles.glyph} />
          <span className={styles.name}>{app.name}</span>
        </a>
      ))}
    </nav>
  );
}
