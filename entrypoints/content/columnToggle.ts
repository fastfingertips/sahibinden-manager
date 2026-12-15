import { getOrCreateToolbarContainer } from './ui/toolbar';
import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:hidden-search-columns';

interface ColumnMeta {
  key: string;
  label: string;
  index: number;
  headerCell: HTMLTableCellElement;
}

let hiddenColumnKeys: string[] = [];
let isPopoverOpen = false;
let outsideClickBound = false;

const getColumnMeta = (headerCell: HTMLTableCellElement, index: number): ColumnMeta => {
  const clone = headerCell.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('.sm-col-edge-toggle').forEach((el) => el.remove());
  const rawLabel = (clone.textContent || '').replace(/\s+/g, ' ').trim();

  if (!rawLabel) {
    const isThumb =
      headerCell.classList.contains('searchResultsFirstColumn') ||
      headerCell.classList.contains('searchResultsLargeThumbnail');
    const label = isThumb ? 'Görsel' : `Sütun ${index + 1}`;
    const key = isThumb ? 'col:image' : `col:idx-${index}`;
    return { key, label, index, headerCell };
  }

  return {
    key: `col:${rawLabel.toLocaleLowerCase('tr-TR')}`,
    label: rawLabel,
    index,
    headerCell,
  };
};

const saveHiddenColumns = async (next: string[]): Promise<void> => {
  hiddenColumnKeys = next;
  await storage.setItem(STORAGE_KEY, hiddenColumnKeys);
  applyColumnToggles();
};

const toggleColumnKey = (key: string, visibleColumnsCount: number): void => {
  const isCurrentlyHidden = hiddenColumnKeys.includes(key);
  if (!isCurrentlyHidden && visibleColumnsCount <= 1) return;

  const next = isCurrentlyHidden
    ? hiddenColumnKeys.filter((k) => k !== key)
    : [...hiddenColumnKeys, key];
  void saveHiddenColumns(next);
};

const renderToolbarColumnsControl = (columns: ColumnMeta[]): void => {
  const toolbar = getOrCreateToolbarContainer();
  if (!toolbar) return;

  let wrap = toolbar.querySelector<HTMLDivElement>('.sm-columns-btn-wrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'sm-columns-btn-wrap';
    toolbar.appendChild(wrap);
  }

  const hiddenCount = columns.filter((col) => hiddenColumnKeys.includes(col.key)).length;
  const visibleCount = columns.length - hiddenCount;

  let btn = wrap.querySelector<HTMLButtonElement>('.sm-columns-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sm-columns-btn';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      isPopoverOpen = !isPopoverOpen;
      renderToolbarColumnsControl(columns);
    });
    wrap.appendChild(btn);
  }

  btn.classList.toggle('is-active', hiddenCount > 0 || isPopoverOpen);
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="9" y1="3" x2="9" y2="21"></line>
      <line x1="15" y1="3" x2="15" y2="21"></line>
    </svg>
    <span>Sütunlar</span>
    ${hiddenCount > 0 ? `<span class="sm-columns-badge">${hiddenCount} gizli</span>` : ''}
  `;

  let popover = wrap.querySelector<HTMLDivElement>('.sm-columns-popover');
  if (!isPopoverOpen) {
    popover?.remove();
    return;
  }

  if (!popover) {
    popover = document.createElement('div');
    popover.className = 'sm-columns-popover';
    popover.addEventListener('click', (e) => e.stopPropagation());
    wrap.appendChild(popover);
  }

  const sig = `${hiddenCount}:${columns.map((c) => `${c.key}=${hiddenColumnKeys.includes(c.key) ? 1 : 0}`).join('|')}`;
  if (popover.dataset.sig === sig) return;
  popover.dataset.sig = sig;
  popover.innerHTML = '';

  const header = document.createElement('div');
  header.className = 'sm-columns-popover-header';
  const title = document.createElement('span');
  title.textContent = 'Görünür Sütunlar';
  header.appendChild(title);

  if (hiddenCount > 0) {
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'sm-columns-reset-btn';
    resetBtn.textContent = 'Tümünü Göster';
    resetBtn.addEventListener('click', () => {
      void saveHiddenColumns([]);
    });
    header.appendChild(resetBtn);
  }
  popover.appendChild(header);

  const list = document.createElement('div');
  list.className = 'sm-columns-popover-list';
  for (const col of columns) {
    const isHidden = hiddenColumnKeys.includes(col.key);
    const isLastVisible = !isHidden && visibleCount <= 1;

    const item = document.createElement('label');
    item.className = `sm-columns-popover-item${isLastVisible ? ' is-disabled' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !isHidden;
    checkbox.disabled = isLastVisible;
    checkbox.addEventListener('change', () => {
      toggleColumnKey(col.key, visibleCount);
    });

    const text = document.createElement('span');
    text.textContent = col.label;

    item.append(checkbox, text);
    list.appendChild(item);
  }
  popover.appendChild(list);

  if (!outsideClickBound) {
    outsideClickBound = true;
    document.addEventListener('click', (e) => {
      if (!isPopoverOpen) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('.sm-columns-btn-wrap')) return;
      isPopoverOpen = false;
      document.querySelector('.sm-columns-popover')?.remove();
      document.querySelector('.sm-columns-btn')?.classList.remove('is-active');
    });
  }
};

