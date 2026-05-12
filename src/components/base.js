import { LitElement } from "lit";
import { store } from "../store/store.js";

export class BaseComponent extends LitElement {
  constructor() {
    super();
    this.store = store;    

    this.handleStoreChange = () => {
      this.requestUpdate();
    };
  }

  connectedCallback() {
    super.connectedCallback();

    store.addEventListener("change", this.handleStoreChange);
  }

  disconnectedCallback() {
    store.removeEventListener("change", this.handleStoreChange);

    super.disconnectedCallback();
  }
}
