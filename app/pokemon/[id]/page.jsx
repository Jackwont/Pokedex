/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import { pokemon } from "../../data/pokemon";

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
  const { id } = await params; //Next.js 16: params is a Promise - await is required
  const pokemnon = pokemon.find((p) => p.id === Number(id)); // We find pokemon by id
  if (!pokemnon) notFound();
  return (
    <main>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={pokemnon.name}
      />
      <h3>{pokemnon.name}</h3>
      <p>{pokemnon.type}</p>
    </main>
  );
}
