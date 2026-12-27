export interface MessageSecurityAnalysis {
  isSuspicious: boolean;
  unverifiedLinks: string[];
  signals: string[];
}

const TRUSTED_DOMAINS = ['sahibinden.com', 'shbdn.com'];

const URL_PATTERN =
  /(?:https?:\/\/|www\.)[^\s<>"')]+|\b(?:bit\.ly|tinyurl\.com|t\.co|wa\.me|t\.me|goo\.gl|rb\.gy)\/[^\s<>"')]+/gi;

const PHISHING_KEYWORDS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\bkapora\b/i, label: 'Kapora talebi' },
  { pattern: /\b(?:ödeme|odeme)\s+link/i, label: 'Dış ödeme linki' },
  { pattern: /\bparam\s*güvende\s+link/i, label: 'Sahte Param Güvende linki riski' },
];

export const isTrustedSahibindenUrl = (rawUrl: string): boolean => {
  try {
    const normalized = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
    const host = new URL(normalized).hostname.toLowerCase();
    return TRUSTED_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return false;
  }
};

export const extractUnverifiedLinks = (text: string): string[] => {
  const matches = text.match(URL_PATTERN) ?? [];
  const unique = new Set<string>();
  for (const raw of matches) {
    const cleaned = raw.replace(/[.,;!?]+$/, '');
    if (cleaned && !isTrustedSahibindenUrl(cleaned)) {
      unique.add(cleaned);
    }
  }
  return Array.from(unique);
};

export const analyzeMessageSecurity = (text: string): MessageSecurityAnalysis => {
  const unverifiedLinks = extractUnverifiedLinks(text);
  const signals: string[] = [];

  if (unverifiedLinks.length > 0) {
    signals.push(`${unverifiedLinks.length} adet doğrulanmamış dış bağlantı`);
  }

  for (const kw of PHISHING_KEYWORDS) {
    if (kw.pattern.test(text)) {
      signals.push(kw.label);
    }
  }

  return {
    isSuspicious: unverifiedLinks.length > 0 || signals.length > 0,
    unverifiedLinks,
    signals,
  };
};
