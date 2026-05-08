import { LitElement, html, css } from "lit";
import { store } from "../store/store.js";

import "../components/app-header/app-header.js";
import "../components/list/character-list.js";
import "../components/list/favorites-list.js";
import "../components/character-modal/character-modal.js";

import styles from "./home.styles.js";

class SngularTest extends LitElement {
  static styles = styles;
  constructor() {
    super();

    this.handleStoreChange = () => {
      this.requestUpdate();
    };
  }

  connectedCallback() {
    super.connectedCallback();

    store.addEventListener("change", this.handleStoreChange);

    store.fetchCharacters();
  }

  disconnectedCallback() {
    store.removeEventListener("change", this.handleStoreChange);

    super.disconnectedCallback();
  }

  render() {
    return html`
      <div class="container">
        <app-header></app-header>

        ${store.view === "home"
          ? html`<character-list></character-list>`
          : html`<favorites-list></favorites-list>`}

        <character-modal></character-modal>
      </div>
    `;
  }
}

customElements.define("sngular-test", SngularTest);
