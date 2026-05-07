import { css } from "lit-element";

export default css`
  header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
    .title {
      text-align: center;
      font-size: 34px;
      font-weight: bold;
      margin-bottom: 0;
    }
    .subtitle {
      text-align: center;
      font-size: 24px;
      font-weight: bold;
      margin-top: 0;
    }
    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .container-search {
        position: relative;
        width: 250px;
        input {
          width: 250px;
          height: 40px;
          padding: 0 10px;
          padding-left: 40px;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          background-color: #f0f0f0;
        }
        img {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          width: 18px;
        }
      }

      .btns {
        width: auto;
        height: 40px;
        display: flex;
        align-items: center;
        gap: 10px;
        justify-content: space-around;
        padding: 0 10px;
        border: none;
        cursor: pointer;
        border-radius: 10px;
        font-size: 16px;
        background-color: #f0f0f0;
        transition: background-color 0.3s ease-in-out;
        &:hover {
          background-color: #e0e0e0;
        }
        img {
          height: 85%;
        }
      }
    }
  }
`;
