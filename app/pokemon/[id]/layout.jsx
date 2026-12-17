import Link from "next/link";
import styles from "../description.module.css";

export default async function Top_page_on_pokemons({ children, params }) {
  const { id } = await params;
  return (
    <section>
      <div className={styles.botNav}>
        <Link href={`${Number(id) - 1}`}>
          {(Number(id) <= 1) | (Number(id) > 20)
            ? "Brak pokemona"
            : "Poprzedni"}
        </Link>
        <Link href={`${Number(id) + 1}`}>
          {Number(id) >= 20 ? "Brak pokemona" : "Nastepny"}
        </Link>
      </div>
      {children}
    </section>
  );
}
