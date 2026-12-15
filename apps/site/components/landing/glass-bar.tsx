import { contact, site } from "@/content/site";
import { connectHref, secondaryLinks } from "@/lib/contact";
import styles from "./glass-bar.module.css";

/** Always in view: my name, then Resume, LinkedIn, and a solid Connect. */
export function GlassBar() {
  return (
    <div className={styles.wrap}>
      <nav className={styles.bar} aria-label="Site">
        <a href="#top" className={styles.name}>
          {site.name}
        </a>
        <div className={styles.links}>
          {secondaryLinks().map((link) => (
            <a key={link.key} href={link.href} className={styles.link} rel="noreferrer">
              {link.label}
            </a>
          ))}
          <a href={connectHref} className={styles.connect}>
            {contact.connect}
          </a>
        </div>
      </nav>
    </div>
  );
}
