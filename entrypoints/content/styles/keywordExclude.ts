export const SM_APP_ICON_SVG = `<svg class="sm-exclude-app-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#ffda00"/><g stroke="#18181b" stroke-width="2.6" stroke-linecap="square"><line x1="6" y1="25" x2="15" y2="-1"/><line x1="11" y1="25" x2="20" y2="-1"/><line x1="16" y1="25" x2="25" y2="-1"/></g><path d="M18.5 6.5H8.5C6.5 6.5 5.5 7.7 5.5 9.2C5.5 10.8 6.8 11.8 9 12L15 12.6C17.2 12.8 18.5 13.8 18.5 15.5C18.5 17.2 17.2 18.2 15 18.2H5.5" fill="none" stroke="#ffda00" stroke-width="2.8" stroke-linecap="round"/></svg>`;

export const keywordExcludeStyles = `
  /* --- Sol Panel: Native filterByKeyword Yapısına Küçük Eklenti Uyumları --- */
  .search-left .sm-exclude-app-icon {
    display: inline-block;
    width: 13px;
    height: 13px;
    margin-right: 6px;
    vertical-align: -2px;
    flex-shrink: 0;
  }

  .search-left .sm-exclude-keyword-section .collapseTitle,
  .search-left .sm-exclude-category-section .collapseTitle {
    padding-right: 46px;
  }

  .search-left .sm-exclude-info {
    position: absolute;
    right: 28px;
    top: 50%;
    transform: translateY(-50%);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background-color: #cbd5e1;
    color: #475569;
    font-size: 9.5px;
    font-weight: 700;
    line-height: 14px;
    text-align: center;
    cursor: help;
    z-index: 6;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .search-left .sm-exclude-info:hover,
  .search-left .sm-exclude-info:focus-visible {
    background-color: #438ed8;
    color: #ffffff;
    outline: none;
  }

  .search-left .sm-exclude-tooltip {
    display: none;
    position: absolute;
    left: 22px;
    top: -6px;
    width: 245px;
    padding: 9px 11px;
    background-color: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.14);
    color: #334155;
    font-size: 11px;
    font-weight: 400;
    line-height: 1.45;
    text-align: left;
    white-space: normal;
    z-index: 9999;
    pointer-events: none;
  }

  .search-left .sm-exclude-info:hover .sm-exclude-tooltip,
  .search-left .sm-exclude-info:focus-visible .sm-exclude-tooltip {
    display: block;
  }

  .search-left .sm-exclude-keyword-section.is-collapsed .collapseContent,
  .search-left .sm-exclude-category-section.is-collapsed .collapseContent {
    display: none;
  }

  .search-left .filterByKeyword li .sm-exclude-add-btn {
    display: none;
  }

  .search-left .filterByKeyword li:focus-within .sm-exclude-add-btn {
    display: inline-block;
  }

  .search-left .sm-exclude-select {
    display: block;
    width: 170px;
    height: 30px;
    margin-bottom: 6px;
    padding: 4px 6px;
    font-family: SHBGroteskLegacy, Roboto, sans-serif;
    font-size: 12px;
    color: #292d2e;
    background-color: #ffffff;
    border: 1px solid #c0c0c0;
    border-radius: 2px;
    box-sizing: border-box;
  }

  .search-left .sm-exclude-tags {
    clear: both;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 8px 15px 0 0;
  }

  .search-left .sm-exclude-tags:empty {
    display: none;
  }

  /* #currentSearchFilters dışındaki alanda facetedFilteredLink stilini koru */
  .search-left .sm-exclude-tags a.facetedFilteredLink.sm-exclude-tag {
    position: relative;
    display: inline-block;
    float: none;
    max-width: 100%;
    padding: 5px 25px 4px 7px;
    margin: 0;
    background-color: #eeeeee;
    color: #666666;
    border-radius: 2px;
    font-size: 12px;
    font-weight: 400;
    line-height: 14px;
    letter-spacing: 0.12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-decoration: none;
    box-sizing: border-box;
  }

  .search-left .sm-exclude-tags a.facetedFilteredLink.sm-exclude-tag:hover {
    background-color: #e0e0e0;
    color: #444444;
  }

  .search-left .sm-exclude-tags a.facetedFilteredLink.sm-exclude-tag::after {
    content: '×';
    position: absolute;
    top: 50%;
    right: 6px;
    transform: translateY(-50%);
    width: 11px;
    height: 11px;
    background-color: #f98d01;
    color: #ffffff;
    border-radius: 1px;
    font-size: 10px;
    font-weight: 700;
    line-height: 11px;
    text-align: center;
  }

  .search-left .sm-exclude-meta {
    clear: both;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 15px 0 0;
    font-size: 11px;
    color: #666666;
  }

  .search-left .sm-exclude-clear-btn {
    background: none;
    border: none;
    padding: 0;
    font-size: 11px;
    color: #00339f;
    cursor: pointer;
  }

  .search-left .sm-exclude-clear-btn:hover {
    text-decoration: underline;
  }

  /* --- Hariç Tutulan Satırların Gizlenmesi --- */
  #searchResultsTable tr.searchResultsItem.sm-excluded-keyword-listing,
  table.searchResultsTable tr.searchResultsItem.sm-excluded-keyword-listing,
  #searchResultsGallery td.searchResultsGalleryItem.sm-excluded-keyword-listing,
  table.searchResultsGallery td.searchResultsGalleryItem.sm-excluded-keyword-listing,
  #searchResultsTable tr.searchResultsItem.sm-excluded-category-listing,
  table.searchResultsTable tr.searchResultsItem.sm-excluded-category-listing,
  #searchResultsGallery td.searchResultsGalleryItem.sm-excluded-category-listing,
  table.searchResultsGallery td.searchResultsGalleryItem.sm-excluded-category-listing {
    display: none !important;
  }
`;
