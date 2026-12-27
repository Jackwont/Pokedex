"use client";
import styles from "./add.module.css";
import { useActionState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { pokemon } from "../data/pokemon";
import { pokemonShema } from "../lib/schema";
import SubmitButton from "../Components/SubmitButton";
import waitabit from "../lib/waitabit";

export default function Add_new_pokemon_page() {
  const [pokemnons, setpokemons] = useLocalStorage("pokemons", pokemon);
  const [state, formAction] = useActionState(add_pokemon, {});

  async function add_pokemon(prevState, formData) {
    const id = Number(formData.get("id")),
      name = formData.get("name");
    const type = formData
      .get("type")
      .split(",")
      .map((t) => t.trim());

    const parsed = pokemonShema(pokemnons).safeParse({
      id: id,
      name: name,
      type: formData.get("type"),
    });
    if (!parsed.success) {
      return { error: parsed.error.issues[0].message };
    }
    await waitabit(1000);

    setpokemons([
      ...pokemnons,
      {
        id: id,
        name: name,
        type: type,
        caught: false,
      },
    ]);

    console.log(`${id}, ${name}, ${formData.get("type")}`);
    return { ok: true, name: parsed.data.name };
  }

  return (
    <main className={styles.all}>
      <section className={styles.border}>
        <h1>Dodaj Swojego Pokemona</h1>
        <form className={styles.form} action={formAction}>
          <label className={styles.label}>
            ID
            <input className={styles.input} type="text" name="id" />
          </label>
          <label className={styles.label}>
            Nazwa
            <input className={styles.input} type="text" name="name" />
          </label>
          <label className={styles.label}>
            Typ np. (Fire,Water),(Water)
            <input className={styles.input} type="text" name="type" />
          </label>
          <SubmitButton />
        </form>
        {state.error && <p className={styles.error}>{state.error}</p>}
        {state.ok && (
          <p className={styles.success}>Dodano pokemona {state.name}</p>
        )}
      </section>
    </main>
  );
}
