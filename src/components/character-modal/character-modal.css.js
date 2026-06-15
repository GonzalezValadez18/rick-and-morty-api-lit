import { css } from "lit-element";

export const styles = css`
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.65);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;

    .modal {
      width: 350px;
      heigth: 80vh;
      background: white;
      border-radius: 16px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justufy-content: center;
      align-items: end;

      .close {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 4px 8px;
        background: #ffe1e1;
        border: 2px solid #c73a3a;
        width: fit-content;
        cursor: pointer;
        margin-bottom: 20px;
        border-radius: 15px;
        color: #c73a3a;
        font-weight: bold;
        transition: all 0.2s ease-in-out;

        &:hover {
          background: #c73a3a;
          color: white;
        }
      }

      img {
        width: 100%;
        border-radius: 12px;
      }

      h2 {
        width: 100%;
        text-align: center;
      }

      .info {
        width: 100%;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 10px;
        p {
          border-radius: 15px;
          padding: 5px 15px;
          margin: 0;
        }
        .status {
          background: #ccefff;
        }
        .species {
          background: #ccd5ff;
        }
        .gender {
          background: #ccffda;
        }
        .origin {
          background: #f7f6ce;
        }
        .location {
          background: #fae9d2;
        }
      }
    }
  }
`;
