class Store extends EventTarget {
  constructor() {
    super();

    this.characters = [];
    this.favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    this.selectedCharacter = null;
    this.search = "";
    this.page = 1;
    this.totalPages = 1;
    this.view = "home";

    this.favoritesPage = 1;
    this.favoritesPerPage = 20;
  }
  //para guardar un personaje en favoritod
  saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(this.favorites));
  }
  // avisa a los componentes que se deben actualizwt
  notify() {
    this.dispatchEvent(new Event("change"));
  }

  async fetchCharacters() {
    this.searchTimeout = setTimeout(async () => {
      // obtener personajes por pagina segun la navegacion
      let url = `https://rickandmortyapi.com/api/character?page=${this.page}`;

      // busqueda general en toda la api
      if (this.search !== "") {
        url = `https://rickandmortyapi.com/api/character?page=${this.page}&name=${this.search}`;
      }

      try {
        const res = await fetch(url);

        // si no encuentra resultados
        if (!res.ok) {
          this.characters = [];
          this.totalPages = 1;

          this.notify();
          return;
        }
        console.log(res);
        
        const data = await res.json();

        console.log(data);

        this.characters = data.results;
        this.totalPages = data.info.pages;

        this.notify();
      } catch (error) {
        console.error(error);
      }
    }, 350);
  }

  // cambiar búsqueda
  async setSearch(value) {
    this.search = value;
    this.page = 1;
    await this.fetchCharacters();
  }

  // navegacion de p[aginas en vista general
  async nextPage() {
    if (this.page < this.totalPages) {
      this.page++;

      await this.fetchCharacters();
    }
  }
  async prevPage() {
    if (this.page > 1) {
      this.page--;

      await this.fetchCharacters();
    }
  }

  //paginacion dy navegacion de la pagina de favoritos
  getFavoriteTotalPages() {
    return Math.ceil(this.favorites.length / this.favoritesPerPage) || 1;
  }

  getPaginatedFavorites() {
    const start = (this.favoritesPage - 1) * this.favoritesPerPage;
    const end = start + this.favoritesPerPage;

    return this.favorites.slice(start, end);
  }

  nextFavoritesPage() {
    if (this.favoritesPage < this.getFavoriteTotalPages()) {
      this.favoritesPage++;
      this.notify();
    }
  }

  prevFavoritesPage() {
    if (this.favoritesPage > 1) {
      this.favoritesPage--;
      this.notify();
    }
  }

  // cnavegacion entre vistas (general y favoritos)
  setView(view) {
    this.view = view;

    this.notify();
  }

  //
  toggleFavorite(character) {
    //preguntamos si algun personaje de favoritos coincide con el personaje que se selecciono
    const exists = this.isFavorite(character);

    if (exists) {
      //dejamos todos mesnos el personaje actual mas bien seleccionado
      this.favorites = this.favorites.filter((fav) => fav.id !== character.id);
    } else {
      //a;adimos a davoritos el personaje nuevo algo como ([personajes-favortos] + nuevo-personaje-favorito)
      this.favorites = [...this.favorites, character];
    }
    //lo enviamos a guardar el nuevo arreglo de favoritos en el localstorage y notificamos el cambio
    this.saveFavorites();
    this.notify();
  }

  // revisar si es favorito
  isFavorite(character) {
    return this.favorites.some((fav) => fav.id === character.id);
  }

  //funciones del modal
  openModal(character) {
    this.selectedCharacter = character;
    document.body.style.overflow = "hidden";
    this.notify();
  }
  closeModal() {
    this.selectedCharacter = null;
    document.body.style.overflow = "auto";
    this.notify();
  }
}

export const store = new Store();
