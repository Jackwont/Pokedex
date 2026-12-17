import styles from "../description.module.css";

export default function loading() {
  return (
    <main className={styles.all}>
      <div className={styles["followtheleader-line"]}>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </main>
  );
}
