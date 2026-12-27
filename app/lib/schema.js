import { z } from "zod";

export const pokemonShema = (pokemons) =>
  z.object({
    id: z.coerce
      .number()
      .min(1, "ID jest obowiazkowe")
      .refine(
        (id) => !pokemons.some((p) => p.id == id),
        "ID nie moze sie powtarzać",
      ),
    name: z.string().min(1, "Nazwa jest obowiazkowa"),
    type: z.string().min(1, "typ jest obowiazkowy"),
  });
