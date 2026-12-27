"use client";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { pokemon } from "../data/pokemon";

export default function Add_new_pokemon_page() {
  const [pokemnons, setpokemons] = useLocalStorage("pokemons", pokemon);
  function add_pokemon(formData) {
    const id = formData.get("id"),
      name = formData.get("name");
    const type = formData.get("name").trim().split();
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
  }
  return (
    <main>
      <h1>Dodaj Swojego Pokemona</h1>
      <form action={add_pokemon}>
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
        <button>Wyśli</button>
      </form>
    </main>
  );
}
