import { html } from "lit";
import { BaseComponent } from "../base.js";

import "../character-card/character-card.js";

import styles from "./list.styles.js";

class CharacterList extends BaseComponent {
  static styles = styles;

  render() {
    return html`
      <div class="grid">
        ${this.store.characters.map(
      (character) => html`
            <character-card .character=${character}></character-card>
          `,
    )}
      </div>
      <div class="pagination">
        <button
          class="page-btn"
          @click=${() => {
        this.store.prevPage();
        this.store.topBehavior();
      }}          
      ?disabled=${this.store.page === 1}
          
        >
          ‹
        </button>

        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
        const page = Math.floor((this.store.page - 1) / 10) * 10 + num;

        if (page > this.store.totalPages) return "";

        return html`
            <button
              class="page-btn ${this.store.page === page ? "active" : ""}"
              @click=${() => {
            this.store.page = page;
            this.store.topBehavior();
            this.store.fetchCharacters();
          }}
            >
              ${page}
            </button>
          `;
      })}

        <button
          class="page-btn"
          @click=${() => {
        this.store.prevPage();
        this.store.topBehavior();
      }}
          ?disabled=${this.store.page === this.store.totalPages}
        >
          ›
        </button>
      </div>
    `;
  }
}

customElements.define("character-list", CharacterList);
