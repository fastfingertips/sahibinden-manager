import {
  buildRangeFilterUrl,
  selectRangeOptionIds,
  type RangeFilterOption,
} from '@/utils/housingRange';
import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:isHousingRangeEnabled';
const BOX_CLASS = 'sm-range-filter-box';
const TARGET_PARAMS = ['a812', 'a20', 'a810', 'a811', 'a24'];

let isHousingRangeEnabled = true;

const clearRangeFilters = (): void => {
  document.querySelectorAll(`.${BOX_CLASS}`).forEach((el) => el.remove());
};

const extractSectionOptions = (
  dd: HTMLElement,
): { paramName: string; options: RangeFilterOption[] } | null => {
  const inputs = Array.from(
    dd.querySelectorAll<HTMLElement>(
      'input[type="checkbox"][name], a[data-param], a[data-value], a[href*="="]',
    ),
  );

  let paramName = '';
  const options: RangeFilterOption[] = [];

  inputs.forEach((el, idx) => {
    let pName = el instanceof HTMLInputElement ? el.name : (el.getAttribute('data-param') ?? '');
    let val = el instanceof HTMLInputElement ? el.value : (el.getAttribute('data-value') ?? '');

    if ((!pName || !val) && el instanceof HTMLAnchorElement && el.href) {
      try {
        const u = new URL(el.href);
        for (const target of TARGET_PARAMS) {
          const found = u.searchParams.get(target);
          if (found) {
            pName = target;
            val = found;
            break;
          }
        }
      } catch {
        // Ignore malformed href
      }
    }

    if (!TARGET_PARAMS.includes(pName)) return;

    const label = (el.closest('li, label, a')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (!val || !label) return;

    paramName = pName;
    options.push({ id: val, label, sortOrder: idx });
  });

  if (!paramName || options.length < 3) return null;
  return { paramName, options };
};

export const applyHousingRangeFilters = (): void => {
  if (!isHousingRangeEnabled || !isClassicSearchView()) {
    clearRangeFilters();
    return;
  }

  const sidebar = document.querySelector<HTMLElement>('.search-left, #searchResultsFilterForm');
  if (!sidebar) return;

  const dds = sidebar.querySelectorAll<HTMLElement>('dl dd');
  dds.forEach((dd) => {
    if (dd.querySelector(`.${BOX_CLASS}`)) return;

    const parsed = extractSectionOptions(dd);
    if (!parsed) return;

    const { paramName, options } = parsed;
    const urlParams = new URL(window.location.href).searchParams.getAll(paramName);

    const box = document.createElement('div');
    box.className = BOX_CLASS;

    const minSelect = document.createElement('select');
    minSelect.className = 'sm-range-select';
    minSelect.title = 'En az';

    const maxSelect = document.createElement('select');
    maxSelect.className = 'sm-range-select';
    maxSelect.title = 'En fazla';

    const minDefault = document.createElement('option');
    minDefault.value = '';
    minDefault.textContent = 'Min';
    minSelect.appendChild(minDefault);

    const maxDefault = document.createElement('option');
    maxDefault.value = '';
    maxDefault.textContent = 'Max';
    maxSelect.appendChild(maxDefault);

    for (const opt of options) {
      const o1 = document.createElement('option');
      o1.value = String(opt.sortOrder);
      o1.textContent = opt.label;
      minSelect.appendChild(o1);

      const o2 = document.createElement('option');
      o2.value = String(opt.sortOrder);
      o2.textContent = opt.label;
      maxSelect.appendChild(o2);
    }

    if (urlParams.length > 0) {
      const activeOrders = options.filter((o) => urlParams.includes(o.id)).map((o) => o.sortOrder);
      if (activeOrders.length > 0) {
        minSelect.value = String(Math.min(...activeOrders));
        maxSelect.value = String(Math.max(...activeOrders));
      }
    }

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'sm-range-apply-btn';
    applyBtn.textContent = 'Uygula';
    applyBtn.addEventListener('click', () => {
      const minOrder = minSelect.value === '' ? null : Number.parseInt(minSelect.value, 10);
      const maxOrder = maxSelect.value === '' ? null : Number.parseInt(maxSelect.value, 10);
      const ids =
        minOrder === null && maxOrder === null
          ? []
          : selectRangeOptionIds(options, minOrder, maxOrder);
      window.location.href = buildRangeFilterUrl(window.location.href, paramName, ids);
    });

    box.append(minSelect, maxSelect, applyBtn);
    dd.insertBefore(box, dd.firstChild);
  });
};

export const initHousingRangeFilters = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isHousingRangeEnabled = val !== false;
    applyHousingRangeFilters();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isHousingRangeEnabled = newVal !== false;
    applyHousingRangeFilters();
  });
};
