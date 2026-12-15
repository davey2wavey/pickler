import { hero } from "@/content/site";
import tokens from "./tokens.module.css";
import styles from "./hero.module.css";

/** Who I am, what I build, and what work I'm open to. */
export function Hero() {
  return (
    <header className={`${tokens.column} ${styles.hero}`}>
      <h1 className={styles.title}>{hero.title}</h1>
      <p className={styles.line}>{hero.line}</p>
      <p className={styles.open}>{hero.open}</p>
    </header>
  );
}
