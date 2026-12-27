const STORAGE_KEY = 'local:isDarkThemeEnabled';
const LOCAL_MIRROR_KEY = 'sm:darkTheme';
const DARK_CLASS = 'sm-dark-theme';

const syncDarkClass = (enabled: boolean): void => {
  document.documentElement.classList.toggle(DARK_CLASS, enabled);
  try {
    window.localStorage.setItem(LOCAL_MIRROR_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage restriction
  }
};

export const initDarkTheme = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    syncDarkClass(val === true);
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    syncDarkClass(newVal === true);
  });
};
