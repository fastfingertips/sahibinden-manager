export const normalizeCsvText = (raw: string): string => raw.replace(/\s+/g, ' ').trim();

export const escapeCsvCell = (value: string, delimiter = ';'): string => {
  const safe = value.replace(/\r?\n/g, ' ');
  if (
    safe.includes(delimiter) ||
    safe.includes('"') ||
    safe.includes('\n') ||
    safe.includes('\r')
  ) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
};

export const buildSearchCsv = (headers: string[], rows: string[][], delimiter = ';'): string => {
  const lines = [headers, ...rows].map((row) =>
    row.map((cell) => escapeCsvCell(cell, delimiter)).join(delimiter),
  );
  return `\uFEFF${lines.join('\r\n')}`;
};
