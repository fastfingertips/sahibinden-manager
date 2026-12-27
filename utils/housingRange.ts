export interface RangeFilterOption {
  id: string;
  label: string;
  sortOrder: number;
}

export const selectRangeOptionIds = (
  options: RangeFilterOption[],
  minOrder: number | null,
  maxOrder: number | null,
): string[] => {
  return options
    .filter((opt) => {
      if (minOrder !== null && opt.sortOrder < minOrder) return false;
      if (maxOrder !== null && opt.sortOrder > maxOrder) return false;
      return true;
    })
    .map((opt) => opt.id);
};

export const buildRangeFilterUrl = (
  currentHref: string,
  paramName: string,
  selectedIds: string[],
): string => {
  const url = new URL(currentHref);
  url.searchParams.delete(paramName);
  url.searchParams.delete('pagingOffset');
  for (const id of selectedIds) {
    url.searchParams.append(paramName, id);
  }
  return url.toString();
};
