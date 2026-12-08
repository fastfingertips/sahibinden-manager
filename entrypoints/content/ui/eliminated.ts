import {
  formatDate as formatEliminatedDate,
  formatTimeAgo as formatEliminatedTimeAgo,
} from '@/utils/date';
import { setVisitedBadgeContext } from './visited';
import { showToast } from '../unvisitedOpener';

export interface EliminatedListing {
  adId: string;
  reason: string;
  createdAt: number;
  updatedAt: number;
  title?: string;
  url?: string;
}

let cachedEliminated: Record<string, EliminatedListing> = {};
let activeListingContext: { adId: string; title: string; url: string } | null = null;
let isEliminatedFeatureEnabled = true;

const QUICK_REASONS = [
  'Hasarlı / Tramer',
  'Fiyat Çok Yüksek',
  'Satıcı Güvenilmez',
  'Ağır Masraflı',
  'Kusurlu / Eksik Bilgi',
];

export const getCachedEliminated = (): Record<string, EliminatedListing> => cachedEliminated;

export const highlightEliminatedListings = () => {
  if (!isEliminatedFeatureEnabled) {
    document.querySelectorAll('.sm-eliminated-listing').forEach((el) => {
      el.classList.remove('sm-eliminated-listing');
    });
    document.querySelectorAll('.sm-row-eliminate-btn').forEach((el) => {
      el.remove();
    });
    return;
  }

  // 1. Liste Görünümü
  const rows = document.querySelectorAll<HTMLTableRowElement>(
    '#searchResultsTable tr.searchResultsItem, table.searchResultsTable tr.searchResultsItem',
  );
  rows.forEach((row) => {
    if (row.classList.contains('nativeAd') || row.classList.contains('classicNativeAd')) return;

    let id = row.getAttribute('data-id') || row.getAttribute('data-classified-id');
    const titleLink = row.querySelector<HTMLAnchorElement>(
      'td.searchResultsTitleValue a.classifiedTitle, a.classifiedTitle, a.refurbishment-classified-url, td.searchResultsTitleValue a, a[href*="/ilan/"]',
    );

    if (!id && row.id) {
      const match = row.id.match(/\d{8,12}/);
      if (match) id = match[0];
    }
    if (!id && titleLink?.href) {
      const match =
        titleLink.href.match(/(\d{8,12})\/detay/) ||
        titleLink.href.match(/-(\d{8,12})(?:\/|$|\?)/) ||
        titleLink.href.match(/\/(\d{8,12})(?:\/|$|\?)/);
      if (match) id = match[1];
    }

    if (!id) return;

    const isEliminated = Boolean(cachedEliminated[id]);

    if (isEliminated) {
      if (!row.classList.contains('sm-eliminated-listing')) {
        row.classList.add('sm-eliminated-listing');
      }
    } else if (row.classList.contains('sm-eliminated-listing')) {
      row.classList.remove('sm-eliminated-listing');
    }

    // Satıra tek tıkla hızlı ele butonu ekle / güncelle
    if (titleLink && titleLink.parentElement) {
      let btn = row.querySelector<HTMLButtonElement>('.sm-row-eliminate-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sm-row-eliminate-btn';
        titleLink.parentElement.appendChild(btn);
      }

      btn.classList.toggle('is-eliminated', isEliminated);
      btn.title = isEliminated
        ? `İlan #${id} elendi. Elemeyi kaldırmak için tıklayın.`
        : `İlanı tek tıkla ele (#${id})`;
      btn.innerHTML = isEliminated
        ? `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>`
        : `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
          </svg>`;

      btn.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (cachedEliminated[id!]) {
          delete cachedEliminated[id!];
          await storage.setItem('local:eliminated-listings', cachedEliminated);
          showToast(`İlan #${id} elemesi kaldırıldı.`, 'info');
        } else {
          const adTitle = titleLink.title || titleLink.textContent?.trim() || `İlan #${id}`;
          const adUrl = titleLink.href || `https://www.sahibinden.com/ilan/${id}/detay`;
          const now = Date.now();
          cachedEliminated[id!] = {
            adId: id!,
            reason: '',
            title: adTitle,
            url: adUrl,
            createdAt: now,
            updatedAt: now,
          };
          await storage.setItem('local:eliminated-listings', cachedEliminated);
          showToast(`İlan #${id} tek tıkla elendi.`, 'info');
        }
      };
    }
  });

  // 2. Galeri Görünümü
  const cells = document.querySelectorAll<HTMLTableCellElement>(
    '#searchResultsGallery td.searchResultsGalleryItem, table.searchResultsGallery td.searchResultsGalleryItem',
  );
  cells.forEach((cell) => {
    if (cell.classList.contains('nativeAd')) return;

    let id = cell.getAttribute('data-id') || cell.getAttribute('data-classified-id');
    const titleLink = cell.querySelector<HTMLAnchorElement>(
      'a.classifiedTitle, a.refurbishment-classified-url, a[href*="/ilan/"]',
    );

    if (!id && cell.id) {
      const match = cell.id.match(/\d{8,12}/);
      if (match) id = match[0];
    }
    if (!id && titleLink?.href) {
      const match =
        titleLink.href.match(/(\d{8,12})\/detay/) ||
        titleLink.href.match(/-(\d{8,12})(?:\/|$|\?)/) ||
        titleLink.href.match(/\/(\d{8,12})(?:\/|$|\?)/);
      if (match) id = match[1];
    }

    if (!id) return;

    const isEliminated = Boolean(cachedEliminated[id]);

    if (isEliminated) {
      if (!cell.classList.contains('sm-eliminated-listing')) {
        cell.classList.add('sm-eliminated-listing');
      }
    } else if (cell.classList.contains('sm-eliminated-listing')) {
      cell.classList.remove('sm-eliminated-listing');
    }

    // Galeri hücresine hızlı ele butonu
    if (titleLink && titleLink.parentElement) {
      let btn = cell.querySelector<HTMLButtonElement>('.sm-row-eliminate-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sm-row-eliminate-btn';
        titleLink.parentElement.appendChild(btn);
      }

      btn.classList.toggle('is-eliminated', isEliminated);
      btn.title = isEliminated
        ? `İlan #${id} elendi. Elemeyi kaldırmak için tıklayın.`
        : `İlanı tek tıkla ele (#${id})`;
      btn.innerHTML = isEliminated
        ? `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>`
        : `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
          </svg>`;

      btn.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (cachedEliminated[id!]) {
          delete cachedEliminated[id!];
          await storage.setItem('local:eliminated-listings', cachedEliminated);
          showToast(`İlan #${id} elemesi kaldırıldı.`, 'info');
        } else {
          const adTitle = titleLink.title || titleLink.textContent?.trim() || `İlan #${id}`;
          const adUrl = titleLink.href || `https://www.sahibinden.com/ilan/${id}/detay`;
          const now = Date.now();
          cachedEliminated[id!] = {
            adId: id!,
            reason: '',
            title: adTitle,
            url: adUrl,
            createdAt: now,
            updatedAt: now,
          };
          await storage.setItem('local:eliminated-listings', cachedEliminated);
          showToast(`İlan #${id} tek tıkla elendi.`, 'info');
        }
      };
    }
  });
};

