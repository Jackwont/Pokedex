"use client";
import styles from "./PageCard.module.css";

export default function Catch({ name }) {
  return (
    <button className={styles.button} onClick={() => alert(`Złapano ${name}a`)}>
      Złap go 🤾‍♂️
    </button>
  );
}
