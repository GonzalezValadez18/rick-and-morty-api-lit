import { LitElement, html } from "lit-element";

import { styles } from "./home-page.css";

import "../../components/app-header/app-header";
import "../../components/character-card/character-card";
import "../../components/character-modal/character-modal";
import "../../components/pagination-control/pagination-control";

import { listCharacters } from "../../services/list-characters";
import { listCharactersNormalize } from "../../normalize/list-characters-normalize";

class HomePage extends LitElement {
  constructor() {
    super();

    this.characters = [];
    this.currentView = "home";
    this.currentPage = 1;
    this.totalPages = 1;
    this.search = "";

    this.listCharacters = listCharacters;
    this.listCharactersNormalize = listCharactersNormalize;
  }

  static get is() {
    return "home-page";
  }

  static get properties() {
    return {
      characters: { type: Array },
      currentView: { type: String },
      currentPage: { type: Number },
      totalPages: { type: Number },
      search: { type: String },
    };
  }

  static get styles() {
    return styles;
  }

  async firstUpdated() {
    this.addEventListener("favorite-changed", () => this.requestUpdate());
    await this.getCharacters();
  }

  async getCharacters() {
    const data = await this.listCharacters({
      page: this.currentPage,
      search: this.search,
    });

    this.setCharacters(data);
  }

  setCharacters(response) {
    const data = this.listCharactersNormalize(response);

    this.characters = data.characters;
    this.totalPages = data.pages;
  }

  async changePage(event) {
    this.currentPage = event.detail.page;
    await this.getCharacters();
  }

  async searchCharacters(event) {
    const value = event.detail.search;

    this.search = value;
    this.currentPage = 1;

    if (value.length === 0 || value.length >= 3) {
      await this.getCharacters();
    }
  }

  changeView(event) {
    this.currentView = event.detail.view;
  }

  get favorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  }

  get renderCharacters() {
    return this.characters.map(
      (character) => html`
        <character-card .character=${character}> </character-card>
      `,
    );
  }

  get renderFavorites() {
    return this.favorites.length
      ? this.favorites.map(
          (character) => html`
            <character-card .character=${character}> </character-card>
          `,
        )
      : html`<p>No tienes personajes favoritos.</p>`;
  }

  render() {
    return html`
      <section class="page">
        <app-header
          .currentView=${this.currentView}
          .favoritesCounter=${this.favorites.length}
          @change-view=${this.changeView}
          @search-characters=${this.searchCharacters}
        >
        </app-header>

        <section class="grid">
          ${this.currentView === "home"
            ? this.renderCharacters
            : this.renderFavorites}
        </section>

        ${this.currentView === "home"
          ? html`
              <pagination-control
                .currentPage=${this.currentPage}
                .totalPages=${this.totalPages}
                @change-page=${this.changePage}
              >
              </pagination-control>
            `
          : ""}
      </section>
    `;
  }
}

customElements.define(HomePage.is, HomePage);
