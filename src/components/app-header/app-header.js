import { LitElement, html, css } from "lit";
import { store } from "../../store/store.js";

import styles from "./app-header.styles.js";

class AppHeader extends LitElement {
  static styles = styles;

  connectedCallback() {
    super.connectedCallback();

    store.addEventListener("change", () => {
      this.requestUpdate();
    });
  }
  disconnectedCallback() {
    store.removeEventListener("change");

    super.disconnectedCallback();
  }

  render() {
    return html`
      <header>
        ${store.view === "home"
          ? html` <p class="title">Wubba lubba dub dub!</p>
              <p class="subtitle">
                Base de datos de personajes de Rick y Morty
              </p>`
          : html`<p class="title">Mis Favoritos</p>`}

        <nav>
          ${store.view === "home"
            ? html`
                <article class="container-search">
                  <input
                    type="text"
                    placeholder="Buscar personaje..."
                    .value=${store.search}
                    @input=${(e) => store.setSearch(e.target.value)}
                  />
                  <img src="/assets/lupa.webp" alt="Buscar" />
                </article>

                <button class="btns" @click=${() => store.setView("favorites")}>
                  Mis favoritos
                  <img src="/assets/favorites.webp" alt="Ir a favoritos" />
                </button>
              `
            : "favorites"
              ? html`
                  <button class="btns" @click=${() => store.setView("home")}>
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
