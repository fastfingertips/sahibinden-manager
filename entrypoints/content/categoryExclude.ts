import { isClassicSearchView } from './utils';
import { SM_APP_ICON_SVG } from './styles/keywordExclude';

// WXT tarafından sağlanan global 'storage' kullanılıyor

export interface ExcludedCategoryItem {
  label: string;
  slug: string;
}

const STORAGE_KEY = 'local:excluded-categories';
const SECTION_CLASS = 'sm-exclude-category-section';
const EXCLUDED_ROW_CLASS = 'sm-excluded-category-listing';

let excludedCategories: ExcludedCategoryItem[] = [];

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  ğ: 'g',
  ı: 'i',
  İ: 'i',
  ö: 'o',
  ş: 's',
  ü: 'u',
  Ç: 'c',
  Ğ: 'g',
  Ö: 'o',
  Ş: 's',
  Ü: 'u',
};

export const toTurkishSlug = (text: string): string => {
  if (!text) return '';
  const replaced = text.replace(/[çğıİöşüÇÖŞÜĞ]/g, (ch) => TURKISH_CHAR_MAP[ch] || ch);
  return replaced
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const extractCategorySlugFromHref = (href: string): string => {
  if (!href) return '';
  try {
    const url = new URL(href, 'https://www.sahibinden.com');
    const firstSegment = url.pathname.split('/').filter(Boolean)[0]?.replace(/^\//, '');
    return firstSegment ? toTurkishSlug(firstSegment) : '';
  } catch {
    return toTurkishSlug(href.split('?')[0] || '');
  }
};

export const parseExcludeCategoryInput = (raw: string): ExcludedCategoryItem[] => {
  if (!raw) return [];
  const seen = new Set<string>();
  const result: ExcludedCategoryItem[] = [];

  for (const part of raw.split(/[,\n]+/)) {
    const label = part.trim();
    const slug = toTurkishSlug(label);
    if (!label || !slug || seen.has(slug)) continue;
    seen.add(slug);
    result.push({ label, slug });
  }

  return result;
};

export const mergeExcludedCategories = (
  existing: ExcludedCategoryItem[],
  incoming: ExcludedCategoryItem[],
): ExcludedCategoryItem[] => {
  if (incoming.length === 0) return existing;
  const seen = new Set(existing.map((c) => c.slug));
  const next = [...existing];
  for (const item of incoming) {
    if (!item.slug || seen.has(item.slug)) continue;
    seen.add(item.slug);
    next.push(item);
  }
  return next;
};

export const matchesExcludedCategories = (
  hrefPathname: string,
  rowText: string,
  categories: ExcludedCategoryItem[],
): boolean => {
  if (categories.length === 0) return false;
  const normalizedPath = hrefPathname.toLowerCase();
  const normalizedText = rowText.toLocaleLowerCase('tr-TR');

  return categories.some((cat) => {
    if (!cat.slug) return false;
    if (normalizedPath.includes(cat.slug)) return true;
    const labelLower = cat.label.toLocaleLowerCase('tr-TR');
    return labelLower.length >= 3 && normalizedText.includes(labelLower);
  });
};

const getSidebarSubcategories = (): ExcludedCategoryItem[] => {
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('#search_cats li.cl1 a, #search_cats li.cl2 a'),
  );
  const seen = new Set<string>();
  const items: ExcludedCategoryItem[] = [];

  for (const link of links) {
    const label = link.textContent?.replace(/\(\d[\d.]*\)$/, '').trim() || '';
    const href = link.getAttribute('href') || '';
    const slug = extractCategorySlugFromHref(href) || toTurkishSlug(label);
    if (!label || !slug || seen.has(slug)) continue;
    seen.add(slug);
    items.push({ label, slug });
  }

  return items;
};

const getSearchResultItems = (): Element[] => {
  if (!isClassicSearchView()) return [];
  return Array.from(document.querySelectorAll('#searchResultsTable tr.searchResultsItem'));
};

export const applyCategoryExclude = (): number => {
  const items = getSearchResultItems();
  let hiddenCount = 0;

  for (const item of items) {
    const link = item.querySelector<HTMLAnchorElement>('a.classifiedTitle, .classifiedTitle');
    const href = link?.getAttribute('href') || '';
    const rowText = item.textContent || '';
    const shouldHide =
      excludedCategories.length > 0 && matchesExcludedCategories(href, rowText, excludedCategories);
    item.classList.toggle(EXCLUDED_ROW_CLASS, shouldHide);
    if (shouldHide) hiddenCount += 1;
  }

  updateCategorySidebarUi(hiddenCount);
  return hiddenCount;
};

const saveCategories = async (next: ExcludedCategoryItem[]): Promise<void> => {
  excludedCategories = next;
  await storage.setItem(STORAGE_KEY, excludedCategories);
  applyCategoryExclude();
};

const updateCategorySidebarUi = (hiddenCount: number): void => {
  const section = document.querySelector(`.${SECTION_CLASS}`);
  if (!section) return;

  const dlEl = section.querySelector('dl');
  dlEl?.classList.toggle('selected', excludedCategories.length > 0);

  const tagsEl = section.querySelector<HTMLElement>('.sm-exclude-tags');
  const metaEl = section.querySelector<HTMLElement>('.sm-exclude-meta');
  if (!tagsEl || !metaEl) return;

  tagsEl.innerHTML = '';
  for (const category of excludedCategories) {
    const tag = document.createElement('a');
    tag.href = '#';
    tag.className = 'facetedFilteredLink sm-exclude-tag';
    tag.title = `"${category.label}" kategorisini geri aç`;
    tag.textContent = category.label;
    tag.addEventListener('click', (e) => {
      e.preventDefault();
      void saveCategories(excludedCategories.filter((c) => c.slug !== category.slug));
    });
    tagsEl.appendChild(tag);
  }

  if (excludedCategories.length === 0) {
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
    void saveCategories([]);
  });

  metaEl.append(countSpan, clearBtn);
};

