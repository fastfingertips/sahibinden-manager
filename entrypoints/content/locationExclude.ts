import { isClassicSearchView } from './utils';

const EXCLUDED_LOCATIONS_KEY = 'local:excluded-locations';
const SECTION_CLASS = 'sm-exclude-location-section';
const HIDDEN_CLASS = 'sm-location-hidden';

let excludedLocations: string[] = [];

const normalizeLoc = (str: string): string =>
  str.toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ').trim();

const saveExcludedLocations = async (next: string[]): Promise<void> => {
  excludedLocations = next;
  await storage.setItem(EXCLUDED_LOCATIONS_KEY, next);
  applyLocationExclude();
  renderSidebarChips();
};

const renderSidebarChips = (): void => {
  const list = document.querySelector<HTMLDivElement>(`.${SECTION_CLASS} .sm-exclude-chips`);
  if (!list) return;
  list.replaceChildren();

  for (const loc of excludedLocations) {
    const chip = document.createElement('span');
    chip.className = 'sm-exclude-chip';
    chip.textContent = loc;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'sm-exclude-chip-remove';
    removeBtn.textContent = '×';
    removeBtn.title = `"${loc}" konumunu kaldır`;
    removeBtn.addEventListener('click', () => {
      void saveExcludedLocations(excludedLocations.filter((l) => l !== loc));
    });

    chip.appendChild(removeBtn);
    list.appendChild(chip);
  }
};

export const handleLocationExcludeSidebar = (): void => {
  if (!isClassicSearchView()) {
    document.querySelector(`.${SECTION_CLASS}`)?.remove();
    return;
  }

  const sidebar = document.querySelector<HTMLElement>('.search-left');
  if (!sidebar || sidebar.querySelector(`.${SECTION_CLASS}`)) return;

  const section = document.createElement('div');
  section.className = `search-filter-section filterByKeyword ${SECTION_CLASS} clearfix`;

  const dl = document.createElement('dl');
  const dt = document.createElement('dt');
  dt.className = 'collapseTitle';
  dt.textContent = 'Konum hariç tut';
  dt.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    section.classList.toggle('is-collapsed');
  });

  const dd = document.createElement('dd');
  dd.className = 'collapseContent';

  const ul = document.createElement('ul');
  ul.className = 'facetedSearchList';
  const li = document.createElement('li');

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'filterKeyword filterByKeywordButtonText sm-exclude-input';
  input.placeholder = 'Örn: Esenyurt, Tuzla';
  input.setAttribute('aria-label', 'Hariç tutulacak konumlar');

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'btn btn-link filterByKeywordSubmit filterByKeywordButton sm-exclude-add-btn';
  addBtn.textContent = 'Ekle';

  const submitLocation = () => {
    const val = normalizeLoc(input.value);
    if (!val || excludedLocations.includes(val)) {
      input.value = '';
      return;
    }
    input.value = '';
    void saveExcludedLocations([...excludedLocations, val]);
  };

  addBtn.addEventListener('click', submitLocation);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitLocation();
    }
  });

  const chips = document.createElement('div');
  chips.className = 'sm-exclude-tags sm-exclude-chips';

  li.append(input, addBtn, chips);
  ul.appendChild(li);
  dd.appendChild(ul);
  dl.append(dt, dd);
  section.appendChild(dl);

  const keywordSection = sidebar.querySelector('.sm-exclude-keyword-section');
  if (keywordSection) {
    keywordSection.insertAdjacentElement('afterend', section);
  } else {
    sidebar.prepend(section);
  }
  renderSidebarChips();
};

export const applyLocationExclude = (): void => {
  if (!isClassicSearchView()) return;

  const rows = document.querySelectorAll<HTMLTableRowElement>(
    '#searchResultsTable tbody tr.searchResultsItem:not(.nativeAd)',
  );

  rows.forEach((row) => {
    if (excludedLocations.length === 0) {
      row.classList.remove(HIDDEN_CLASS);
      return;
    }

    const locCell = row.querySelector<HTMLTableCellElement>('td.searchResultsLocationValue');
    const locText = normalizeLoc(locCell?.textContent ?? '');
    const matched = Boolean(locText && excludedLocations.some((term) => locText.includes(term)));
    row.classList.toggle(HIDDEN_CLASS, matched);
  });
};

export const initLocationExclude = (): void => {
  void storage.getItem<string[]>(EXCLUDED_LOCATIONS_KEY).then((val) => {
    excludedLocations = Array.isArray(val) ? val : [];
    applyLocationExclude();
    renderSidebarChips();
  });

  storage.watch<string[]>(EXCLUDED_LOCATIONS_KEY, (newVal) => {
    excludedLocations = Array.isArray(newVal) ? newVal : [];
    applyLocationExclude();
    renderSidebarChips();
  });
};
