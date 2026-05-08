import { html } from "lit";
import { BaseComponent } from "../base.js";

import styles from "./app-header.styles.js";

class AppHeader extends BaseComponent {
  static styles = styles;

  render() {
    return html`
      <header>
        ${this.store.view === "home"
          ? html` <p class="title">Wubba lubba dub dub!</p>
              <p class="subtitle">
                Base de datos de personajes de Rick y Morty
              </p>`
          : html`<p class="title">Mis Favoritos</p>`}

        <nav>
          ${this.store.view === "home"
            ? html`
                <article class="container-search">
                  <input
                    type="text"
                    placeholder="Buscar personaje..."
                    .value=${this.store.search}
                    @input=${(e) => this.store.setSearch(e.target.value)}
                  />
                  <img src="/assets/lupa.webp" alt="Buscar" />
                </article>

                <button
                  class="btns"
                  @click=${() => this.store.setView("favorites")}
                >
                  Mis favoritos
                  <img src="/assets/favorites.webp" alt="Ir a favoritos" />
                </button>
              `
            : this.store.view === "favorites"
              ? html`
                  <button
                    class="btns"
                    @click=${() => this.store.setView("home")}
                  >
                    <img src="/assets/home.webp" alt="Ir a favoritos" />
                    Volver
                  </button>
                `
              : ""}
        </nav>
      </header>
    `;
  }
}

customElements.define("app-header", AppHeader);
