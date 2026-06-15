export const listCharacters = async ({ page = 1, search = "" } = {}) => {
  const params = new URLSearchParams();

  params.set("page", page);

  if (search) {
    params.set("name", search);
  }

  const response = await fetch(
    `https://rickandmortyapi.com/api/character?${params.toString()}`,
  );

  if (!response.ok) {
    return {
      info: {
        pages: 1,
      },
      results: [],
    };
  }

  return response.json();
};
