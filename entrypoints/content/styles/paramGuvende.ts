export const paramGuvendeStyles = `
  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue {
    position: relative;
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container {
    position: absolute !important;
    top: auto !important;
    right: 12px !important;
    bottom: 8px !important;
    left: auto !important;
    z-index: 4;
    display: inline-flex;
    align-items: center;
    width: auto;
    min-width: 18px;
    max-width: 18px;
    height: 18px;
    margin: 0 !important;
    overflow: hidden;
    background-position: 2px 50%;
    background-size: 14px 14px;
    border: 1px solid transparent;
    border-radius: 3px;
    transition:
      max-width 0.2s ease,
      background-color 0.15s ease,
      border-color 0.15s ease,
      box-shadow 0.15s ease;
    cursor: default;
  }

  html.sm-compact-param-guvende.sm-compact-mini #searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende.sm-compact-mini table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende.sm-compact-hidden #searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende.sm-compact-hidden table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container {
    top: auto !important;
    right: 30px !important;
    bottom: 9px !important;
    left: auto !important;
    transform: none !important;
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container .paris-attribute,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container .paris-attribute {
    margin: 0 0 0 19px;
    padding-right: 6px;
    opacity: 0;
    line-height: 16px;
    transition: opacity 0.15s ease;
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover {
    max-width: 130px;
    z-index: 8;
    background-color: #ffffff;
    border-color: #bfe5e1;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover .paris-attribute,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover .paris-attribute {
    opacity: 1;
  }
`;