export const updateDetailEliminatedBanner = (adId: string) => {
  const existing = document.querySelector<HTMLDivElement>('.sm-detail-eliminated-banner');
  const record = cachedEliminated[adId];

  if (!isEliminatedFeatureEnabled || !record) {
    if (existing) existing.remove();
    return;
  }

  const titleContainer = document.querySelector<HTMLDivElement>('.classifiedDetailTitle');
  if (!titleContainer) return;

  let banner = existing;
  if (!banner) {
    banner = document.createElement('div');
    banner.className = 'sm-detail-eliminated-banner';
    titleContainer.after(banner);
  }

  const hasReason = Boolean(record.reason?.trim());
  const reasonText = hasReason ? record.reason.trim() : 'Neden belirtilmedi';
  const createdDate = formatEliminatedDate(record.createdAt || record.updatedAt);
  const timeAgo = formatEliminatedTimeAgo(record.createdAt || record.updatedAt);

  banner.innerHTML = `
    <div class="sm-detail-eliminated-banner-left">
      <svg class="sm-detail-eliminated-banner-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
      </svg>
      <div>
        <div class="sm-detail-eliminated-banner-title">Bu İlanı Elediniz</div>
        <div class="sm-detail-eliminated-banner-reason" title="${reasonText}">
          ${hasReason ? `Neden: "${reasonText}"` : '<span style="font-style:italic; opacity:0.8;">Neden belirtilmedi (isteğe bağlı ekleyebilirsiniz)</span>'}
        </div>
      </div>
      <span class="sm-detail-eliminated-banner-date">(${timeAgo} · ${createdDate})</span>
    </div>
    <div class="sm-detail-eliminated-banner-actions">
      <button type="button" class="sm-detail-eliminated-btn sm-detail-eliminated-edit-btn">${hasReason ? 'Nedeni Düzenle' : '+ Neden Ekle'}</button>
      <button type="button" class="sm-detail-eliminated-btn sm-detail-eliminated-un-btn">Elemeyi Kaldır</button>
    </div>
  `;

  const editBtn = banner.querySelector<HTMLButtonElement>('.sm-detail-eliminated-edit-btn');
  const unBtn = banner.querySelector<HTMLButtonElement>('.sm-detail-eliminated-un-btn');

  if (editBtn) {
    editBtn.onclick = (e) => {
      e.stopPropagation();
      const actionLink = document.querySelector<HTMLAnchorElement>(
        '.sm-classified-eliminated-link',
      );
      actionLink?.click();
    };
  }

  if (unBtn) {
    unBtn.onclick = async (e) => {
      e.stopPropagation();
      delete cachedEliminated[adId];
      await storage.setItem('local:eliminated-listings', cachedEliminated);
      banner?.remove();
      const actionLi = document.querySelector('.sm-classified-eliminated-action');
      if (actionLi) updateEliminatedLinkState(actionLi, adId);
      showToast('İlan elemesi kaldırıldı.', 'info');
    };
  }
};