export const applyColumnToggles = (): void => {
  if (!isClassicSearchView()) {
    document
      .querySelectorAll('.sm-col-hidden')
      .forEach((el) => el.classList.remove('sm-col-hidden'));
    document.querySelectorAll('.sm-col-edge-toggle').forEach((el) => el.remove());
    document.querySelectorAll('.sm-columns-btn-wrap').forEach((el) => el.remove());
    return;
  }

  const table = document.querySelector('#searchResultsTable, table.searchResultsTable');
  if (!table) return;

  const headerCells = Array.from(
    table.querySelectorAll<HTMLTableCellElement>('thead tr > td, thead tr > th'),
  );
  if (headerCells.length === 0) return;

  const columns: ColumnMeta[] = [];
  headerCells.forEach((cell, idx) => {
    if (cell.classList.contains('searchResultsIgnoredColumn')) return;
    if (!cell.classList.contains('sm-col-hidden') && cell.getBoundingClientRect().width < 2) {
      return;
    }
    columns.push(getColumnMeta(cell, idx));
  });
  if (columns.length === 0) return;
  const hiddenSet = new Set(hiddenColumnKeys);
  const visibleCount = columns.filter((c) => !hiddenSet.has(c.key)).length;

  columns.forEach((col) => {
    const isHidden = hiddenSet.has(col.key);
    col.headerCell.classList.add('sm-col-toggle-host');
    col.headerCell.classList.toggle('sm-col-hidden', isHidden);

    let edgeBtn = col.headerCell.querySelector<HTMLButtonElement>(':scope > .sm-col-edge-toggle');
    if (!edgeBtn) {
      edgeBtn = document.createElement('button');
      edgeBtn.type = 'button';
      edgeBtn.className = 'sm-col-edge-toggle';
      edgeBtn.innerHTML = `<span aria-hidden="true">×</span>`;
      col.headerCell.appendChild(edgeBtn);
    }

    edgeBtn.title = `${col.label} sütununu gizle`;
    edgeBtn.setAttribute('aria-label', `${col.label} sütununu gizle`);
    edgeBtn.disabled = !isHidden && visibleCount <= 1;
    edgeBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleColumnKey(col.key, visibleCount);
    };
  });

  table.querySelectorAll<HTMLTableRowElement>('tbody tr').forEach((row) => {
    const cells = Array.from(row.children) as HTMLTableCellElement[];
    if (cells.length === 1 && cells[0].hasAttribute('colspan')) return;
    if (cells.length !== headerCells.length) return;

    columns.forEach((col) => {
      cells[col.index]?.classList.toggle('sm-col-hidden', hiddenSet.has(col.key));
    });
  });

  renderToolbarColumnsControl(columns);
};

export const initColumnToggle = (): void => {
  storage.getItem<string[]>(STORAGE_KEY).then((saved) => {
    hiddenColumnKeys = Array.isArray(saved) ? saved : [];
    applyColumnToggles();
  });

  storage.watch<string[]>(STORAGE_KEY, (newVal) => {
    hiddenColumnKeys = Array.isArray(newVal) ? newVal : [];
    applyColumnToggles();
  });
};
