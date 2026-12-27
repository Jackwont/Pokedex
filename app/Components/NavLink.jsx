"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./PageCard.module.css";

export default function NavLink() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <Link
        href="/"
        className={styles.Link}
        aria-current={pathname === "/" ? "page" : false}
      >
        <h3>Strona główna</h3>
      </Link>
      <Link
        href="/add"
        className={styles.Link}
        aria-current={pathname === "/add" ? "page" : false}
      >
        <h3>Dodaj swojego pokemona</h3>
      </Link>
    </nav>
  );
}
