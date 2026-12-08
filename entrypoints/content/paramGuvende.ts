import { isClassicSearchView } from './utils';

const STORAGE_KEY = 'local:isCompactParamGuvendeEnabled';
const ACTIVE_CLASS = 'sm-compact-param-guvende';

let isCompactParamGuvendeEnabled = true;

export const applyParamGuvendeMode = (): void => {
  const shouldApply = isCompactParamGuvendeEnabled && isClassicSearchView();
  document.documentElement.classList.toggle(ACTIVE_CLASS, shouldApply);

  if (!shouldApply) return;

  document
    .querySelectorAll<HTMLElement>('#searchResultsTable .paris-attribute-container')
    .forEach((container) => {
      if (!container.title) {
        container.title = 'Param Güvende';
      }
    });
};

export const initParamGuvende = (): void => {
  storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isCompactParamGuvendeEnabled = val !== false;
    applyParamGuvendeMode();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isCompactParamGuvendeEnabled = newVal !== false;
    applyParamGuvendeMode();
  });
};
