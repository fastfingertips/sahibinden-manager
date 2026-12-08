export const keywordExcludeStyles = `
  /* --- Sol Panel: Native Sahibinden Yapısına Küçük Eklenti Uyumları --- */
  .search-left .sm-exclude-keyword-section .sm-exclude-brand-badge,
  .search-left .sm-exclude-category-section .sm-exclude-brand-badge {
    display: inline-block !important;
    margin-left: 5px !important;
    padding: 1px 4px !important;
    font-size: 9px !important;
    font-weight: 700 !important;
    line-height: 12px !important;
    color: #ffffff !important;
    background-color: #438ed8 !important;
    border-radius: 2px !important;
    vertical-align: middle !important;
  }

  .search-left .sm-exclude-keyword-section.is-collapsed .collapseContent,
  .search-left .sm-exclude-category-section.is-collapsed .collapseContent {
    display: none !important;
  }

  .search-left .sm-exclude-add-btn {
    display: inline-block !important;
  }

  .search-left .sm-exclude-select {
    width: 170px !important;
    height: 30px !important;
    margin-bottom: 6px !important;
    padding: 4px 6px !important;
    font-family: SHBGroteskLegacy, Roboto, sans-serif !important;
    font-size: 12px !important;
    color: #292d2e !important;
    background-color: #ffffff !important;
    border: 1px solid #c0c0c0 !important;
    border-radius: 2px !important;
    box-sizing: border-box !important;
  }

  .search-left .sm-exclude-tags {
    display: flex !important;
    flex-wrap: wrap !important;
    margin-top: 8px !important;
    padding-right: 12px !important;
  }

  .search-left .sm-exclude-tags:empty {
    display: none !important;
  }

  .search-left .sm-exclude-tags a.facetedFilteredLink.sm-exclude-tag {
    float: none !important;
    max-width: 100% !important;
    text-overflow: ellipsis !important;
  }

  .search-left .sm-exclude-meta {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-right: 15px !important;
    margin-top: 6px !important;
    font-size: 11px !important;
    color: #666666 !important;
  }

  .search-left .sm-exclude-clear-btn {
    background: none !important;
    border: none !important;
    padding: 0 !important;
    font-size: 11px !important;
    color: #00339f !important;
    cursor: pointer !important;
  }

  .search-left .sm-exclude-clear-btn:hover {
    text-decoration: underline !important;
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
