import { describe, it, expect } from "vitest";
import { store } from "../src/store/store.js";

//Busca un personaje consulta api y 
describe("search", () => {
    it("busca personajes", async () => {
      await store.setSearch("Morty");

      expect(store.characters.length).toBeGreaterThan(0);
    });
});
//Agregar o elimnar de favoritos con id y nombre
describe("favorites", () => {
  it("agrega un favorito", () => {
    const character = {
      id: 1,
      name: "Rick",
    };

    store.favorites = [];

    store.toggleFavorite(character);

    expect(store.favorites.length).toBe(1);
  });

  it("elimina un favorito", () => {
    const character = {
      id: 1,
      name: "Rick",
    };

    store.favorites = [character];

    store.toggleFavorite(character);

    expect(store.favorites.length).toBe(0);
  });
});