export const setupDetailEliminated = (adId: string, title: string, url: string) => {
  if (!isEliminatedFeatureEnabled) return;
  const eventsList = document.querySelector<HTMLUListElement>(
    'div.classifiedDetailTitle ul.classifiedEvents, ul.classifiedEvents',
  );
  if (!eventsList) return;

  if (eventsList.querySelector('.sm-classified-eliminated-action')) {
    updateEliminatedLinkState(eventsList.querySelector('.sm-classified-eliminated-action')!, adId);
    updateDetailEliminatedBanner(adId);
    return;
  }

  const li = document.createElement('li');
  li.className = 'sm-classified-eliminated-action';

  const link = document.createElement('a');
  link.href = '#';
  link.setAttribute('rel', 'nofollow');
  link.className = 'sm-classified-eliminated-link';

  li.appendChild(link);

  // Tüm eklenti aksiyonlarını mevcut Sahibinden kontrollerinin solunda tut
  const noteAction = eventsList.querySelector('.sm-classified-note-action');
  if (noteAction) {
    noteAction.after(li);
  } else {
    eventsList.insertBefore(li, eventsList.firstChild);
  }

  let dropdown: HTMLDivElement | null = null;

  const closeDropdown = () => {
    if (dropdown) {
      dropdown.remove();
      dropdown = null;
    }
  };

  const handleDocumentClick = (e: MouseEvent) => {
    if (dropdown && !li.contains(e.target as Node)) {
      closeDropdown();
    }
  };

  document.addEventListener('click', handleDocumentClick);

  const openDropdown = () => {
    closeDropdown();

    const record = cachedEliminated[adId];
    const currentReason = record?.reason || '';
    const createdTime = record?.createdAt || record?.updatedAt;
    const isEliminated = Boolean(record);

    let statusText = 'Henüz elenmedi';
    let statusTooltip = '';
    if (record && createdTime) {
      statusText = `Elendi: ${formatEliminatedTimeAgo(createdTime)}`;
      statusTooltip = `Elendi: ${formatEliminatedDate(createdTime)}`;
    }

    dropdown = document.createElement('div');
    dropdown.className = 'sm-eliminated-dropdown';
    dropdown.innerHTML = `
      <div class="sm-eliminated-dropdown-header">
        <span class="sm-eliminated-dropdown-title">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
          </svg>
          İlanı Ele (#${adId})
        </span>
        <button type="button" class="sm-eliminated-dropdown-close" aria-label="Kapat">&times;</button>
      </div>
      <div class="sm-eliminated-dropdown-body">
        <div class="sm-eliminated-chips">
          ${QUICK_REASONS.map(
            (r) =>
              `<button type="button" class="sm-eliminated-chip" data-reason="${r}">${r}</button>`,
          ).join('')}
        </div>
        <textarea 
          class="sm-eliminated-dropdown-textarea" 
          placeholder="Eleme nedenini yazın (örn. sol podye işlemli, tramer yüksek, satıcı güven vermedi)..."
        >${currentReason}</textarea>
      </div>
      <div class="sm-eliminated-dropdown-footer">
        <span class="sm-eliminated-dropdown-status" ${statusTooltip ? `title="${statusTooltip}"` : ''}>${statusText}</span>
        <div class="sm-eliminated-dropdown-actions">
          ${isEliminated ? '<button type="button" class="sm-eliminated-btn sm-eliminated-btn-delete">Elemeyi Kaldır</button>' : ''}
          <button type="button" class="sm-eliminated-btn sm-eliminated-btn-save">Kaydet</button>
        </div>
      </div>
    `;

    li.appendChild(dropdown);

    const textarea = dropdown.querySelector<HTMLTextAreaElement>(
      '.sm-eliminated-dropdown-textarea',
    )!;
    const closeBtn = dropdown.querySelector<HTMLButtonElement>('.sm-eliminated-dropdown-close')!;
    const saveBtn = dropdown.querySelector<HTMLButtonElement>('.sm-eliminated-btn-save')!;
    const deleteBtn = dropdown.querySelector<HTMLButtonElement>('.sm-eliminated-btn-delete');
    const chipBtns = dropdown.querySelectorAll<HTMLButtonElement>('.sm-eliminated-chip');

    chipBtns.forEach((chip) => {
      chip.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const reason = chip.dataset.reason;
        if (reason) {
          if (textarea.value.trim()) {
            textarea.value = `${textarea.value.trim()}, ${reason}`;
          } else {
            textarea.value = reason;
          }
          textarea.focus();
        }
      };
    });

    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);

    closeBtn.onclick = (e) => {
      e.stopPropagation();
      closeDropdown();
    };

    const handleSave = async () => {
      const reason = textarea.value.trim();
      const existing = cachedEliminated[adId];
      const now = Date.now();

      cachedEliminated[adId] = {
        adId,
        reason: reason || 'Neden belirtilmedi',
        title: title || activeListingContext?.title || `İlan #${adId}`,
        url: url || activeListingContext?.url || window.location.href,
        createdAt: existing?.createdAt || now,
        updatedAt: now,
      };

      await storage.setItem('local:eliminated-listings', cachedEliminated);
      delete link.dataset.hasEliminated;
      updateEliminatedLinkState(li, adId);
      updateDetailEliminatedBanner(adId);
      showToast('Eleme nedeni kaydedildi.', 'success');
      closeDropdown();
    };

    saveBtn.onclick = (e) => {
      e.stopPropagation();
      handleSave();
    };

    if (deleteBtn) {
      deleteBtn.onclick = async (e) => {
        e.stopPropagation();
        delete cachedEliminated[adId];
        await storage.setItem('local:eliminated-listings', cachedEliminated);
        delete link.dataset.hasEliminated;
        updateEliminatedLinkState(li, adId);
        updateDetailEliminatedBanner(adId);
        showToast('İlan elemesi kaldırıldı.', 'info');
        closeDropdown();
      };
    }

    textarea.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDropdown();
      }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleSave();
      }
    };
  };

  link.onclick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isEliminated = Boolean(cachedEliminated[adId]);

    // Henüz elenmemişse: TEK TIKLA DOĞRUDAN ELE!
    if (!isEliminated) {
      const now = Date.now();
      cachedEliminated[adId] = {
        adId,
        reason: '',
        title: title || activeListingContext?.title || `İlan #${adId}`,
        url: url || activeListingContext?.url || window.location.href,
        createdAt: now,
        updatedAt: now,
      };
      await storage.setItem('local:eliminated-listings', cachedEliminated);
      delete link.dataset.hasEliminated;
      updateEliminatedLinkState(li, adId);
      updateDetailEliminatedBanner(adId);
      showToast('İlan elendi.', 'info');
      return;
    }

    // Zaten elenmişse: Neden eklemek veya düzenlemek için paneli aç/kapat
    if (dropdown) {
      closeDropdown();
    } else {
      openDropdown();
    }
  };

  updateEliminatedLinkState(li, adId);
  updateDetailEliminatedBanner(adId);
};

