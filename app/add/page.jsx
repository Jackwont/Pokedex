"use client";
import { useActionState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { pokemon } from "../data/pokemon";
import SubmitButton from "../Components/SubmitButton";
import waitabit from "../lib/waitabit";

export default function Add_new_pokemon_page() {
  const [pokemnons, setpokemons] = useLocalStorage("pokemons", pokemon);
  const [state, formAction] = useActionState(add_pokemon, {});

  async function add_pokemon(prevState, formData) {
    await waitabit(1000);
    const id = Number(formData.get("id")),
      name = formData.get("name");
    const type = formData.get("type").trim().split(",");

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
    return { ok: true, name: name };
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
      {state.ok ? <p>Dodano pokemona {state.name}</p> : <p></p>}
    </main>
  );
}
