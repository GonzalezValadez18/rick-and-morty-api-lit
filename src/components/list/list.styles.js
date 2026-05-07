import { css } from "lit-element";

export default css`
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 16px;
    background-color: #f4f4f4;
    padding: 30px;
    border-radius: 10px;
  }

  .pagination {
    margin-top: 30px;
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 20px;
    .page-btn {
      width: 48px;
      height: 48px;
      border-radius: 8px;
      border: 1px solid #dcdcdc;
      background: white;
      font-size: 20px;
      font-weight: bold;
      cursor: pointer;
      &.active {
        border: 2px solid #4f46e5;
        color: #4f46e5;
      }
      &:disabled {
        background: #d1d5db;
        color: white;
        cursor: not-allowed;
      }
    }
  }
`;
