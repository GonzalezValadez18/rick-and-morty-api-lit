import { LitElement, html, css } from "lit";
import { store } from "../../store/store.js";

import styles from "./character-card.styles.js";

class CharacterCard extends LitElement {
  static styles = styles;

  static properties = {
    character: { type: Object },
    favoriteMode: { type: Boolean },
  };

  connectedCallback() {
    super.connectedCallback();

    store.addEventListener("change", () => {
      this.requestUpdate();
    });
  }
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
