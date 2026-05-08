import { html } from "lit";
import { BaseComponent } from "../base.js";

import styles from "./character-card.styles.js";

class CharacterCard extends BaseComponent {
  static styles = styles;

  render() {
    const character = this.character;

    return html`
      <div class="card">
        <img
          src=${character.image}
          alt=${character.name}
          @click=${() => this.store.openModal(character)}
        />

        <h3>${character.name}</h3>

        <button
          class="favorite-btn ${this.store.isFavorite(character) ? "active" : ""}"
          @click=${() => this.store.toggleFavorite(character)}
        >
          ★
        </button>
      </div>
    `;
  }
}

customElements.define("character-card", CharacterCard);
