import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "HumanRobot — Power Down",
  description: "The humanRobots have been defeated. Inset $.25 to try again.",
};

export default function Home() {
  return (
    <main className={styles.closed}>
      <div className={styles.content}>
        <p className={styles.caption}>The robots have won and humanity has been destroyed.</p>
        <p className={styles.caption}>You have failed to defeat me.</p>
        <h1 className={styles.title}>Insert $.25 to try again</h1>
      </div>
    </main>
  );
}