const updateEliminatedLinkState = (li: Element, adId: string) => {
  const link = li.querySelector<HTMLAnchorElement>('.sm-classified-eliminated-link');
  if (!link) return;

  const record = cachedEliminated[adId];
  const isEliminated = Boolean(record);

  if (
    link.dataset.hasEliminated === String(isEliminated) &&
    link.querySelector('.sm-classified-eliminated-icon')
  ) {
    return;
  }

  link.dataset.hasEliminated = String(isEliminated);
  link.classList.toggle('has-eliminated', isEliminated);

  link.innerHTML = `
    <svg class="sm-classified-eliminated-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
    </svg>
    <span>${isEliminated ? 'Elendi' : 'İlanı Ele'}</span>
    ${isEliminated ? '<span class="sm-classified-eliminated-dot" title="Elenmiş ilan"></span>' : ''}
  `;

  if (isEliminated && record) {
    const preview = record.reason ? record.reason.trim() : 'Neden belirtilmedi';
    const created = record.createdAt || record.updatedAt;
    const timeInfo = created ? `\nElendi: ${formatEliminatedDate(created)}` : '';
    link.title = `Elenmiş İlan: ${preview}${timeInfo}\nNeden eklemek, düzenlemek veya elemeyi kaldırmak için tıklayın`;
  } else {
    link.title = 'Tek tıkla ilanı ele (daha sonra neden ekleyebilirsiniz)';
  }
};

