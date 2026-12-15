export const toolbarStyles = `
  /* --- Sahibinden Native Toolbar Entegrasyon Grubu --- */
  .sm-toolbar-actions-group {
    float: right !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    margin-top: 4px !important;
    margin-right: 12px !important;
    height: 26px !important;
    vertical-align: middle !important;
  }

  .sm-toolbar-actions-group.sm-toolbar-fallback {
    float: none !important;
    display: flex !important;
    margin: 8px 0 !important;
    clear: both !important;
  }

  /* Toolbar İçindeki Butonların Ortak Native Tarzı */
  .sm-toolbar-actions-group .sm-unvisited-opener-btn,
  .sm-toolbar-actions-group .sm-listing-filter-btn,
  .sm-toolbar-actions-group .sm-compact-toggle-btn,
  .sm-toolbar-actions-group .sm-csv-export-btn {
    font-family: SHBGroteskLegacy, Roboto, sans-serif, inherit !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    height: 25px !important;
    line-height: 23px !important;
    padding: 0 9px !important;
    border-radius: 2px !important;
    border: 1px solid #dbdbdb !important;
    background: #ffffff !important;
    color: #333333 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    margin: 0 !important;
    box-shadow: none !important;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease !important;
    vertical-align: middle !important;
    user-select: none !important;
    box-sizing: border-box !important;
  }

  .sm-toolbar-actions-group .sm-unvisited-opener-btn:hover,
  .sm-toolbar-actions-group .sm-listing-filter-btn:hover,
  .sm-toolbar-actions-group .sm-compact-toggle-btn:hover,
  .sm-toolbar-actions-group .sm-csv-export-btn:hover {
    background: #f5f5f5 !important;
    border-color: #c2c2c2 !important;
    color: #111111 !important;
    box-shadow: none !important;
  }

  .sm-toolbar-actions-group .sm-unvisited-opener-btn:active,
  .sm-toolbar-actions-group .sm-listing-filter-btn:active,
  .sm-toolbar-actions-group .sm-compact-toggle-btn:active,
  .sm-toolbar-actions-group .sm-csv-export-btn:active {
    transform: scale(0.98) !important;
  }

  /* Alt Sayfalama (.pageNavigator) İçindeki Tümünü Yükle Butonu */
  .pageNavigator .sm-load-all-li {
    display: inline-block !important;
    width: auto !important;
    min-width: max-content !important;
    height: auto !important;
    vertical-align: baseline !important;
    margin-left: 10px !important;
  }

  .pageNavigator .sm-load-all-btn {
    font-family: SHBGroteskLegacy, Roboto, sans-serif, inherit !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    width: auto !important;
    min-width: max-content !important;
    white-space: nowrap !important;
    height: 30px !important;
    line-height: 28px !important;
    padding: 0 12px !important;
    border-radius: 2px !important;
    border: 1px solid #dedede !important;
    background: #ffffff !important;
    color: #039 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    transition: background-color 0.15s ease, border-color 0.15s ease !important;
    box-sizing: border-box !important;
  }

  .pageNavigator .sm-load-all-btn:hover:not(:disabled) {
    background: #f5f5f5 !important;
    border-color: #999 !important;
  }

  .pageNavigator .sm-load-all-btn:disabled {
    opacity: 0.75 !important;
    cursor: default !important;
    color: #166534 !important;
    border-color: #bbf7d0 !important;
    background: #f0fdf4 !important;
  }
`;
