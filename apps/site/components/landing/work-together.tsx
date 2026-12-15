import { contact, workTogether } from "@/content/site";
import { connectHref, secondaryLinks } from "@/lib/contact";
import tokens from "./tokens.module.css";
import styles from "./work-together.module.css";

/** The last block: one question, then Connect, Resume and LinkedIn. */
export function WorkTogether() {
  return (
    <footer className={`${tokens.column} ${styles.footer}`}>
      <section aria-labelledby="work-title" className={styles.box}>
        <div className={styles.copy}>
          <h2 id="work-title" className={styles.title}>
            {workTogether.title}
          </h2>
          <p className={styles.text}>{workTogether.text}</p>
        </div>
        <div className={styles.acts}>
          <a href={connectHref} className={styles.connect}>
            {contact.connect}
          </a>
          {secondaryLinks().map((link) => (
            <a key={link.key} href={link.href} className={styles.link} rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </footer>
  );
}
