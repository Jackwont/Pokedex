import PageCard from "./PageCard";
import styles from "./PageCard.module.css";

export default function PageList({ pokemons }) {
  return (
    <div className={styles.PageList}>
      {pokemons.map((r) => (
        <PageCard key={r.id} id={r.id} name={r.name} type={r.type} />
      ))}
    </div>
  );
}
