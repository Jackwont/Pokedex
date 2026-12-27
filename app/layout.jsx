import "./globals.css";
import NavLink from "./Components/NavLink";

export const metadata = {
  title: "Pokedex - znajdz swojego pokemona",
  description: "Stworzone przez JMielewczyk",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavLink />
        {children}
      </body>
    </html>
  );
}
