import { SM_APP_ICON_SVG } from './styles/keywordExclude';

import { isClassicSearchView } from './utils';

// WXT tarafından sağlanan global 'storage' kullanılıyor

const STORAGE_KEY = 'local:excluded-keywords';
const SECTION_CLASS = 'sm-exclude-keyword-section';
const EXCLUDED_ROW_CLASS = 'sm-excluded-keyword-listing';

let excludedKeywords: string[] = [];

export const parseExcludeKeywords = (raw: string): string[] => {
  if (!raw) return [];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const part of raw.split(/[,\n]+/)) {
    const normalized = part.trim().toLocaleLowerCase('tr-TR');
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    result.push(normalized);
  }

  return result;
};

export const mergeExcludeKeywords = (existing: string[], rawInput: string): string[] => {
  const incoming = parseExcludeKeywords(rawInput);
  if (incoming.length === 0) return existing;

  const seen = new Set(existing.map((k) => k.toLocaleLowerCase('tr-TR')));
  const next = [...existing];
  for (const word of incoming) {
    if (!seen.has(word)) {
      seen.add(word);
      next.push(word);
    }
  }
  return next;
};

export const extractListingSearchText = (row: Element): string => {
  const titleEl = row.querySelector('a.classifiedTitle, .classifiedTitle');
  const titleText = titleEl?.textContent?.trim() || '';
  const rowText = row.textContent?.trim() || '';
  const combined = titleText ? `${titleText} ${rowText}` : rowText;
  return combined.toLocaleLowerCase('tr-TR');
};

export const matchesExcludeKeywords = (text: string, keywords: string[]): boolean => {
  if (!text || keywords.length === 0) return false;
  const normalized = text.toLocaleLowerCase('tr-TR');
  return keywords.some((kw) => kw.length > 0 && normalized.includes(kw));
};

const getSearchResultItems = (): Element[] => {
  if (!isClassicSearchView()) return [];
  return Array.from(document.querySelectorAll('#searchResultsTable tr.searchResultsItem'));
};

export const applyKeywordExclude = (): number => {
  const items = getSearchResultItems();
  let hiddenCount = 0;

  for (const item of items) {
    const shouldHide =
      excludedKeywords.length > 0 &&
      matchesExcludeKeywords(extractListingSearchText(item), excludedKeywords);
    item.classList.toggle(EXCLUDED_ROW_CLASS, shouldHide);
    if (shouldHide) hiddenCount += 1;
  }

  updateSidebarUi(hiddenCount);
  return hiddenCount;
};

const saveKeywords = async (next: string[]): Promise<void> => {
  excludedKeywords = next;
  await storage.setItem(STORAGE_KEY, excludedKeywords);
  applyKeywordExclude();
};

const updateSidebarUi = (hiddenCount: number): void => {
  const section = document.querySelector(`.${SECTION_CLASS}`);
  if (!section) return;

  const dlEl = section.querySelector('dl');
  dlEl?.classList.toggle('selected', excludedKeywords.length > 0);

  const tagsEl = section.querySelector<HTMLElement>('.sm-exclude-tags');
  const metaEl = section.querySelector<HTMLElement>('.sm-exclude-meta');
  if (!tagsEl || !metaEl) return;

  tagsEl.innerHTML = '';
  for (const keyword of excludedKeywords) {
    const tag = document.createElement('a');
    tag.href = '#';
    tag.className = 'facetedFilteredLink sm-exclude-tag';
    tag.title = `"${keyword}" filtresini kaldır`;
    tag.textContent = keyword;
    tag.addEventListener('click', (e) => {
      e.preventDefault();
      void saveKeywords(excludedKeywords.filter((k) => k !== keyword));
    });
    tagsEl.appendChild(tag);
  }

  if (excludedKeywords.length === 0) {
    metaEl.style.display = 'none';
    metaEl.innerHTML = '';
    return;
  }

  metaEl.style.display = 'flex';
  metaEl.innerHTML = '';

  const countSpan = document.createElement('span');
  countSpan.textContent = `${hiddenCount} ilan gizlendi`;

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'sm-exclude-clear-btn';
  clearBtn.textContent = 'Temizle';
  clearBtn.addEventListener('click', () => {
    void saveKeywords([]);
  });

  metaEl.append(countSpan, clearBtn);
};

