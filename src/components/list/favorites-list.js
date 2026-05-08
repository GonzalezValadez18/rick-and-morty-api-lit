import { LitElement, html, css } from "lit";
import { store } from "../../store/store.js";
import "../character-card/character-card.js";

import styles from "./list.styles.js";

class FavoritesList extends LitElement {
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
    const favorites = store.getPaginatedFavorites();

    return html`
      ${store.favorites.length === 0
        ? html`<p>No hay favoritos todavía.</p>`
        : html`
            <div class="grid">
              ${favorites.map(
                (character) => html`
                  <character-card
                    .character=${character}
                    .favoriteMode=${true}
                  ></character-card>
                `,
              )}
            </div>

            <div class="pagination">
              <button
                class="page-btn"
                @click=${() => store.prevFavoritesPage()}
                ?disabled=${store.favoritesPage === 1}
              >
                ‹
              </button>

              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                const page =
                  Math.floor((store.favoritesPage - 1) / 10) * 10 + num;

                if (page > store.getFavoriteTotalPages()) return "";

                return html`
                  <button
                    class="page-btn ${store.favoritesPage === page
                      ? "active"
                      : ""}"
                    @click=${() => {
                      store.favoritesPage = page;
                      store.notify();
                    }}
                  >
                    ${page}
                  </button>
                `;
              })}

              <button
                class="page-btn"
                @click=${() => store.nextFavoritesPage()}
                ?disabled=${store.favoritesPage ===
                store.getFavoriteTotalPages()}
              >
                >
              </button>
            </div>
          `}
    `;
  }
}

customElements.define("favorites-list", FavoritesList);
