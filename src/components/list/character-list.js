import { LitElement, html, css } from "lit";
import { store } from "../../store/store.js";
import "../character-card/character-card.js";

import styles from "./list.styles.js";

class CharacterList extends LitElement {
  static styles = styles;
  connectedCallback() {
    super.connectedCallback();

    store.addEventListener("change", () => {
      this.requestUpdate();
    });
  }

  disconnectedCallback() {
    store.removeEventListener("change", this.handleStoreChange);

    super.disconnectedCallback();
  }

  render() {
    return html`
      <div class="grid">
        ${store.characters.map(
          (character) => html`
            <character-card .character=${character}></character-card>
          `,
        )}
      </div>
      <div class="pagination">
        <button
          class="page-btn"
          @click=${() => store.prevPage()}
          ?disabled=${store.page === 1}
        >
          ‹
        </button>

        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
          const page = Math.floor((store.page - 1) / 10) * 10 + num;

          if (page > store.totalPages) return "";

          return html`
            <button
              class="page-btn ${store.page === page ? "active" : ""}"
              @click=${() => {
                store.page = page;
                store.fetchCharacters();
              }}
            >
              ${page}
            </button>
          `;
        })}

        <button
          class="page-btn"
          @click=${() => store.nextPage()}
          ?disabled=${store.page === store.totalPages}
        >
          ›
        </button>
      </div>
    `;
  }
}

customElements.define("character-list", CharacterList);
