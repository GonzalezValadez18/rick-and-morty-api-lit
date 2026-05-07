import { css } from "lit-element";

export default css`
  .background {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    .modal {
      display: flex;
      flex-direction: column;
      position: relative;
      background: white;
      padding: 20px;
      border-radius: 12px;
      width: 400px;
      text-align: center;
      p {
        width: auto;
        text-align: center;
        padding: 5px 10px;
        font-size: 14px;
        border-radius: 50px;
      }
      img {
        width: 100%;
        border-radius: 10px;
        margin-top: 30px;
      }
      button {
        position: absolute;
        top: 10px;
        right: 10px;
        padding: 6px 8px;
        cursor: pointer;
        border: none;
        background-color: #ffe1e1;
        color: red;
        font-style: bold;
        border-radius: 50px;
        font-size: 12px;
        transition: all 0.2s ease-in-out;

        &:hover {
          background-color: #facfcf;
        }
      }
      h2 {
        font-size: 20px;
      }
      .block {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 10px;

        .status {
          background-color: #ccefff;
        }
        .gender {
          background-color: #ccd5ff;
        }
        .species {
          background-color: #ccffda;
        }
        .origin {
          background-color: #f7f6ce;
        }
      }
      .location {
        background-color: #fae9d2;
      }
    }
  }
`;
