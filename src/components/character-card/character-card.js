import { LitElement, html } from "lit-element";

import { styles } from "./character-card.css";
import "../character-modal/character-modal";

class CharacterCard extends LitElement {
  constructor() {
    super();

    this.character = {};
    this.showModal = false;
  }

  static get is() {
    return "character-card";
  }

  static get properties() {
    return {
      character: { type: Object },
      showModal: { type: Boolean },
    };
  }

  static get styles() {
    return styles;
  }

  get isFavorite() {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    return favorites.some((fav) => fav.id === this.character.id);
  }

  openCharacter() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  toggleFavorite(event) {
    event.stopPropagation();

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const isFav = this.isFavorite;

    if (isFav) {
      favorites = favorites.filter((fav) => fav.id !== this.character.id);
    } else {
      favorites = [...favorites, this.character];
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    this.requestUpdate();

    this.dispatchEvent(
      new CustomEvent("favorite-changed", {
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <article class="card" @click=${this.openCharacter}>
        <img src="${this.character.image}" alt="${this.character.name}" />

        <div class="content">
          <h3>${this.character.name}</h3>

          <button @click=${this.toggleFavorite}>
            ${this.isFavorite ? "★" : "☆"}
          </button>
        </div>

        <character-modal
          .character=${this.showModal ? this.character : null}
          @close-modal=${this.closeModal}
        ></character-modal>
      </article>
    `;
  }
}

customElements.define(CharacterCard.is, CharacterCard);
