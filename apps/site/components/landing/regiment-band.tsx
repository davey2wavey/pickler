import Image from "next/image";
import type { Project } from "@/data/project";
import { regiment, shotSize } from "@/content/site";
import { brandVars } from "./brand";
import tokens from "./tokens.module.css";
import styles from "./regiment-band.module.css";

/** The one app shown in full: what it does, when it ships, and three real screens. */
export function RegimentBand({ app }: { app: Project }) {
  return (
    <section
      id="regiment"
      aria-labelledby="regiment-title"
      className={styles.band}
      style={brandVars(app)}
    >
      <div className={`${tokens.column} ${styles.inner}`}>
        <div className={styles.copy}>
          <div className={styles.head}>
            <Image src={regiment.icon} alt="" width={52} height={52} className={styles.icon} />
            <h2 id="regiment-title" className={styles.title}>
              {app.name}
            </h2>
          </div>
          <p className={styles.lead}>{regiment.lead}</p>
          <p className={styles.body}>{regiment.body}</p>
          <div className={styles.status}>
            <span className={styles.launch}>{regiment.launch}</span>
            <span className={styles.beta}>{regiment.beta}</span>
          </div>
        </div>
        <ul className={styles.shots}>
          {regiment.shots.map((shot) => (
            <li key={shot.src}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shotSize.width}
                height={shotSize.height}
                sizes="(min-width: 1080px) 220px, 30vw"
                className={styles.shot}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
