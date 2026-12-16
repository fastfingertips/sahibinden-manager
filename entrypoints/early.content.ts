import { adsStyles } from './content/styles/ads';
import { compactViewStyles } from './content/styles/compactView';
import { listingFilterStyles } from './content/styles/listingFilter';
import { paramGuvendeStyles } from './content/styles/paramGuvende';
import { refurbishedStyles } from './content/styles/refurbished';

/**
 * Applies hiding/layout classes and critical CSS at document_start to prevent FOUC.
 */
export default defineContentScript({
  matches: ['*://*.sahibinden.com/*'],
  runAt: 'document_start',
  async main() {
    const [
      isExtensionEnabled,
      isHideAds,
      isHideRefurbished,
      isHideEliminated,
      isHideVisited,
      compactMode,
      isCompactParamGuvende,
    ] = await Promise.all([
      storage.getItem<boolean>('local:isExtensionEnabled'),
      storage.getItem<boolean>('local:isHideAdsEnabled'),
      storage.getItem<boolean>('local:isHideRefurbishedEnabled'),
      storage.getItem<boolean>('local:isHideEliminatedEnabled'),
      storage.getItem<boolean>('local:isHideVisitedEnabled'),
      storage.getItem<string>('local:compactViewMode'),
      storage.getItem<boolean>('local:isCompactParamGuvendeEnabled'),
    ]);

    if (isExtensionEnabled === false) return;

    const root = document.documentElement;
    if (isHideAds !== false) root.classList.add('sm-hide-ads');
    if (isHideRefurbished === true) root.classList.add('sm-hide-refurbished');
    if (isHideEliminated === true) root.classList.add('sm-hide-eliminated');
    if (isHideVisited === true) root.classList.add('sm-hide-visited');
    if (isCompactParamGuvende !== false) root.classList.add('sm-compact-param-guvende');

    const isClassic = !window.location.search.includes('viewType=Gallery');
    if (isClassic) {
      if (compactMode === 'mini') root.classList.add('sm-compact-mini');
      else if (compactMode === 'hidden') root.classList.add('sm-compact-hidden');
      else if (compactMode === 'text') root.classList.add('sm-compact-text');
    }

    if (!document.getElementById('sm-early-styles')) {
      const style = document.createElement('style');
      style.id = 'sm-early-styles';
      style.textContent = `
        ${adsStyles}
        ${refurbishedStyles}
        ${listingFilterStyles}
        ${compactViewStyles}
        ${paramGuvendeStyles}
      `;
      (document.head || document.documentElement).appendChild(style);
    }
  },
});
