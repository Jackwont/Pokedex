import { notFound } from "next/navigation";
import { pokemon } from "../../data/pokemon";
import Link from "next/link";
import Catch from "@/app/Components/Catch";
import styles from "../description.module.css";
import Image from "next/image";
import waitabit from "../../lib/waitabit";

export async function generateMetadata({ params }) {
  const { id } = await params; //Next.js 16: params is a Promise - await is required
  const pokemnon = pokemon.find((p) => p.id === Number(id));
  return {
    title: pokemnon
      ? `Pokedex | ${pokemnon.name}`
      : `Pokedex | Nie znaleziono takiego pokemona`,
  };
}

export default async function Pokemon_description({ params }) {
  await waitabit(2000);
  const { id } = await params; //Next.js 16: params is a Promise - await is required
  const pokemnon = pokemon.find((p) => p.id === Number(id)); // We find pokemon by id
  // if (!pokemnon) notFound(); error to handler teraz a nie notFound()
  return (
    <main className={styles.all}>
      <section className={styles.border}>
        <Image
          width={300}
          height={300}
          loading="eager"
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-ix/scarlet-violet/${id}.webp`}
          alt={pokemnon.name}
        />
        <h2 className={styles.item}>{pokemnon.name}</h2>
        <p
          className={`${styles.item} ${styles[pokemnon.type[0].toLowerCase()]}`}
        >
          Typ pokemona: {pokemnon.type.join(",")}
        </p>
        <Catch id={pokemnon.id} />
      </section>
      <Link href="/">◀ Wstecz ◀</Link>
    </main>
  );
}
