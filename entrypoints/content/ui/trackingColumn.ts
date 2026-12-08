export const ensureTrackingColumnStructure = (table: Element): void => {
  const headerRow = table.querySelector<HTMLTableRowElement>('thead tr');
  if (headerRow && !headerRow.querySelector(':scope > td.sm-tracking-header')) {
    const th = document.createElement('td');
    th.className = 'sm-tracking-header';
    th.textContent = 'Takip';

    const anchor =
      headerRow.querySelector(':scope > td.searchResultsLastColumn') ||
      headerRow.querySelector(':scope > td.searchResultsLocationHeader') ||
      headerRow.querySelector(':scope > td.searchResultsIgnoredColumn');
    if (anchor) {
      headerRow.insertBefore(th, anchor);
    } else {
      headerRow.appendChild(th);
    }
  }

  table.querySelectorAll<HTMLTableCellElement>('tbody tr td[colspan]').forEach((cell) => {
    if (cell.dataset.smColspanAdjusted === 'true') return;
    const span = parseInt(cell.getAttribute('colspan') || '0', 10);
    if (span > 0) {
      cell.setAttribute('colspan', String(span + 1));
      cell.dataset.smColspanAdjusted = 'true';
    }
  });
};

export const getOrCreateTrackingCell = (row: HTMLTableRowElement): HTMLTableCellElement => {
  const existing = row.querySelector<HTMLTableCellElement>(':scope > td.sm-tracking-cell');
  if (existing) return existing;

  // Başlık hücresindeki eski rozetleri temizle
  row.querySelector('td.searchResultsTitleValue > .sm-visited-badges')?.remove();

  const cell = document.createElement('td');
  cell.className = 'sm-tracking-cell';

  const anchor =
    row.querySelector(':scope > td.searchResultsLocationValue') ||
    row.querySelector(':scope > td.ignore-me');
  if (anchor) {
    row.insertBefore(cell, anchor);
  } else {
    row.appendChild(cell);
  }

  return cell;
};
