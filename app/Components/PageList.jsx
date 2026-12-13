"use client";
import PageCard from "./PageCard";
import styles from "./PageCard.module.css";
import { useState, useRef, useEffect } from "react";

export default function PageList({ pokemons }) {
  const [letters, setletters] = useState("");
  const [type, settype] = useState("all");
  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  const visible_pokemons = pokemons.filter(
    (p) =>
      p.name.toLowerCase().includes(letters.toLowerCase()) &&
      (type === "all" || p.type[0].toLowerCase() === type.toLowerCase()),
  );

  return (
    <div className={styles.PageList}>
      <input
        ref={searchRef}
        placeholder="Szukaj ..."
        type="text"
        value={letters}
        onChange={(e) => setletters(e.target.value)}
      />
      <select value={type} onChange={(e) => settype(e.target.value)}>
        <option value="all">Wszystkie</option>
        <option value="Fire">Fire</option>
        <option value="Water">Water</option>
        <option value="Normal">Normal</option>
      </select>
      {visible_pokemons.length != 0 ? (
        visible_pokemons.map((r) => (
          <PageCard key={r.id} id={r.id} name={r.name} type={r.type} />
        ))
      ) : (
        <p> Nie ma takiego pokemona w naszej bazie 😓</p>
      )}
    </div>
  );
}
