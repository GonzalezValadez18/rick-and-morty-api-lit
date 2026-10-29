import { LitElement, html } from "lit";

import { styles } from "./character-modal.css";

class CharacterModal extends LitElement {
  constructor() {
    super();

    this.character = null;
  }

  static get is() {
    return "character-modal";
  }

  static get properties() {
    return {
      character: { type: Object },
    };
  }

  static get styles() {
    return styles;
  }

  closeModal() {
    this.dispatchEvent(
      new CustomEvent("close-modal", {
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    if (!this.character) return "";

    return html`
      <section class="overlay" @click=${this.closeModal}>
        <article class="modal" @click=${(event) => event.stopPropagation()}>
          <button class="close" @click=${this.closeModal}>CERRAR ✖</button>

          <img src="${this.character.image}" alt="${this.character.name}" />

          <h2>${this.character.name}</h2>
          <section class="info">
            <p class="status">
              <strong>Status:</strong> ${this.character.status}
            </p>
            <p class="species">
              <strong>Species:</strong> ${this.character.species}
            </p>
            <p class="gender">
              <strong>Gender:</strong> ${this.character.gender}
            </p>
            <p class="origin">
              <strong>Origin:</strong> ${this.character.origin}
            </p>
            <p class="location">
              <strong>Location:</strong> ${this.character.location}
            </p>
          </section>
        </article>
      </section>
    `;
  }
}

customElements.define(CharacterModal.is, CharacterModal);
