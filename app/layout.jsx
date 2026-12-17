import "./globals.css";
import NavLink from "./Components/NavLink";

export const metadata = {
  title: "Pokedex - znajdz swojego pokemona",
  description: "Stworzone przez JMielewczyk",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      ></link>
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      ></link>
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      ></link>
      <body>
        <NavLink />
        {children}
      </body>
    </html>
  );
}
