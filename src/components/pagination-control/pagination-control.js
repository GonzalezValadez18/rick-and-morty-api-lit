import { LitElement, html } from "lit-element";
import { styles } from "./pagination-control.css";

class PaginationControl extends LitElement {
  constructor() {
    super();
    this.currentPage = 1;
    this.totalPages = 1;
  }

  static get is() {
    return "pagination-control";
  }

  static get properties() {
    return {
      currentPage: { type: Number },
      totalPages: { type: Number },
    };
  }

  static get styles() {
    return styles;
  }

  changePage(page) {
    if (page < 1 || page > this.totalPages || page === this.currentPage) return;
    this.goToUp();

    this.dispatchEvent(
      new CustomEvent("change-page", {
        detail: { page },
        bubbles: true,
        composed: true,
      }),
    );
  }

  getPages() {
    const blockSize = 10;
    const currentBlock = Math.floor((this.currentPage - 1) / blockSize);
    const startPage = currentBlock * blockSize + 1;
    const endPage = Math.min(startPage + blockSize - 1, this.totalPages);

    return Array.from(
      { length: endPage - startPage + 1 },
      (_, index) => startPage + index,
    );
  }
  goToUp() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  render() {
    const pages = this.getPages();

    return html`
      <div class="pagination">
        <button
          class="page-button arrow"
          ?disabled=${this.currentPage === 1}
          @click=${() => this.changePage(this.currentPage - 1)}
        >
          &#60;
        </button>

        ${pages.map(
          (page) => html`
            <button
              class="page-button ${this.currentPage === page ? "active" : ""}"
              @click=${() => this.changePage(page)}
            >
              ${page}
            </button>
          `,
        )}

        <button
          class="page-button arrow"
          ?disabled=${this.currentPage === this.totalPages}
          @click=${() => this.changePage(this.currentPage + 1)}
        >
          &gt;
        </button>
      </div>
    `;
  }
}

customElements.define(PaginationControl.is, PaginationControl);