export const initEliminatedMode = async (
  currentAdId: string | null,
  currentTitle: string,
  currentUrl: string,
) => {
  try {
    const pref = await storage.getItem<boolean>('local:isEliminatedHighlightEnabled');
    isEliminatedFeatureEnabled = pref !== false;

    cachedEliminated =
      (await storage.getItem<Record<string, EliminatedListing>>('local:eliminated-listings')) || {};

    setVisitedBadgeContext({
      eliminated: cachedEliminated,
    });

    if (currentAdId) {
      activeListingContext = { adId: currentAdId, title: currentTitle, url: currentUrl };
      setupDetailEliminated(currentAdId, currentTitle, currentUrl);
    }

    highlightEliminatedListings();

    storage.watch<boolean>('local:isEliminatedHighlightEnabled', (newVal) => {
      isEliminatedFeatureEnabled = newVal !== false;
      highlightEliminatedListings();
      if (activeListingContext) {
        updateDetailEliminatedBanner(activeListingContext.adId);
      }
    });

    storage.watch<Record<string, EliminatedListing>>('local:eliminated-listings', (newVal) => {
      cachedEliminated = newVal || {};
      setVisitedBadgeContext({
        eliminated: cachedEliminated,
      });

      highlightEliminatedListings();

      if (activeListingContext) {
        const action = document.querySelector('.sm-classified-eliminated-action');
        if (action) {
          const lk = action.querySelector<HTMLAnchorElement>('.sm-classified-eliminated-link');
          if (lk) delete lk.dataset.hasEliminated;
          updateEliminatedLinkState(action, activeListingContext.adId);
        }
        updateDetailEliminatedBanner(activeListingContext.adId);
      }
    });
  } catch (err) {
    console.error('Sahibinden Manager: Eleme modu başlatılamadı', err);
  }
};

export const applyEliminatedToListings = () => {
  if (!isEliminatedFeatureEnabled) return;
  highlightEliminatedListings();
  if (activeListingContext) {
    setupDetailEliminated(
      activeListingContext.adId,
      activeListingContext.title,
      activeListingContext.url,
    );
  }
};
