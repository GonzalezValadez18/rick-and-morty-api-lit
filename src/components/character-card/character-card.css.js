import { css } from "lit-element";

export const styles = css`
  .card {
    border: 1px solid #ddd;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    background: white;
    padding-top: 20px;

    img {
      width: 90%;
      display: block;
      margin: 0 auto;
      border-radius: 10px;
    }

    .content {
      width: 80%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      margin: auto;

      h3 {
        font-size: 16px;
      }
      button {
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        border: none;
        border-radius: 50%;
        font-size: 30px;
        color: #0047ab;
      }
    }
  }
`;
