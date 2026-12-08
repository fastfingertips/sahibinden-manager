export const keywordExcludeStyles = `
  /* --- Sol Panel: Hariç Tutma Bölümleri (Sahibinden Native Yapıya Uyum) --- */
  .search-left .sm-exclude-keyword-section .sm-exclude-brand-badge,
  .search-left .sm-exclude-category-section .sm-exclude-brand-badge {
    display: inline-block;
    margin-left: 5px;
    padding: 1px 4px;
    font-size: 9px;
    font-weight: 700;
    line-height: 12px;
    color: #ffffff;
    background-color: #438ed8;
    border-radius: 2px;
    vertical-align: middle;
  }

  .search-left .sm-exclude-keyword-section.is-collapsed .collapseContent,
  .search-left .sm-exclude-category-section.is-collapsed .collapseContent {
    display: none;
  }

  .search-left .sm-exclude-input-row {
    display: flex;
    align-items: center;
    gap: 5px;
    width: 170px;
  }

  .search-left .sm-exclude-input-row input.filterKeyword.sm-exclude-input {
    float: none;
    flex: 1;
    min-width: 0;
    width: auto;
    height: 32px;
    box-sizing: border-box;
    margin: 0;
  }

  .search-left .sm-exclude-input-row button.filterByKeywordButton.sm-exclude-add-btn {
    float: none;
    display: inline-block;
    flex-shrink: 0;
    margin: 0;
    height: 32px;
    line-height: 32px;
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
    width: 170px;
    margin-top: 8px;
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
    width: 170px;
    margin-top: 6px;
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
