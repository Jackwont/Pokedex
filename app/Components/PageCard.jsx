/* eslint-disable @next/next/no-img-element */
import styles from "./PageCard.module.css";
import Link from "next/link";

export default function PageCard({ id, name, type }) {
  return (
    <Link href={`/pokemon/${id}`} className={styles.PageCard}>
      <div>
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
          alt={name}
        />
      </div>
      <h3>{name}</h3>
      <p>{type}</p>
    </Link>
  );
}
