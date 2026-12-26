export const parseSquareMeters = (rawText: string): number | null => {
  const normalized = rawText.replace(/\s+/g, ' ').trim();
  if (!normalized) return null;

  const match = normalized.match(/([\d.,]+)/);
  if (!match) return null;

  const num = Number.parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
  if (!Number.isFinite(num) || num < 5 || num > 1_000_000) return null;
  return num;
};

export const computeUnitPricePerSqm = (price: number, sqm: number): number | null => {
  if (!Number.isFinite(price) || !Number.isFinite(sqm) || price <= 0 || sqm <= 0) return null;
  return Math.round(price / sqm);
};

export interface MortgageCalcResult {
  monthlyPayment: number;
  totalPayment: number;
}

export const calculateMortgagePayment = (
  principal: number,
  monthlyRatePercent: number,
  months: number,
): MortgageCalcResult | null => {
  if (!Number.isFinite(principal) || principal <= 0 || !Number.isFinite(months) || months <= 0) {
    return null;
  }
  const n = Math.round(months);
  if (monthlyRatePercent <= 0) {
    const monthlyPayment = Math.round(principal / n);
    return { monthlyPayment, totalPayment: monthlyPayment * n };
  }
  const r = monthlyRatePercent / 100;
  const factor = Math.pow(1 + r, n);
  const monthly = (principal * r * factor) / (factor - 1);
  if (!Number.isFinite(monthly)) return null;
  const monthlyPayment = Math.round(monthly);
  return {
    monthlyPayment,
    totalPayment: monthlyPayment * n,
  };
};

export const calculateRentPaybackYears = (price: number, monthlyRent: number): number | null => {
  if (!Number.isFinite(price) || !Number.isFinite(monthlyRent) || price <= 0 || monthlyRent <= 0) {
    return null;
  }
  return Math.round((price / (monthlyRent * 12)) * 10) / 10;
};
