import styles from "./page.module.css";
import PageList from "./Components/PageList";
import { pokemon } from "./data/pokemon";
export default function Home() {
  return (
    <main>
      <h1>Pokedex - tutaj znajdziesz Pokemony</h1>{" "}
      {/* JSX to skrocony zapis React.CreateElement widac to w file:///C:\Users\jacek\github\pokedex\tylko_naglowek_react.html */}
      <PageList pokemons={pokemon} />
    </main>
  );
}
