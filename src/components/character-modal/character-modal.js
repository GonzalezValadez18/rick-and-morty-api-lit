import { LitElement, html, css } from "lit";
import { store } from "../../store/store.js";
import { BaseComponent } from "../base.js";

import styles from "./character-modal.styles.js";

class CharacterModal extends BaseComponent {
  static styles = styles;

  render() {
    const character = store.selectedCharacter;

    if (!character) return null;

    return html`
      <div class="background" @click=${() => store.closeModal()}>
        <div class="modal" @click=${(e) => e.stopPropagation()}>
          <img src=${character.image} alt=${character.name} />
          <h2>${character.name}</h2>
          <article class="block">
            <p class="status"><b>Estado:</b> ${character.status}</p>
            <p class="gender"><b>Género:</b> ${character.gender}</p>
          </article>
          <article class="block">
            <p class="species"><b>Especie:</b> ${character.species}</p>
            <p class="origin"><b>Origen:</b> ${character.origin.name}</p>
          </article>
          <p class="location"><b>Ubicación:</b> ${character.location.name}</p>

          <button @click=${() => store.closeModal()}>
            <strong>CERRAR ✖</strong>
          </button>
        </div>
      </div>
    `;
  }
}

customElements.define("character-modal", CharacterModal);
