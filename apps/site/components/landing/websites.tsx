import { websites } from "@/content/site";
import tokens from "./tokens.module.css";
import styles from "./websites.module.css";

/** Website work for small businesses, in one paragraph. */
export function Websites() {
  return (
    <section aria-labelledby="websites-title" className={`${tokens.column} ${styles.websites}`}>
      <h2 id="websites-title" className={styles.title}>
        {websites.title}
      </h2>
      <p className={styles.text}>{websites.text}</p>
    </section>
  );
}
