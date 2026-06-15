import { css } from "lit-element";

export const styles = css`
  .header {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-bottom: 24px;
    width: 100%;

    .content {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    nav {
      display: flex;
      gap: 12px;

      .favorites {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 170px;
        height: 50px;
        background: #ebeaea;
        border: none;
        border-radius: 10px;
        padding: 0;
        transition: all 0.2s ease-in-out;

        &:hover {
          background: #dddcdc;
        }

        p {
          margin-left: 15px;
          font-size: 14px;
          font-weight: 600;
        }
        img {
          height: 100%;
          width: 50px;
        }
      }
      .home {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 170px;
        height: 50px;
        background: #ebeaea;
        border: none;
        border-radius: 10px;
        padding: 0;
        transition: all 0.2s ease-in-out;

        &:hover {
          background: #dddcdc;
        }

        p {
          margin-right: 35px;
          font-size: 14px;
          font-weight: 600;
        }
        img {
          height: 100%;
          width: 50px;
        }
      }
    }

    button {
      cursor: pointer;
      padding: 8px 16px;
    }

    input {
      max-width: 320px;
      padding: 10px;
    }
  }
`;
