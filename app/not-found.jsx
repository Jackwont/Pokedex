import Link from "next/link";
export default function NotFound() {
  return (
    <main>
      <h1>Nie znaleziono strony - Kod: 404</h1>
      <Link href="/">◀ Wstecz ◀</Link>
    </main>
  );
}
