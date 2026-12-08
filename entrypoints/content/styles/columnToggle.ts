export const columnToggleStyles = `
  .sm-col-hidden {
    display: none !important;
  }

  #searchResultsTable thead td.sm-col-toggle-host,
  #searchResultsTable thead th.sm-col-toggle-host,
  table.searchResultsTable thead td.sm-col-toggle-host,
  table.searchResultsTable thead th.sm-col-toggle-host {
    position: relative !important;
  }

  .sm-col-edge-toggle {
    position: absolute;
    top: 2px;
    right: 0;
    bottom: 2px;
    width: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-right: 2px solid transparent;
    background: transparent;
    color: transparent;
    font-size: 12px;
    font-weight: 700;
    line-height: 1;
    padding: 0;
    cursor: pointer;
    z-index: 5;
    transition:
      color 0.15s ease,
      border-color 0.15s ease,
      background-color 0.15s ease;
  }

  #searchResultsTable thead td.sm-col-toggle-host:hover .sm-col-edge-toggle:not(:disabled),
  #searchResultsTable thead th.sm-col-toggle-host:hover .sm-col-edge-toggle:not(:disabled),
  table.searchResultsTable thead td.sm-col-toggle-host:hover .sm-col-edge-toggle:not(:disabled),
  table.searchResultsTable thead th.sm-col-toggle-host:hover .sm-col-edge-toggle:not(:disabled),
  .sm-col-edge-toggle:hover:not(:disabled),
  .sm-col-edge-toggle:focus-visible:not(:disabled) {
    color: #dc2626;
    border-right-color: #94a3b8;
    background-color: rgba(255, 255, 255, 0.85);
  }

  .sm-col-edge-toggle:disabled {
    display: none;
  }

  /* --- Toolbar Sütunlar Menüsü --- */
  .sm-columns-btn-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
  }

  .sm-columns-btn {
    font-family: SHBGroteskLegacy, Roboto, sans-serif, inherit !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #334155 !important;
    background-color: #ffffff !important;
    border: 1px solid #cbd5e1 !important;
    border-radius: 4px !important;
    padding: 4px 10px !important;
    line-height: 16px !important;
    cursor: pointer !important;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
    transition: all 0.15s ease !important;
    user-select: none !important;
    vertical-align: middle !important;
    margin: 4px 0 4px 6px !important;
  }

  .sm-columns-btn:hover {
    background-color: #f8fafc !important;
    border-color: #94a3b8 !important;
    color: #0f172a !important;
  }

  .sm-columns-btn.is-active {
    border-color: #0284c7 !important;
    background-color: #f0f9ff !important;
    color: #0369a1 !important;
  }

  .sm-columns-badge {
    background-color: #0284c7;
    color: #ffffff;
    font-size: 9.5px;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 9999px;
    line-height: 12px;
  }

  .sm-columns-popover {
    position: absolute;
    top: calc(100% + 4px);
    left: 6px;
    min-width: 190px;
    background-color: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14);
    z-index: 9999;
    padding: 8px;
    font-family: SHBGroteskLegacy, Roboto, sans-serif, inherit;
  }

  .sm-columns-popover-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 6px;
    margin-bottom: 6px;
    border-bottom: 1px solid #e2e8f0;
    font-size: 11px;
    font-weight: 700;
    color: #334155;
  }

  .sm-columns-reset-btn {
    border: none;
    background: none;
    padding: 0;
    font-size: 10.5px;
    font-weight: 600;
    color: #0284c7;
    cursor: pointer;
  }

  .sm-columns-reset-btn:hover {
    text-decoration: underline;
  }

  .sm-columns-popover-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 240px;
    overflow-y: auto;
  }

  .sm-columns-popover-item {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 3px 4px;
    border-radius: 3px;
    font-size: 11.5px;
    color: #1e293b;
    cursor: pointer;
    user-select: none;
  }

  .sm-columns-popover-item:hover:not(.is-disabled) {
    background-color: #f1f5f9;
  }

  .sm-columns-popover-item.is-disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
