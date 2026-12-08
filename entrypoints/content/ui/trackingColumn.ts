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

export const removeTrackingColumnStructure = (table: Element): void => {
  table.querySelector('thead tr > td.sm-tracking-header')?.remove();
  table.querySelectorAll('tbody tr > td.sm-tracking-cell').forEach((cell) => cell.remove());
  table
    .querySelectorAll<HTMLTableCellElement>('tbody tr td[data-sm-colspan-adjusted="true"]')
    .forEach((cell) => {
      const span = parseInt(cell.getAttribute('colspan') || '0', 10);
      if (span > 1) {
        cell.setAttribute('colspan', String(span - 1));
      }
      delete cell.dataset.smColspanAdjusted;
    });
};

export const syncTrackingColumnVisibility = (table: Element): void => {
  const listRows = table.querySelectorAll<HTMLTableRowElement>('tbody tr.searchResultsItem');
  const hasVisibleTrackingBadge = Array.from(listRows).some((row) => {
    if (
      row.classList.contains('nativeAd') ||
      row.classList.contains('classicNativeAd') ||
      row.classList.contains('sm-excluded-keyword-listing') ||
      row.classList.contains('sm-excluded-category-listing') ||
      row.style.display === 'none'
    ) {
      return false;
    }
    return Boolean(row.querySelector('td.sm-tracking-cell .sm-visited-badge'));
  });

  if (hasVisibleTrackingBadge) {
    ensureTrackingColumnStructure(table);
  } else {
    removeTrackingColumnStructure(table);
  }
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
