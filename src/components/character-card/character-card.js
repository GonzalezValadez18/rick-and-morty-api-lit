import { html } from "lit";
import { store } from "../../store/store.js";
import { BaseComponent } from "../base.js";

import styles from "./character-card.styles.js";

class CharacterCard extends BaseComponent {
  static styles = styles;

  static properties = {
    character: { type: Object },
    favoriteMode: { type: Boolean },
  };

  render() {
    const character = this.character;

    return html`
      <div class="card">
        <img
          src=${character.image}
          alt=${character.name}
          @click=${() => store.openModal(character)}
        />

        <h3>${character.name}</h3>

        <button
          class="favorite-btn ${store.isFavorite(character) ? "active" : ""}"
          @click=${() => store.toggleFavorite(character)}
        >
          ★
        </button>
      </div>
    `;
  }
}

customElements.define("character-card", CharacterCard);
