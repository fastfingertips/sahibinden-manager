import { adsStyles } from './content/styles/ads';
import { compactViewStyles } from './content/styles/compactView';
import { darkThemeEarlyCriticalStyles, darkThemeStyles } from './content/styles/darkTheme';
import { listingFilterStyles } from './content/styles/listingFilter';
import { paramGuvendeStyles } from './content/styles/paramGuvende';
import { refurbishedStyles } from './content/styles/refurbished';

const isEarlyCheckpoint = (): boolean => {
  const path = window.location.pathname.toLowerCase();
  return path.startsWith('/cs/') || path.includes('tloading') || path.includes('hloading');
};

const hasMirrorDarkTheme = (): boolean => {
  try {
    return window.localStorage.getItem('sm:darkTheme') === '1';
  } catch {
    return false;
  }
};

/**
 * Applies hiding/layout classes and critical CSS at document_start to prevent FOUC.
 */
export default defineContentScript({
  matches: ['*://*.sahibinden.com/*'],
  runAt: 'document_start',
  async main() {
    if (isEarlyCheckpoint()) return;

    // Synchronous zero-flashbang dark theme pre-apply before async storage resolves
    if (hasMirrorDarkTheme()) {
      document.documentElement.classList.add('sm-dark-theme');
      if (!document.getElementById('sm-early-dark-bg')) {
        const earlyDark = document.createElement('style');
        earlyDark.id = 'sm-early-dark-bg';
        earlyDark.textContent = darkThemeEarlyCriticalStyles;
        (document.head || document.documentElement).appendChild(earlyDark);
      }
    }

    const [
      isExtensionEnabled,
      isHideAds,
      isHideRefurbished,
      isHideEliminated,
      isHideVisited,
      compactMode,
      isCompactParamGuvende,
      isDarkThemeEnabled,
    ] = await Promise.all([
      storage.getItem<boolean>('local:isExtensionEnabled'),
      storage.getItem<boolean>('local:isHideAdsEnabled'),
      storage.getItem<boolean>('local:isHideRefurbishedEnabled'),
      storage.getItem<boolean>('local:isHideEliminatedEnabled'),
      storage.getItem<boolean>('local:isHideVisitedEnabled'),
      storage.getItem<string>('local:compactViewMode'),
      storage.getItem<boolean>('local:isCompactParamGuvendeEnabled'),
      storage.getItem<boolean>('local:isDarkThemeEnabled'),
    ]);

    if (isExtensionEnabled === false) {
      document.documentElement.classList.remove('sm-dark-theme');
      return;
    }

    const root = document.documentElement;
    const darkEnabled = isDarkThemeEnabled === true;
    root.classList.toggle('sm-dark-theme', darkEnabled);
    try {
      window.localStorage.setItem('sm:darkTheme', darkEnabled ? '1' : '0');
    } catch {
      // Ignore storage restriction
    }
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
        ${darkThemeStyles}
      `;
      (document.head || document.documentElement).appendChild(style);
    }
  },
});
