import { describe, it, expect, beforeEach } from "vitest";
import { listCharacters } from "../src/services/list-characters";
import "../src/components/character-card/character-card";


describe("listCharacters", () => {
  it("obtener la primera pagina de personajes", async () => {
    const data = await listCharacters({ page: 1 });

    expect(data.info.pages).toBeGreaterThan(0);
    expect(data.results[0]).toHaveProperty("id");
    expect(data.results[0]).toHaveProperty("name");
  });
});

describe("listCharacters", () => {
  it("devuelve el conteo de personajes con las minimo 3 letras ingresadas", async () => {
    const data = await listCharacters({ search: "Morty" });

    expect(data.results.length).toBeGreaterThan(0);

    console.log(`Personajes encontrados: ${data.results.length}`);
  });
});


describe("character-card favoritos", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("agrega un personaje a favoritos", () => {
    const card = document.createElement("character-card");

    card.character = {
      id: 2,
      name: "Morty Smith",
      image: "https://rickandmortyapi.com/api/character/avatar/2.jpeg",
    };

    document.body.appendChild(card);

    card.toggleFavorite({
      stopPropagation: () => {},
    });

    const favorites = JSON.parse(localStorage.getItem("favorites"));

    expect(favorites.length).toBe(1);
    expect(favorites[0].id).toBe(2);
    expect(favorites[0].name).toBe("Morty Smith");
  });
});