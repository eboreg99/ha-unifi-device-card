import { css } from "lit";

export const cardStyles = css`
  :host {
    --udc-tile-size: 44px;
    --udc-tile-color: #1d6fe0;
    --udc-tile-color-2: #0a4fb8;
    --udc-ok-color: var(--success-color, #43a047);
    --udc-bad-color: var(--error-color, #db4437);
    --udc-warn-color: var(--warning-color, #ffa600);
  }

  ha-card {
    padding: 16px;
    height: 100%;
    box-sizing: border-box;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    cursor: pointer;
  }

  .tile {
    flex: none;
    width: var(--udc-tile-size);
    height: var(--udc-tile-size);
    border-radius: 10px;
    background: linear-gradient(160deg, var(--udc-tile-color), var(--udc-tile-color-2));
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    --mdc-icon-size: 26px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  }

  .tile.offline {
    filter: grayscale(1);
    opacity: 0.6;
  }

  .title {
    min-width: 0;
  }

  .name {
    font-weight: 600;
    font-size: 1.05em;
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .subtitle {
    color: var(--secondary-text-color);
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    column-gap: 24px;
    row-gap: 4px;
    padding: 4px 0;
    line-height: 1.5;
  }

  .row .item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--udc-bad-color);
  }

  .dot.connected {
    background: var(--udc-ok-color);
  }

  .dot.transition {
    background: var(--udc-warn-color);
  }

  .label {
    color: var(--secondary-text-color);
  }

  .value {
    font-variant-numeric: tabular-nums;
  }

  button.link {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    color: var(--primary-text-color);
    text-decoration: underline;
    cursor: pointer;
  }

  button.link.confirm {
    color: var(--udc-bad-color);
  }

  button.link:disabled {
    color: var(--disabled-text-color);
    cursor: default;
  }

  .toggle-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-top: 8px;
  }

  button.toggle {
    position: relative;
    width: 40px;
    height: 22px;
    flex: none;
    border-radius: 11px;
    border: 1px solid var(--divider-color, #ccc);
    background: var(--secondary-background-color, #e0e0e0);
    padding: 0;
    cursor: pointer;
    transition: background 0.2s;
  }

  button.toggle::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--secondary-text-color, #666);
    transition: transform 0.2s, background 0.2s;
  }

  button.toggle[aria-checked="true"] {
    background: var(--primary-color, #03a9f4);
    border-color: var(--primary-color, #03a9f4);
  }

  button.toggle[aria-checked="true"]::after {
    transform: translateX(18px);
    background: #fff;
  }

  button.toggle:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .warning {
    color: var(--secondary-text-color);
  }
`;
