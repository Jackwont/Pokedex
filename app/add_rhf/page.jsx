"use client";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { pokemon } from "../data/pokemon";
import { pokemonShema } from "../lib/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import waitabit from "../lib/waitabit";

export default function Add_new_pokemon_page() {
  const [pokemnons, setpokemons] = useLocalStorage("pokemons", pokemon);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm({ resolver: zodResolver(pokemonShema(pokemnons)) });

  async function add_pokemon(data) {
    const id = Number(data.id),
      name = data.name;
    const type = data.type.split(",").map((t) => t.trim());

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

    console.log(`${id}, ${name}, ${data.type}`);
  }

  return (
    <main>
      <h1>Dodaj Swojego Pokemona</h1>
      <form onSubmit={handleSubmit(add_pokemon)}>
        <label>
          ID
          <input type="text" {...register("id")} />
        </label>
        {errors.id && <p>{errors.id.message}</p>}
        <label>
          Nazwa
          <input type="text" {...register("name")} />
          {errors.name && <p>{errors.name.message}</p>}
        </label>
        <label>
          Typ np.(Fire,Water),(Water)
          <input type="text" {...register("type")} />
        </label>
        {errors.type && <p>{errors.type.message}</p>}
        <button>Wyślij</button>
      </form>
      {isSubmitSuccessful && <p>Dodano pokemona</p>}
    </main>
  );
}
