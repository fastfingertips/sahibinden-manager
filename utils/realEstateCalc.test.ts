import { describe, it, expect } from 'vitest';
import {
  calculateMortgagePayment,
  calculateRentPaybackYears,
  computeUnitPricePerSqm,
  parseSquareMeters,
} from './realEstateCalc';

describe('realEstateCalc', () => {
  it('parses square meter strings safely', () => {
    expect(parseSquareMeters('120')).toBe(120);
    expect(parseSquareMeters('145 m²')).toBe(145);
    expect(parseSquareMeters('1.250 m2')).toBe(1250);
    expect(parseSquareMeters('2')).toBeNull();
    expect(parseSquareMeters('abc')).toBeNull();
  });

  it('computes rounded TL/m2 unit price', () => {
    expect(computeUnitPricePerSqm(3_600_000, 120)).toBe(30_000);
    expect(computeUnitPricePerSqm(0, 100)).toBeNull();
  });

  it('calculates annuity mortgage payment and zero-interest fallback', () => {
    const zeroRate = calculateMortgagePayment(1_200_000, 0, 120);
    expect(zeroRate).toEqual({ monthlyPayment: 10_000, totalPayment: 1_200_000 });

    const withInterest = calculateMortgagePayment(1_000_000, 3, 120);
    expect(withInterest).not.toBeNull();
    expect(withInterest!.monthlyPayment).toBeGreaterThan(30_000);
    expect(withInterest!.monthlyPayment).toBeLessThan(32_000);
  });

  it('calculates rent payback years rounded to 1 decimal', () => {
    expect(calculateRentPaybackYears(3_600_000, 15_000)).toBe(20);
    expect(calculateRentPaybackYears(3_600_000, 0)).toBeNull();
  });
});
