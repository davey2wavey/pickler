import type { Project } from "@/data/project";
import { beta } from "@/content/site";
import { AppGlyph } from "@/components/rooms/app-art";
import { brandVars } from "./brand";
import tokens from "./tokens.module.css";
import styles from "./beta-cards.module.css";

type BetaApp = Project & { slug: keyof typeof beta.cards };

/** The other two apps on TestFlight, one card each in its own colors. */
export function BetaCards({ apps }: { apps: readonly BetaApp[] }) {
  return (
    <section id="beta" aria-labelledby="beta-title" className={`${tokens.column} ${styles.beta}`}>
      <h2 id="beta-title" className={styles.title}>
        {beta.title}
      </h2>
      <div className={styles.cards}>
        {apps.map((app) => (
          <article
            key={app.slug}
            className={styles.card}
            style={brandVars(app)}
            data-testid="beta-card"
          >
            <div className={styles.head}>
              <AppGlyph slug={app.slug} className={styles.glyph} />
              <h3 className={styles.name}>{app.name}</h3>
            </div>
            <p className={styles.text}>{beta.cards[app.slug]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
