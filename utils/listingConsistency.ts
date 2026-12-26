export interface ListingConsistencyInput {
  title: string;
  description: string;
  paintedPartCount?: number;
  changedPartCount?: number;
}

export interface ListingConsistencyResult {
  status: 'inconsistent' | 'warning' | 'clean';
  reasons: string[];
  structuralFlags: string[];
}

const normalizeTr = (text: string): string =>
  text
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/\s+/g, ' ')
    .trim();

const NEGATION_AFTER = /\s+(?:yok|yoktur|bulunmamaktadir|bulunmaz|degildir|0|sifir)\b/;

const hasPositiveMention = (text: string, pattern: RegExp): boolean => {
  const regex = new RegExp(pattern.source, 'g');
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const after = text.slice(match.index + match[0].length, match.index + match[0].length + 25);
    if (!NEGATION_AFTER.test(after)) {
      return true;
    }
  }
  return false;
};

const STRUCTURAL_KEYWORDS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\bsase\b/, label: 'Şase' },
  { pattern: /\bpodye\b/, label: 'Podye' },
  { pattern: /\bdirek(?:ler)?\b/, label: 'Direk' },
  { pattern: /\bairbag\b|\bhava yastig/, label: 'Airbag' },
  { pattern: /\bagir hasar|\bpert\b/, label: 'Ağır Hasar / Pert' },
];

export const analyzeListingConsistency = ({
  title,
  description,
  paintedPartCount = 0,
  changedPartCount = 0,
}: ListingConsistencyInput): ListingConsistencyResult => {
  const normTitle = normalizeTr(title);
  const normDesc = normalizeTr(description);

  const claimsNoPaint = /\bboyasiz\b|\bhatasiz\b/.test(normTitle);
  const claimsNoChange = /\bdegisensiz\b|\bhatasiz\b/.test(normTitle);
  const claimsNoTramer = /\btramersiz\b|\btramer yok\b|\bhasar kayitsiz\b/.test(normTitle);
  const hasAnyCleanClaim = claimsNoPaint || claimsNoChange || claimsNoTramer;

  const reasons: string[] = [];
  const structuralFlags: string[] = [];

  for (const kw of STRUCTURAL_KEYWORDS) {
    if (hasPositiveMention(normDesc, kw.pattern)) {
      structuralFlags.push(kw.label);
    }
  }

  const descHasPaint = hasPositiveMention(normDesc, /\bboya(?:li|si|var)?\b/);
  const descHasChange = hasPositiveMention(normDesc, /\bdegisen(?:i|li|var)?\b/);
  const descHasTramer = hasPositiveMention(
    normDesc,
    /\btramer(?:i|li|kaydi)?\b|\bhasar kayd[ia]\b/,
  );

  if (claimsNoPaint && (descHasPaint || paintedPartCount > 0)) {
    reasons.push(
      paintedPartCount > 0
        ? `Başlıkta boyasız/hatasız denmiş ancak şemada ${paintedPartCount} boyalı parça var`
        : 'Başlıkta boyasız/hatasız denmiş ancak açıklamada boya belirtilmiş',
    );
  }

  if (claimsNoChange && (descHasChange || changedPartCount > 0)) {
    reasons.push(
      changedPartCount > 0
        ? `Başlıkta değişensiz/hatasız denmiş ancak şemada ${changedPartCount} değişen parça var`
        : 'Başlıkta değişensiz/hatasız denmiş ancak açıklamada değişen belirtilmiş',
    );
  }

  if (claimsNoTramer && descHasTramer) {
    reasons.push('Başlıkta tramersiz denmiş ancak açıklamada tramer/hasar kaydı geçiyor');
  }

  if (hasAnyCleanClaim && structuralFlags.length > 0) {
    reasons.push(
      `Yapısal/ağır hasar anahtar kelimesi tespit edildi: ${structuralFlags.join(', ')}`,
    );
  }

  if (reasons.length > 0) {
    return { status: 'inconsistent', reasons, structuralFlags };
  }

  if (structuralFlags.length > 0) {
    return {
      status: 'warning',
      reasons: [`Açıklamada dikkat çeken ifade: ${structuralFlags.join(', ')}`],
      structuralFlags,
    };
  }

  return { status: 'clean', reasons: [], structuralFlags: [] };
};
