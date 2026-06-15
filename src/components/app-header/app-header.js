import { LitElement, html } from "lit-element";

import { styles } from "./app-header.css";

class AppHeader extends LitElement {
  constructor() {
    super();

    this.currentView = "home";
  }

  static get is() {
    return "app-header";
  }

  static get properties() {
    return {
      currentView: { type: String },
    };
  }

  static get styles() {
    return styles;
  }

  changeView(view) {
    this.dispatchEvent(
      new CustomEvent("change-view", {
        detail: { view },
        bubbles: true,
        composed: true,
      }),
    );
  }

  searchCharacters(event) {
    this.dispatchEvent(
      new CustomEvent("search-characters", {
        detail: {
          search: event.target.value.trim(),
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <header class="header">
        <h1>Rick and Morty Api</h1>
        <article class="content">
          ${this.currentView === "home"
            ? html`
                <input
                  type="text"
                  placeholder="Buscar personaje..."
                  @input=${this.searchCharacters}
                />
              `
            : ""}
          <nav>
            ${this.currentView === "home"
              ? html`
                  <button
                    class="favorites"
                    @click=${() => this.changeView("favorites")}
                  >
                    <p>Mis Favoritos</p>
                    <img src="/assets/favorites.webp" alt="Favoritos" />
                  </button>
                `
              : html`
                  <button class="home" @click=${() => this.changeView("home")}>
                    <img src="/assets/home.webp" alt="Home" />
                    <p>Volver</p>
                  </button>
                `}
          </nav>
        </article>
      </header>
    `;
  }
}

customElements.define(AppHeader.is, AppHeader);
