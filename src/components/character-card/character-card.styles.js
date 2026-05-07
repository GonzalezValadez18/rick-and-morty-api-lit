import { css } from "lit-element";

export default css`
  .card {
    border: 1px solid #ddd;
    border-radius: 10px;
    padding: 15px;
    text-align: center;
    background: white;
    position: relative;

    img {
      width: 100%;
      border-radius: 10px;
      cursor: pointer;
    }
    h3 {
      text-align: start;
      margin: 0;
      margin-top: 10px;
    }

    .favorite-btn {
      position: absolute;
      bottom: 10px;
      right: 10px;
      display: flex;
      line-height: 1;
      align-items: center;
      justify-content: center;
      border: none;
      background-color: #f0f0f0;
      border-radius: 50%;
      width: 30px;
      height: 30px;
      font-size: 24px;
      cursor: pointer;
      color: #d8d6d6;
      transition: color 0.3s ease-in-out;
      &:hover {
        color: #2d68a2;
      }
      &.active {
        color: #2d68a2;
        &:hover {
          color: #d8d6d6;
        }
      }
    }
  }
`;