export const handleCategoryExcludeSidebar = (): void => {
  if (!isClassicSearchView()) {
    document.querySelector(`.${SECTION_CLASS}`)?.remove();
    return;
  }
  if (document.querySelector(`.${SECTION_CLASS}`)) return;

  const sidebar = document.querySelector('.search-left');
  if (!sidebar) return;

  const subcategories = getSidebarSubcategories();

  const section = document.createElement('div');
  section.className = `search-filter-section filterByKeyword ${SECTION_CLASS} clearfix`;
  section.innerHTML = `
    <dl class="">
      <dt class="collapseTitle">
        Kategori hariç tut ${SM_APP_ICON_SVG}
        <span class="sm-exclude-info" tabindex="0" role="button" aria-label="Kategori hariç tutma bilgisi">
          i
          <span class="sm-exclude-tooltip">
            <strong>Kategori Hariç Tutma Nasıl Çalışır?</strong><br />
            Alt kategori listesinden seçtiğiniz veya adını yazdığınız kategorilere ait ilanlar sonuçlardan anlık olarak gizlenir. Eklediğiniz etiketlere tıklayarak kategoriyi tekrar açabilirsiniz. Tercihiniz kaydedilir ve sonraki aramalarınızda da uygulanır.
          </span>
        </span>
      </dt>
      <dd class="collapseContent">
        <ul class="facetedSearchList">
          <li>
            ${
              subcategories.length > 0
                ? `<select class="sm-exclude-select" aria-label="Alt kategori hariç tut">
                    <option value="">Alt kategori seç...</option>
                    ${subcategories
                      .map(
                        (cat) =>
                          `<option value="${cat.slug}">${cat.label.replace(/</g, '&lt;')}</option>`,
                      )
                      .join('')}
                  </select>`
                : ''
            }
            <input type="text" class="filterKeyword filterByKeywordButtonText sm-exclude-input" placeholder="Örn: yedek parça" aria-label="Hariç tutulacak kategori" />
            <button type="button" class="btn btn-link filterByKeywordSubmit filterByKeywordButton sm-exclude-add-btn">Ekle</button>
            <div class="sm-exclude-tags"></div>
            <div class="sm-exclude-meta" style="display:none"></div>
          </li>
        </ul>
      </dd>
    </dl>
  `;

  const categorySection = sidebar.querySelector('#searchResultLeft-category');
  if (categorySection) {
    categorySection.insertAdjacentElement('afterend', section);
  } else {
    sidebar.prepend(section);
  }

  const titleEl = section.querySelector<HTMLElement>('.collapseTitle');
  const selectEl = section.querySelector<HTMLSelectElement>('.sm-exclude-select');
  const inputEl = section.querySelector<HTMLInputElement>('.sm-exclude-input');
  const addBtn = section.querySelector<HTMLButtonElement>('.sm-exclude-add-btn');

  titleEl?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if ((e.target as HTMLElement | null)?.closest('.sm-exclude-info')) return;
    section.classList.toggle('is-collapsed');
    titleEl.classList.toggle('collapseClosed');
  });

  selectEl?.addEventListener('change', () => {
    const slug = selectEl.value;
    if (!slug) return;
    const selectedOption = selectEl.options[selectEl.selectedIndex];
    const label = selectedOption?.textContent?.trim() || slug;
    const next = mergeExcludedCategories(excludedCategories, [{ label, slug }]);
    if (next.length !== excludedCategories.length) {
      void saveCategories(next);
    }
    selectEl.value = '';
  });

  const handleAdd = () => {
    if (!inputEl) return;
    const parsed = parseExcludeCategoryInput(inputEl.value);
    const next = mergeExcludedCategories(excludedCategories, parsed);
    if (next.length !== excludedCategories.length) {
      void saveCategories(next);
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

  applyCategoryExclude();
};

export const initCategoryExclude = async (): Promise<void> => {
  try {
    const saved = await storage.getItem<ExcludedCategoryItem[]>(STORAGE_KEY);
    if (Array.isArray(saved)) {
      excludedCategories = saved.filter((item) => item && item.label && item.slug);
    }

    storage.watch<ExcludedCategoryItem[]>(STORAGE_KEY, (newVal) => {
      excludedCategories = Array.isArray(newVal)
        ? newVal.filter((item) => item && item.label && item.slug)
        : [];
      applyCategoryExclude();
    });

    handleCategoryExcludeSidebar();
    applyCategoryExclude();
  } catch (err) {
    console.error('Sahibinden Manager: Kategori hariç tutma filtresi başlatılamadı', err);
  }
};
