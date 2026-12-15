import { buildSearchCsv, normalizeCsvText } from '@/utils/csvExport';
import { getOrCreateToolbarContainer } from './ui/toolbar';
import { isClassicSearchView } from './utils';

const CSV_BTN_CLASS = 'sm-csv-export-btn';

interface NoteEntry {
  text?: string;
}

interface EliminatedEntry {
  reason?: string;
}

const getExportableColumns = (
  table: HTMLTableElement,
): Array<{ index: number; header: string }> => {
  const headerCells = Array.from(
    table.querySelectorAll<HTMLTableCellElement>('thead tr > td, thead tr > th'),
  ).filter((cell) => !cell.classList.contains('sm-tracking-header'));
  const columns: Array<{ index: number; header: string }> = [];

  headerCells.forEach((cell, index) => {
    if (
      cell.classList.contains('searchResultsFirstColumn') ||
      cell.classList.contains('searchResultsIgnoredColumn') ||
      cell.classList.contains('sm-col-hidden') ||
      cell.style.display === 'none'
    ) {
      return;
    }

    // Sütun gizleme toggle butonunun metnini değil, yalnızca başlık metnini al
    const clone = cell.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.sm-col-edge-toggle').forEach((el) => el.remove());
    const text = normalizeCsvText(clone.textContent || '');
    if (!text) return;

    columns.push({ index, header: text });
  });

  return columns;
};

const extractRowCellText = (cell: HTMLTableCellElement | undefined): string => {
  if (!cell) return '';
  const clone = cell.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll('.sm-visited-badges, .sm-row-eliminate-btn, .sm-visited-badge')
    .forEach((el) => el.remove());
  return normalizeCsvText(clone.textContent || '');
};

export const exportVisibleListingsCsv = async (): Promise<number> => {
  const table = document.querySelector<HTMLTableElement>(
    '#searchResultsTable, table.searchResultsTable',
  );
  if (!table) return 0;

  const columns = getExportableColumns(table);
  const rows = Array.from(
    table.querySelectorAll<HTMLTableRowElement>('tbody tr.searchResultsItem'),
  ).filter(
    (row) =>
      !row.classList.contains('nativeAd') &&
      !row.classList.contains('classicNativeAd') &&
      row.style.display !== 'none' &&
      !row.hidden,
  );

  if (rows.length === 0) return 0;

  const [viewed, notes, eliminated] = await Promise.all([
    storage.getItem<Record<string, unknown>>('local:viewed-listings'),
    storage.getItem<Record<string, NoteEntry>>('local:listing-notes'),
    storage.getItem<Record<string, EliminatedEntry>>('local:eliminated-listings'),
  ]);

  const headers = [
    'İlan No',
    ...columns.map((c) => c.header),
    'İlan Linki',
    'Durum',
    'Not',
    'Eleme Nedeni',
  ];

  const csvRows = rows.map((row) => {
    const adId = row.dataset.id || '';
    const cells = Array.from(row.children).filter(
      (el): el is HTMLTableCellElement =>
        el.tagName === 'TD' && !el.classList.contains('sm-tracking-cell'),
    );
    const linkEl = row.querySelector<HTMLAnchorElement>('a.classifiedTitle');
    const url = linkEl?.href || (adId ? `https://www.sahibinden.com/ilan/${adId}/detay` : '');

    const dynamicValues = columns.map((col) => extractRowCellText(cells[col.index]));
    const isViewed = Boolean(adId && viewed && viewed[adId]);
    const noteText = adId && notes?.[adId]?.text ? normalizeCsvText(notes[adId].text || '') : '';
    const elimReason =
      adId && eliminated?.[adId] ? normalizeCsvText(eliminated[adId].reason || 'Elendi') : '';

    return [
      adId,
      ...dynamicValues,
      url,
      isViewed ? 'İncelendi' : 'İncelenmedi',
      noteText,
      elimReason,
    ];
  });

  const csv = buildSearchCsv(headers, csvRows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const downloadUrl = URL.createObjectURL(blob);
  const dateStr = new Date().toISOString().slice(0, 10);
  const anchor = document.createElement('a');
  anchor.href = downloadUrl;
  anchor.download = `sahibinden-ilanlar-${dateStr}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(downloadUrl);

  return csvRows.length;
};

const CSV_ICON_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;

export const handleCsvExportButton = (): void => {
  if (!isClassicSearchView()) return;
  const container = getOrCreateToolbarContainer();
  if (!container) return;

  if (container.querySelector(`.${CSV_BTN_CLASS}`)) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = CSV_BTN_CLASS;
  btn.title = 'Mevcut sayfadaki görünür ilanları CSV (Excel) olarak indir';
  btn.innerHTML = `${CSV_ICON_SVG}<span>CSV İndir</span>`;

  btn.addEventListener('click', async () => {
    btn.disabled = true;
    try {
      const count = await exportVisibleListingsCsv();
      const label = btn.querySelector('span');
      if (label) {
        label.textContent = count > 0 ? `İndirildi (${count})` : 'İlan Yok';
        setTimeout(() => {
          label.textContent = 'CSV İndir';
        }, 2000);
      }
    } finally {
      btn.disabled = false;
    }
  });

  container.appendChild(btn);
};
