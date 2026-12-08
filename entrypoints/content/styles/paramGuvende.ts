export const paramGuvendeStyles = `
  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue {
    position: relative;
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container {
    position: absolute !important;
    top: auto !important;
    right: 6px !important;
    bottom: 8px !important;
    left: auto !important;
    z-index: 4;
    display: inline-flex;
    align-items: center;
    width: auto;
    min-width: 16px;
    max-width: 16px;
    height: 16px;
    margin: 0 !important;
    overflow: hidden;
    background-position: 0 50%;
    background-size: contain;
    transition: max-width 0.2s ease;
    cursor: default;
  }

  html.sm-compact-param-guvende.sm-compact-mini #searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende.sm-compact-mini table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende.sm-compact-hidden #searchResultsTable td.searchResultsTitleValue .paris-attribute-container,
  html.sm-compact-param-guvende.sm-compact-hidden table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container {
    top: auto !important;
    right: 6px !important;
    bottom: 10px !important;
    left: auto !important;
    transform: none !important;
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container .paris-attribute,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container .paris-attribute {
    margin: 0 0 0 16px;
    padding-right: 2px;
    opacity: 0;
    line-height: 16px;
    transition: opacity 0.15s ease;
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover {
    max-width: 130px;
    z-index: 8;
  }

  html.sm-compact-param-guvende #searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover .paris-attribute,
  html.sm-compact-param-guvende table.searchResultsTable td.searchResultsTitleValue .paris-attribute-container:hover .paris-attribute {
    opacity: 1;
  }
`;