export const handleKeywordExcludeSidebar = (): void => {
  if (!isClassicSearchView()) {
    document.querySelector(`.${SECTION_CLASS}`)?.remove();
    return;
  }
  if (document.querySelector(`.${SECTION_CLASS}`)) return;

  const sidebar = document.querySelector('.search-left');
  if (!sidebar) return;

  const section = document.createElement('div');
  section.className = `search-filter-section filterByKeyword ${SECTION_CLASS} clearfix`;
  section.innerHTML = `
    <dl class="">
      <dt class="collapseTitle">
        Kelime hariç tut ${SM_APP_ICON_SVG}
        <span class="sm-exclude-info" tabindex="0" role="button" aria-label="Kelime hariç tutma bilgisi">
          i
          <span class="sm-exclude-tooltip">
            <strong>Kelime Hariç Tutma Nasıl Çalışır?</strong><br />
            Başlığında veya satır metninde yazdığınız kelimeleri (virgül ya da Enter ile ayırarak) içeren ilanlar bu sayfadaki sonuçlardan anlık gizlenir. Etiketlere tıklayarak tek tek kaldırabilir, tercihlerinizi sonraki aramalarda da otomatik koruyabilirsiniz.
          </span>
        </span>
      </dt>
      <dd class="collapseContent">
        <ul class="facetedSearchList">
          <li>
            <input type="text" class="filterKeyword filterByKeywordButtonText sm-exclude-input" placeholder="Örn: hasarlı, takas" aria-label="Hariç tutulacak kelimeler" />
            <button type="button" class="btn btn-link filterByKeywordSubmit filterByKeywordButton sm-exclude-add-btn">Ekle</button>
            <div class="sm-exclude-tags"></div>
            <div class="sm-exclude-meta" style="display:none"></div>
          </li>
        </ul>
      </dd>
    </dl>
  `;

  const excludeCategorySection = sidebar.querySelector('.sm-exclude-category-section');
  const categorySection = sidebar.querySelector('#searchResultLeft-category');
  if (excludeCategorySection) {
    excludeCategorySection.insertAdjacentElement('afterend', section);
  } else if (categorySection) {
    categorySection.insertAdjacentElement('afterend', section);
  } else {
    sidebar.prepend(section);
  }

  const titleEl = section.querySelector<HTMLElement>('.collapseTitle');
  const inputEl = section.querySelector<HTMLInputElement>('.sm-exclude-input');
  const addBtn = section.querySelector<HTMLButtonElement>('.sm-exclude-add-btn');

  titleEl?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if ((e.target as HTMLElement | null)?.closest('.sm-exclude-info')) return;
    section.classList.toggle('is-collapsed');
    titleEl.classList.toggle('collapseClosed');
  });

  const handleAdd = () => {
    if (!inputEl) return;
    const next = mergeExcludeKeywords(excludedKeywords, inputEl.value);
    if (next.length !== excludedKeywords.length) {
      void saveKeywords(next);
    }
    inputEl.value = '';
  };

  addBtn?.addEventListener('click', handleAdd);
  inputEl?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  });

  applyKeywordExclude();
};

export const initKeywordExclude = async (): Promise<void> => {
  try {
    const saved = await storage.getItem<string[]>(STORAGE_KEY);
    if (Array.isArray(saved)) {
      excludedKeywords = parseExcludeKeywords(saved.join(','));
    }

    storage.watch<string[]>(STORAGE_KEY, (newVal) => {
      excludedKeywords = Array.isArray(newVal) ? parseExcludeKeywords(newVal.join(',')) : [];
      applyKeywordExclude();
    });

    handleKeywordExcludeSidebar();
    applyKeywordExclude();
  } catch (err) {
    console.error('Sahibinden Manager: Kelime hariç tutma filtresi başlatılamadı', err);
  }
};
