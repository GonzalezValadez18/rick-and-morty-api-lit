export const listCharactersNormalize = (response) => ({
  pages: response.info?.pages || 1,

  characters:
    response.results?.map((character) => ({
      id: character.id,
      name: character.name,
      status: character.status,
      species: character.species,
      gender: character.gender,
      origin: character.origin?.name,
      location: character.location?.name,
      image: character.image,
    })) || [],
});
