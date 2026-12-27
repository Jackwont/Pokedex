"use client";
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
    const type = formData.get("type").trim().split(",");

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
    <main>
      <h1>Dodaj Swojego Pokemona</h1>
      <form action={formAction}>
        <label>
          ID
          <input type="text" name="id" />
        </label>
        <label>
          Nazwa
          <input type="text" name="name" />
        </label>
        <label>
          Typ np.(Fire,Water),(Water)
          <input type="text" name="type" />
        </label>
        <SubmitButton />
      </form>
      {state.error && <p>{state.error}</p>}
      {state.ok ? <p>Dodano pokemona {state.name}</p> : <p></p>}
    </main>
  );
}
