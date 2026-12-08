export const paramGuvendeStyles = `
  html.sm-compact-param-guvende #searchResultsTable .paris-attribute-container,
  html.sm-compact-param-guvende table.searchResultsTable .paris-attribute-container {
    display: inline-block;
    width: auto;
    min-width: 16px;
    max-width: 16px;
    height: 16px;
    overflow: hidden;
    vertical-align: middle;
    background-position: 0 50%;
    background-size: 15px 15px;
    border-radius: 3px;
    transition: max-width 0.2s ease, background-color 0.15s ease;
    cursor: default;
  }

  html.sm-compact-param-guvende #searchResultsTable .paris-attribute-container .paris-attribute,
  html.sm-compact-param-guvende table.searchResultsTable .paris-attribute-container .paris-attribute {
    opacity: 0;
    transition: opacity 0.15s ease;
    padding-right: 4px;
  }

  html.sm-compact-param-guvende #searchResultsTable .paris-attribute-container:hover,
  html.sm-compact-param-guvende table.searchResultsTable .paris-attribute-container:hover {
    max-width: 130px;
    background-color: rgba(0, 166, 152, 0.08);
  }

  html.sm-compact-param-guvende #searchResultsTable .paris-attribute-container:hover .paris-attribute,
  html.sm-compact-param-guvende table.searchResultsTable .paris-attribute-container:hover .paris-attribute {
    opacity: 1;
  }
`;
