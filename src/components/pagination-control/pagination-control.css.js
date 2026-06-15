import { css } from "lit-element";

export const styles = css`
  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    margin-top: 32px;
  }

  .page-button {
    min-width: 34px;
    height: 34px;
    border: 1px solid #e5e7eb;
    background: #ffffff;
    color: #2563eb;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    padding: 0 10px;
  }

  .page-button:hover:not(:disabled):not(.active) {
    background: #f3f6ff;
  }

  .page-button.active {
    background: #2563eb;
    color: #ffffff;
    border-color: #2563eb;
  }

  .page-button:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  .arrow {
    font-weight: bold;
  }
`;
