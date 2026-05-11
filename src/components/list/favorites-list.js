import { html } from "lit";
import { BaseComponent } from "../base.js";

import "../character-card/character-card.js";

import styles from "./list.styles.js";

class FavoritesList extends BaseComponent {
  static styles = styles;

  render() {
    const favorites = this.store.getPaginatedFavorites();

    return html`
      ${this.store.favorites.length === 0
        ? html`<p>No hay favoritos todavía.</p>`
        : html`
            <div class="grid">
              ${favorites.map(
                (character) => html`
                  <character-card
                    .character=${character}
                  ></character-card>
                `,
              )}
            </div>

            <div class="pagination">
              <button
                class="page-btn"
                @click=${() => {
                  this.store.prevFavoritesPage();
                  this.store.topBehavior();
                }}
                ?disabled=${this.store.favoritesPage === 1}
              >
                ‹
              </button>

              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                const page =
                  Math.floor((this.store.favoritesPage - 1) / 10) * 10 + num;

                if (page > this.store.getFavoriteTotalPages()) return "";

                return html`
                  <button
                    class="page-btn ${this.store.favoritesPage === page
                      ? "active"
                      : ""}"
                    @click=${() => {
                      this.store.favoritesPage = page;
                      this.store.topBehavior();
                      this.store.notify();
                    }}
                  >
                    ${page}
                  </button>
                `;
              })}

              <button
                class="page-btn"
                @click=${() => {
                  this.store.nextFavoritesPage();
                  this.store.topBehavior();
                }}
                ?disabled=${this.store.favoritesPage ===
                this.store.getFavoriteTotalPages()}
              >
                >
              </button>
            </div>
          `}
    `;
  }
}

customElements.define("favorites-list", FavoritesList);
