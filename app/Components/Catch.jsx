"use client";
import styles from "./PageCard.module.css";
import { pokemon as Initialpokemons } from "../data/pokemon";
import { useState, useEffect } from "react";

export default function Catch({ id }) {
  const [pokemons, setpokemons] = useState(Initialpokemons);
  const [loaded, setLoaded] = useState(false);
  const pokemon = pokemons.find((p) => p.id === id);

  useEffect(() => {
    const stored = localStorage.getItem("pokemons");
    if (stored) {
      setpokemons(JSON.parse(stored));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("pokemons", JSON.stringify(pokemons));
    }
  }, [pokemons, loaded]);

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
