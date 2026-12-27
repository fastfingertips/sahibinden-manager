import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:isAutoPaging50Enabled';
const GUARD_PREFIX = 'sm_paging50:';

let isAutoPaging50Enabled = false;

export const applyAutoPaging50 = (): void => {
  if (!isAutoPaging50Enabled || !isClassicSearchView()) return;

  const url = new URL(window.location.href);
  if (url.searchParams.get('pagingSize') === '50') return;
  if (url.searchParams.has('pagingSize')) return;

  const rows = document.querySelectorAll('#searchResultsTable tbody tr.searchResultsItem');
  if (rows.length === 0) return;

  const guardKey = `${GUARD_PREFIX}${url.pathname}`;
  try {
    if (window.sessionStorage.getItem(guardKey) === '1') return;
    window.sessionStorage.setItem(guardKey, '1');
  } catch {
    return;
  }

  url.searchParams.set('pagingSize', '50');
  window.location.replace(url.toString());
};

export const initAutoPaging50 = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isAutoPaging50Enabled = val === true;
    applyAutoPaging50();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isAutoPaging50Enabled = newVal === true;
    applyAutoPaging50();
  });
};
