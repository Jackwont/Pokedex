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
        Strona główna
      </Link>
      <Link
        href="/add"
        className={styles.Link}
        aria-current={pathname === "/add" ? "page" : false}
      >
        Dodaj swojego pokemona
      </Link>
    </nav>
  );
}
