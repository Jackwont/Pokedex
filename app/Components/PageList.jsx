"use client";
import PageCard from "./PageCard";
import styles from "./PageCard.module.css";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useState, useRef, useEffect } from "react";

export default function PageList({ pokemons }) {
  const [all_pokemons, setall_pokemons] = useLocalStorage("pokemons", pokemons);
  const [letters, setletters] = useState("");
  const [type, settype] = useState("all");
  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  const visible_pokemons = all_pokemons
    .filter(
      (p) =>
        p.name.toLowerCase().includes(letters.toLowerCase()) &&
        (type === "all" || p.type[0].toLowerCase() === type.toLowerCase()),
    )
    .slice(0, 8);

  return (
    <div className={styles.PageList}>
      <nav className={styles.top}>
        <input
          className={styles.search}
          ref={searchRef}
          placeholder="Szukaj ..."
          type="text"
          value={letters}
          onChange={(e) => setletters(e.target.value)}
        />
        <select
          className={styles.typeSelect}
          value={type}
          onChange={(e) => settype(e.target.value)}
        >
          <option value="all">Wszystkie</option>
          <option value="Fire">Fire</option>
          <option value="Water">Water</option>
          <option value="Normal">Normal</option>
        </select>
      </nav>
      {visible_pokemons.length != 0 ? (
        visible_pokemons.map((r) => (
          <PageCard key={r.id} id={r.id} name={r.name} type={r.type} />
        ))
      ) : (
        <h3 className={styles.not_found}>
          {" "}
          Nie ma takiego pokemona w naszej bazie 😓
        </h3>
      )}
    </div>
  );
}
