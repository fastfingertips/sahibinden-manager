import { createContext, useContext } from 'react';

export const SettingsSearchContext = createContext('');

export const useSettingsSearchMatch = (...texts: string[]): boolean => {
  const query = useContext(SettingsSearchContext).trim().toLocaleLowerCase('tr-TR');
  if (!query) return true;
  const haystack = texts.join(' ').toLocaleLowerCase('tr-TR');
  return haystack.includes(query);
};
