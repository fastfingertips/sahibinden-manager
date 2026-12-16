export const compactViewStyles = `
  /* --- Toolbar Kompakt Görünüm Butonu --- */
  .sm-compact-toggle-btn {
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

  .sm-compact-toggle-btn:hover {
    background-color: #f8fafc !important;
    border-color: #94a3b8 !important;
    color: #0f172a !important;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08) !important;
  }

  .sm-compact-toggle-btn:active {
    transform: scale(0.98) !important;
    background-color: #f1f5f9 !important;
  }

  .sm-compact-toggle-btn svg {
    flex-shrink: 0 !important;
    color: #475569 !important;
  }

  .sm-compact-toggle-btn.sm-compact-active {
    border-color: #0284c7 !important;
    background-color: #f0f9ff !important;
    color: #0369a1 !important;
  }

  .sm-compact-toggle-btn.sm-compact-active svg {
    color: #0284c7 !important;
  }

  .sm-compact-toggle-btn .sm-compact-badge {
    background-color: #e2e8f0 !important;
    color: #475569 !important;
    font-size: 9.5px !important;
    font-weight: 700 !important;
    padding: 1px 6px !important;
    border-radius: 9999px !important;
    line-height: 12px !important;
  }

  .sm-compact-toggle-btn.sm-compact-active .sm-compact-badge {
    background-color: #0284c7 !important;
    color: #ffffff !important;
  }

  /* ========================================================
     STANDART MOD: Liste Görseli Üzerine Gelindiğinde Büyütme
     ======================================================== */
  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnailValue,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnail,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnailValue,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnail {
    position: relative !important;
    overflow: visible !important;
  }

  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnailValue:hover,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnail:hover,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnailValue:hover,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnail:hover {
    z-index: 20 !important;
  }

  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnailValue img,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnail img,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnailValue img,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnail img {
    transition: transform 0.15s ease, box-shadow 0.15s ease !important;
  }

  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnailValue:hover img,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) #searchResultsTable td.searchResultsLargeThumbnail:hover img,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnailValue:hover img,
  html:not(.sm-compact-mini):not(.sm-compact-hidden) table.searchResultsTable td.searchResultsLargeThumbnail:hover img {
    position: relative !important;
    transform: scale(2.4) !important;
    transform-origin: left center !important;
    z-index: 99999 !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4) !important;
    border: 2px solid #ffffff !important;
    border-radius: 3px !important;
    pointer-events: none !important;
  }

  /* ========================================================
     MOD 1: Mini Resim Modu (.sm-compact-mini)
     ======================================================== */
  html.sm-compact-mini #searchResultsTable tr.searchResultsItem,
  html.sm-compact-mini table.searchResultsTable tr.searchResultsItem {
    height: 38px !important;
    max-height: 42px !important;
  }

  html.sm-compact-mini #searchResultsTable tr.searchResultsItem td,
  html.sm-compact-mini table.searchResultsTable tr.searchResultsItem td {
    padding-top: 3px !important;
    padding-bottom: 3px !important;
    vertical-align: middle !important;
  }

  /* Mini Resim Sütunu Daraltma */
  html.sm-compact-mini #searchResultsTable td.searchResultsFirstColumn,
  html.sm-compact-mini table.searchResultsTable td.searchResultsFirstColumn,
  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnailValue,
  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnail,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnailValue,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnail,
  html.sm-compact-mini #searchResultsTable th.searchResultsLargeThumbnailValue,
  html.sm-compact-mini #searchResultsTable th.searchResultsLargeThumbnail,
  html.sm-compact-mini table.searchResultsTable th.searchResultsLargeThumbnailValue,
  html.sm-compact-mini table.searchResultsTable th.searchResultsLargeThumbnail {
    width: 52px !important;
    min-width: 52px !important;
    max-width: 52px !important;
    padding: 0 4px !important;
    text-align: center !important;
    position: relative !important;
    overflow: visible !important;
  }

  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnailValue:hover,
  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnail:hover,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnailValue:hover,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnail:hover {
    z-index: 20 !important;
  }

  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnailValue img,
  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnail img,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnailValue img,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnail img {
    width: 42px !important;
    height: 32px !important;
    max-width: 42px !important;
    max-height: 32px !important;
    object-fit: cover !important;
    border-radius: 3px !important;
    display: block !important;
    margin: 0 auto !important;
    box-shadow: 0 1px 2px rgba(0,0,0,0.12) !important;
    transition: transform 0.15s ease, box-shadow 0.15s ease !important;
  }

  /* Mini Resim Üzerine Gelindiğinde Büyütülmüş Hızlı Önizleme (Hover Zoom) */
  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnailValue:hover img,
  html.sm-compact-mini #searchResultsTable td.searchResultsLargeThumbnail:hover img,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnailValue:hover img,
  html.sm-compact-mini table.searchResultsTable td.searchResultsLargeThumbnail:hover img {
    position: absolute !important;
    top: 50% !important;
    left: 8px !important;
    transform: translateY(-50%) scale(3.5) !important;
    transform-origin: left center !important;
    z-index: 99999 !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4) !important;
    border: 2px solid #ffffff !important;
    pointer-events: none !important;
  }

  /* Başlık ve Rozetlerin Tek Satırda Kusursuz Hizalanması */
  html.sm-compact-mini #searchResultsTable td.searchResultsTitleValue,
  html.sm-compact-mini table.searchResultsTable td.searchResultsTitleValue {
    padding: 4px 6px;
    vertical-align: middle;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  html.sm-compact-mini #searchResultsTable td.sm-tracking-cell .sm-visited-badges,
  html.sm-compact-mini table.searchResultsTable td.sm-tracking-cell .sm-visited-badges {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px;
  }

  html.sm-compact-mini #searchResultsTable td.searchResultsTitleValue a.classifiedTitle,
  html.sm-compact-mini table.searchResultsTable td.searchResultsTitleValue a.classifiedTitle {
    display: inline;
    vertical-align: middle;
    line-height: 1.3;
    font-size: 11.5px;
  }

  html.sm-compact-mini #searchResultsTable td.searchResultsTitleValue .action-wrapper,
  html.sm-compact-mini table.searchResultsTable td.searchResultsTitleValue .action-wrapper {
    display: none;
  }

  html.sm-compact-mini .sm-row-eliminate-btn {
    top: 50% !important;
    transform: translateY(-50%) !important;
    right: 8px !important;
    width: 18px !important;
    height: 18px !important;
  }

  html.sm-compact-mini .sm-row-eliminate-btn:hover {
    transform: translateY(-50%) scale(1.08) !important;
  }

  /* ========================================================
     MOD 2: Resimsiz Ultra Kompakt Mod (.sm-compact-hidden)
     ======================================================== */
  html.sm-compact-hidden #searchResultsTable tr.searchResultsItem,
  html.sm-compact-hidden table.searchResultsTable tr.searchResultsItem {
    height: 30px !important;
    max-height: 34px !important;
  }

  html.sm-compact-hidden #searchResultsTable tr.searchResultsItem td,
  html.sm-compact-hidden table.searchResultsTable tr.searchResultsItem td {
    padding-top: 3px !important;
    padding-bottom: 3px !important;
    vertical-align: middle !important;
  }

  /* Resim Sütununu Tamamen Kaldır (Başlık dahil) */
  html.sm-compact-hidden #searchResultsTable td.searchResultsFirstColumn,
  html.sm-compact-hidden table.searchResultsTable td.searchResultsFirstColumn,
  html.sm-compact-hidden #searchResultsTable td.searchResultsLargeThumbnailValue,
  html.sm-compact-hidden #searchResultsTable td.searchResultsLargeThumbnail,
  html.sm-compact-hidden table.searchResultsTable td.searchResultsLargeThumbnailValue,
  html.sm-compact-hidden table.searchResultsTable td.searchResultsLargeThumbnail,
  html.sm-compact-hidden #searchResultsTable th.searchResultsLargeThumbnailValue,
  html.sm-compact-hidden #searchResultsTable th.searchResultsLargeThumbnail,
  html.sm-compact-hidden table.searchResultsTable th.searchResultsLargeThumbnailValue,
  html.sm-compact-hidden table.searchResultsTable th.searchResultsLargeThumbnail {
    display: none !important;
  }

  /* Başlık ve Rozetlerin Tek Satırda Kusursuz Hizalanması */
  html.sm-compact-hidden #searchResultsTable td.searchResultsTitleValue,
  html.sm-compact-hidden table.searchResultsTable td.searchResultsTitleValue {
    padding: 4px 8px;
    vertical-align: middle;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  html.sm-compact-hidden #searchResultsTable td.sm-tracking-cell .sm-visited-badges,
  html.sm-compact-hidden table.searchResultsTable td.sm-tracking-cell .sm-visited-badges {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px;
  }

  html.sm-compact-hidden #searchResultsTable td.searchResultsTitleValue a.classifiedTitle,
  html.sm-compact-hidden table.searchResultsTable td.searchResultsTitleValue a.classifiedTitle {
    display: inline;
    vertical-align: middle;
    line-height: 1.3;
    font-size: 11.5px;
  }

  html.sm-compact-hidden #searchResultsTable td.searchResultsTitleValue .action-wrapper,
  html.sm-compact-hidden table.searchResultsTable td.searchResultsTitleValue .action-wrapper {
    display: none;
  }

  html.sm-compact-hidden .sm-row-eliminate-btn {
    top: 50% !important;
    transform: translateY(-50%) !important;
    right: 8px !important;
    width: 18px !important;
    height: 18px !important;
  }

  html.sm-compact-hidden .sm-row-eliminate-btn:hover {
    transform: translateY(-50%) scale(1.08) !important;
  }

  /* ========================================================
     MOD 3: Metin Tablosu Modu (.sm-compact-text — API Veri Tablosu)
     ======================================================== */
  html.sm-compact-text #searchResultsTable,
  html.sm-compact-text table.searchResultsTable {
    border-collapse: collapse !important;
    border: 1px solid #cbd5e1 !important;
    background-color: #ffffff !important;
    font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif !important;
    font-size: 12px !important;
    font-variant-numeric: tabular-nums !important;
  }

  html.sm-compact-text #searchResultsTable thead td,
  html.sm-compact-text #searchResultsTable thead th,
  html.sm-compact-text table.searchResultsTable thead td,
  html.sm-compact-text table.searchResultsTable thead th {
    background-color: #f8fafc !important;
    color: #475569 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.03em !important;
    border-bottom: 2px solid #cbd5e1 !important;
    border-right: 1px solid #e2e8f0 !important;
    padding: 8px 10px !important;
    white-space: nowrap !important;
  }

  html.sm-compact-text #searchResultsTable td.searchResultsFirstColumn,
  html.sm-compact-text table.searchResultsTable td.searchResultsFirstColumn,
  html.sm-compact-text #searchResultsTable td.searchResultsLargeThumbnailValue,
  html.sm-compact-text #searchResultsTable td.searchResultsLargeThumbnail,
  html.sm-compact-text table.searchResultsTable td.searchResultsLargeThumbnailValue,
  html.sm-compact-text table.searchResultsTable td.searchResultsLargeThumbnail,
  html.sm-compact-text #searchResultsTable th.searchResultsLargeThumbnailValue,
  html.sm-compact-text #searchResultsTable th.searchResultsLargeThumbnail,
  html.sm-compact-text table.searchResultsTable th.searchResultsLargeThumbnailValue,
  html.sm-compact-text table.searchResultsTable th.searchResultsLargeThumbnail {
    display: none !important;
  }

  html.sm-compact-text #searchResultsTable tr.searchResultsItem,
  html.sm-compact-text table.searchResultsTable tr.searchResultsItem {
    height: 32px !important;
    background-color: #ffffff !important;
    transition: background-color 0.12s ease !important;
  }

  html.sm-compact-text #searchResultsTable tr.searchResultsItem:nth-child(even),
  html.sm-compact-text table.searchResultsTable tr.searchResultsItem:nth-child(even) {
    background-color: #f8fafc !important;
  }

  html.sm-compact-text #searchResultsTable tr.searchResultsItem:hover,
  html.sm-compact-text table.searchResultsTable tr.searchResultsItem:hover {
    background-color: #eff6ff !important;
  }

  html.sm-compact-text #searchResultsTable tr.searchResultsItem td,
  html.sm-compact-text table.searchResultsTable tr.searchResultsItem td {
    padding: 6px 10px !important;
    border-bottom: 1px solid #e2e8f0 !important;
    border-right: 1px solid #f1f5f9 !important;
    vertical-align: middle !important;
    color: #1e293b !important;
    font-size: 12px !important;
    line-height: 1.35 !important;
  }

  html.sm-compact-text #searchResultsTable td.searchResultsTitleValue,
  html.sm-compact-text table.searchResultsTable td.searchResultsTitleValue {
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    max-width: 360px !important;
  }

  html.sm-compact-text #searchResultsTable td.searchResultsTitleValue a.classifiedTitle,
  html.sm-compact-text table.searchResultsTable td.searchResultsTitleValue a.classifiedTitle {
    font-size: 12px !important;
    font-weight: 500 !important;
    color: #0f172a !important;
    text-decoration: none !important;
  }

  html.sm-compact-text #searchResultsTable td.searchResultsTitleValue a.classifiedTitle:hover,
  html.sm-compact-text table.searchResultsTable td.searchResultsTitleValue a.classifiedTitle:hover {
    color: #1d4ed8 !important;
    text-decoration: underline !important;
  }

  html.sm-compact-text #searchResultsTable td.searchResultsPriceValue,
  html.sm-compact-text table.searchResultsTable td.searchResultsPriceValue {
    font-weight: 600 !important;
    text-align: right !important;
    white-space: nowrap !important;
  }

  html.sm-compact-text #searchResultsTable td.searchResultsDateValue,
  html.sm-compact-text table.searchResultsTable td.searchResultsDateValue {
    text-align: center !important;
    white-space: nowrap !important;
    color: #475569 !important;
  }

  html.sm-compact-text #searchResultsTable td.searchResultsTitleValue .action-wrapper,
  html.sm-compact-text table.searchResultsTable td.searchResultsTitleValue .action-wrapper,
  html.sm-compact-text #searchResultsTable td.searchResultsTitleValue .classified-subtitle,
  html.sm-compact-text table.searchResultsTable td.searchResultsTitleValue .classified-subtitle {
    display: none !important;
  }

  html.sm-compact-text .sm-row-eliminate-btn {
    top: 50% !important;
    transform: translateY(-50%) !important;
    right: 6px !important;
    width: 18px !important;
    height: 18px !important;
  }

  /* Kompakt modlarda "Premium Galeri" vb. mutlak konumlu rozetlerin başlıkla çakışmasını önle */
  html.sm-compact-mini #searchResultsTable td.searchResultsTitleValue .search-result-badge,
  html.sm-compact-mini table.searchResultsTable td.searchResultsTitleValue .search-result-badge,
  html.sm-compact-hidden #searchResultsTable td.searchResultsTitleValue .search-result-badge,
  html.sm-compact-hidden table.searchResultsTable td.searchResultsTitleValue .search-result-badge,
  html.sm-compact-text #searchResultsTable td.searchResultsTitleValue .search-result-badge,
  html.sm-compact-text table.searchResultsTable td.searchResultsTitleValue .search-result-badge {
    position: static !important;
    top: auto !important;
    right: auto !important;
    bottom: auto !important;
    left: auto !important;
    display: inline-flex !important;
    align-items: center !important;
    vertical-align: middle !important;
    margin: 0 0 0 6px !important;
  }
`;
