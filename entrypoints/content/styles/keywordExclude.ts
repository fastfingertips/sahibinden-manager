export const keywordExcludeStyles = `
  /* --- Sol Panel: Native filterByKeyword Yapısına Küçük Eklenti Uyumları --- */

  .search-left .sm-exclude-keyword-section.is-collapsed .collapseContent,
  .search-left .sm-exclude-category-section.is-collapsed .collapseContent {
    display: none;
  }

  .search-left .sm-exclude-keyword-section .sm-exclude-input,
  .search-left .sm-exclude-category-section .sm-exclude-input {
    width: 128px !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
    vertical-align: middle !important;
  }

  .search-left .filterByKeyword li .sm-exclude-add-btn {
    display: inline-block !important;
    vertical-align: middle !important;
    width: auto !important;
    height: 28px !important;
    line-height: 26px !important;
    margin: 0 0 0 4px !important;
    padding: 0 7px !important;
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
