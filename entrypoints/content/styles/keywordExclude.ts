export const keywordExcludeStyles = `
  /* --- Sol Panel: Kelime / Kategori Hariç Tut (Sahibinden Manager) --- */
  .search-left .sm-exclude-keyword-section,
  .search-left .sm-exclude-category-section {
    width: 200px !important;
    margin: 0 0 2px 0 !important;
    padding: 0 !important;
    font-family: SHBGroteskLegacy, Roboto, sans-serif !important;
    font-size: 12px !important;
    color: #292d2e !important;
    box-sizing: border-box !important;
  }

  .search-left .sm-exclude-keyword-section dl,
  .search-left .sm-exclude-category-section dl {
    width: 200px !important;
    background-color: #f4f4f4 !important;
    border-bottom: 1px solid #e6e6e6 !important;
    border-radius: 0 0 3px 3px !important;
    padding: 0 !important;
    margin: 0 !important;
    box-sizing: border-box !important;
  }

  .search-left .sm-exclude-keyword-section.sm-has-active .sm-exclude-title,
  .search-left .sm-exclude-category-section.sm-has-active .sm-exclude-title {
    color: #f98d01 !important;
  }

  .search-left .sm-exclude-select {
    width: 100% !important;
    height: 28px !important;
    margin-bottom: 5px !important;
    padding: 3px 6px !important;
    font-family: SHBGroteskLegacy, Roboto, sans-serif !important;
    font-size: 11.5px !important;
    color: #292d2e !important;
    background-color: #ffffff !important;
    border: 1px solid #c0c0c0 !important;
    border-radius: 2px !important;
    box-sizing: border-box !important;
    outline: none !important;
    cursor: pointer !important;
  }

  .search-left .sm-exclude-select:focus {
    border-color: #438ed8 !important;
  }

  .search-left .sm-exclude-title {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
    font-size: 14px !important;
    font-weight: 700 !important;
    color: #292d2e !important;
    background-color: #f4f4f4 !important;
    padding: 12px 12px 10px 12px !important;
    margin: 0 !important;
    cursor: pointer !important;
    user-select: none !important;
    box-sizing: border-box !important;
  }

  .search-left .sm-exclude-title-left {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    min-width: 0 !important;
  }

  .search-left .sm-exclude-brand-badge {
    font-size: 9px !important;
    font-weight: 700 !important;
    letter-spacing: 0.04em !important;
    color: #ffffff !important;
    background-color: #417abb !important;
    border-radius: 2px !important;
    padding: 1px 5px !important;
    line-height: 13px !important;
    flex-shrink: 0 !important;
  }

  .search-left .sm-exclude-chevron {
    font-size: 10px !important;
    color: #666666 !important;
    transition: transform 0.15s ease !important;
    line-height: 1 !important;
  }

  .search-left .sm-exclude-keyword-section.is-collapsed .sm-exclude-chevron,
  .search-left .sm-exclude-category-section.is-collapsed .sm-exclude-chevron {
    transform: rotate(-90deg) !important;
  }

  .search-left .sm-exclude-keyword-section.is-collapsed .sm-exclude-content,
  .search-left .sm-exclude-category-section.is-collapsed .sm-exclude-content {
    display: none !important;
  }

  .search-left .sm-exclude-content {
    padding: 2px 12px 12px 12px !important;
    margin: 0 !important;
    box-sizing: border-box !important;
  }

  .search-left .sm-exclude-input-row {
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .search-left .sm-exclude-input {
    flex: 1 !important;
    min-width: 0 !important;
    height: 28px !important;
    padding: 4px 6px !important;
    font-family: SHBGroteskLegacy, Roboto, sans-serif !important;
    font-size: 12px !important;
    color: #000000 !important;
    background-color: #ffffff !important;
    border: 1px solid #c0c0c0 !important;
    border-radius: 2px !important;
    box-sizing: border-box !important;
    outline: none !important;
  }

  .search-left .sm-exclude-input:focus {
    border-color: #438ed8 !important;
  }

  .search-left .sm-exclude-add-btn {
    height: 28px !important;
    padding: 0 8px !important;
    font-family: SHBGroteskLegacy, Roboto, sans-serif !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #ffffff !important;
    background-color: #438ed8 !important;
    border: none !important;
    border-radius: 2px !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
    box-sizing: border-box !important;
  }

  .search-left .sm-exclude-add-btn:hover {
    background-color: #367bc0 !important;
  }

  .search-left .sm-exclude-tags {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin-top: 8px !important;
  }

  .search-left .sm-exclude-tags:empty {
    display: none !important;
  }

  .search-left .sm-exclude-tag {
    position: relative !important;
    display: inline-block !important;
    max-width: 100% !important;
    padding: 5px 25px 4px 7px !important;
    font-family: SHBGroteskLegacy, Roboto, sans-serif !important;
    font-size: 12px !important;
    font-weight: 400 !important;
    letter-spacing: 0.12px !important;
    color: #666666 !important;
    background-color: #eeeeee !important;
    border: none !important;
    border-radius: 2px !important;
    line-height: 14px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    box-sizing: border-box !important;
    transition: background-color 0.15s ease, color 0.15s ease !important;
  }

  .search-left .sm-exclude-tag:hover {
    background-color: #e0e0e0 !important;
    color: #444444 !important;
  }

  .search-left .sm-exclude-tag-remove {
    position: absolute !important;
    top: 50% !important;
    right: 6px !important;
    transform: translateY(-50%) !important;
    width: 11px !important;
    height: 11px !important;
    background-color: #f98d01 !important;
    border: none !important;
    border-radius: 1px !important;
    padding: 0 !important;
    margin: 0 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 10px !important;
    font-weight: 700 !important;
    line-height: 11px !important;
    color: #ffffff !important;
    cursor: pointer !important;
  }

  .search-left .sm-exclude-tag-remove:hover {
    background-color: #e07c00 !important;
    color: #ffffff !important;
  }

  .search-left .sm-exclude-meta {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-top: 7px !important;
    font-size: 10.5px !important;
    color: #666666 !important;
  }

  .search-left .sm-exclude-clear-btn {
    background: none !important;
    border: none !important;
    padding: 0 !important;
    font-size: 10.5px !important;
    color: #00339f !important;
    cursor: pointer !important;
    text-decoration: none !important;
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
