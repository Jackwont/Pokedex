"use client";
import styles from "./PageCard.module.css";
import { pokemon as Initialpokemons } from "../data/pokemon";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function Catch({ id }) {
  const [pokemons, setpokemons] = useLocalStorage("pokemons", Initialpokemons);
  const pokemon = pokemons.find((p) => p.id === id);

  return (
    <>
      <button
        className={styles.button}
        onClick={() =>
          setpokemons(
            pokemons.map((p) =>
              p.id === id ? { ...p, caught: !p.caught } : p,
            ),
          )
        }
      >
        {!pokemon?.caught ? "Złap go 🤾‍♂️" : "Wypusc go 😓"}
      </button>
    </>
  );
}
