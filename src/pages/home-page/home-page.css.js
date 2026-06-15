import { css } from "lit-element";

export const styles = css`
  .page {
    width: 90%;
    margin: 0 auto;
    padding: 24px;
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 16px;
      background: #ebeaea;
      padding: 20px;
      border-radius: 15px;
    }
  }

`;
